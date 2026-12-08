// The members' board: /board (thread list), /board/<id> (a thread), and
// POST /api/board for everything that changes something.
//
// Who can get in: paying members, Daves with a gift membership running, and
// anyone in BOARD_ADMIN_EMAILS (who can also delete anything and post as
// "The Society"). See lib/board-auth.js.

import {
  signToken, verifyToken, readCookie, sessionCookie, clearCookie, normaliseEmail, isEmail,
  isAdmin, isMember, LOGIN_TTL_MS, SESSION_TTL_MS, RECHECK_MS,
} from './board-auth.js';
import { signInPage, indexPage, postPage, notFoundPage, loginEmail } from './board-pages.js';
import { OPENING_THREADS } from './board-seed.js';
import { sendEmail } from './resend.js';

export const LIMITS = {
  title: [3, 120], body: [2, 5000], comment: [1, 3000], name: [2, 40],
  postsPerHour: 5, commentsPerHour: 30,
};

const html = (body, status = 200, headers = {}) => new Response(body, {
  status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', ...headers },
});
const redirect = (to, headers = {}) => new Response(null, { status: 303, headers: { Location: to, 'Cache-Control': 'no-store', ...headers } });
const clean = (v) => String(v ?? '').replace(/\r\n/g, '\n').trim();
const oneLine = (v) => clean(v).replace(/\s+/g, ' ');
const tooShortOrLong = (value, [min, max]) => (value.length < min ? 'short' : value.length > max ? 'long' : null);
// Only ever send people back to a board page.
const safeReturn = (v) => (/^\/board(\/\d+)?$/.test(String(v)) ? String(v) : '/board');

// The signed-in member, or null. Re-checks membership once a day, so a
// cancelled member loses access within a day.
async function currentMember(request, env, store, now) {
  const email = await verifyToken(env.BOARD_SECRET, readCookie(request), 'session', now);
  if (!email) return null;
  let member = await store.getMember(email);
  const checked = member?.checked_at ? new Date(member.checked_at).getTime() : 0;
  if (!member || now - checked > RECHECK_MS) {
    if (!(await isMember(env, email))) return null;
    await store.touchMember(email, new Date(now).toISOString());
    member = await store.getMember(email);
  }
  return member;
}

// The sign-in page, with the board greyed out behind it. If the database is
// unreachable, the plain sign-in box still works.
const OPENING_TITLES = new Set(OPENING_THREADS.map((t) => t.title));

async function gate(store, now, message) {
  let posts = [];
  try { posts = await store.listPosts(); } catch { posts = []; }
  return signInPage({ message, posts, now, publicTitles: OPENING_TITLES });
}

export async function handleBoard(request, env, store, now = Date.now()) {
  const url = new URL(request.url);
  const siteUrl = env.SITE_URL || url.origin;

  if (request.method === 'GET') {
    const verify = url.searchParams.get('verify');
    if (verify) {
      const email = await verifyToken(env.BOARD_SECRET, verify, 'login', now);
      if (!email) return html(await gate(store, now, 'expired'));
      if (!(await isMember(env, email))) return html(await gate(store, now, 'notmember'));
      await store.touchMember(email, new Date(now).toISOString());
      const session = await signToken(env.BOARD_SECRET, { email, purpose: 'session', ttlMs: SESSION_TTL_MS, now });
      return redirect('/board', { 'Set-Cookie': sessionCookie(session) });
    }

    const member = await currentMember(request, env, store, now);
    const message = url.searchParams.get('m') || undefined;
    if (!member) {
      const headers = readCookie(request) ? { 'Set-Cookie': clearCookie() } : {};
      return html(await gate(store, now, message), 200, headers);
    }
    const admin = isAdmin(env, member.email);
    const postId = url.searchParams.get('post');
    if (postId) {
      const post = /^\d+$/.test(postId) ? await store.getPost(Number(postId)) : null;
      if (!post) return html(notFoundPage({ member }), 404);
      return html(postPage({ member, post, admin, message, now }));
    }
    const posts = await store.listPosts({ limit: 100 });
    return html(indexPage({ member, posts, admin, message, editName: url.searchParams.get('edit') === 'name', now }));
  }

  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  // Forms only come from our own pages.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(siteUrl).origin && origin !== url.origin) {
    return new Response('Forbidden', { status: 403 });
  }

  const form = await request.formData().catch(() => new FormData());
  const action = String(form.get('action') || '');

  if (action === 'login') {
    const email = normaliseEmail(form.get('email'));
    if (!isEmail(email)) return redirect('/board?m=email');
    // The same answer whether or not they're a member, so the form can't be
    // used to find out who belongs to the Society.
    if (await isMember(env, email)) {
      const token = await signToken(env.BOARD_SECRET, { email, purpose: 'login', ttlMs: LOGIN_TTL_MS, now });
      const mail = loginEmail({ link: `${siteUrl}/board?verify=${encodeURIComponent(token)}` });
      await sendEmail(env.RESEND_API_KEY, {
        from: env.EMAIL_FROM || 'The Society of Daves <hello@societyofdaves.com>',
        to: email,
        ...mail,
        // At most one link per address every 10 minutes, however often the button is pressed.
        idempotencyKey: `board-login-${email}-${Math.floor(now / 600000)}`,
      });
    }
    return redirect('/board?m=sent');
  }

  if (action === 'logout') return redirect('/board?m=out', { 'Set-Cookie': clearCookie() });

  const member = await currentMember(request, env, store, now);
  if (!member) return redirect('/board', { 'Set-Cookie': clearCookie() });
  const admin = isAdmin(env, member.email);
  const asSociety = admin && form.get('as_society') === '1';

  if (action === 'name') {
    const back = safeReturn(form.get('return'));
    const name = oneLine(form.get('display_name'));
    if (tooShortOrLong(name, LIMITS.name)) return redirect(`${back}?m=namebad`);
    await store.setDisplayName(member.email, name);
    return redirect(`${back}?m=saved`);
  }

  if (action === 'post') {
    if (!member.display_name && !asSociety) return redirect('/board?m=name');
    const title = oneLine(form.get('title'));
    const body = clean(form.get('body'));
    const problem = tooShortOrLong(title, LIMITS.title) || tooShortOrLong(body, LIMITS.body);
    if (problem) return redirect(`/board?m=${problem}`);
    if (!admin && (await store.countRecent(member.email, 'post', 60)) >= LIMITS.postsPerHour) return redirect('/board?m=slow');
    const id = await store.createPost({
      email: member.email, title, body, isSociety: asSociety, pinned: admin && form.get('pinned') === '1',
    });
    return redirect(`/board/${id}`);
  }

  if (action === 'comment') {
    const postId = Number(form.get('post'));
    const post = Number.isInteger(postId) && postId > 0 ? await store.getPost(postId) : null;
    if (!post) return redirect('/board?m=gone');
    if (!member.display_name && !asSociety) return redirect(`/board/${postId}?m=name`);
    const body = clean(form.get('body'));
    const problem = tooShortOrLong(body, LIMITS.comment);
    if (problem) return redirect(`/board/${postId}?m=${problem}#reply`);
    if (!admin && (await store.countRecent(member.email, 'comment', 60)) >= LIMITS.commentsPerHour) {
      return redirect(`/board/${postId}?m=slow#reply`);
    }
    const id = await store.createComment({ postId, email: member.email, body, isSociety: asSociety });
    return redirect(`/board/${postId}#c-${id}`);
  }

  if (action === 'delete-post') {
    const post = await store.getPost(Number(form.get('id')));
    if (!post) return redirect('/board?m=gone');
    if (!admin && post.author_email !== member.email) return new Response('Forbidden', { status: 403 });
    await store.deletePost(post.id);
    return redirect('/board?m=deleted');
  }

  if (action === 'delete-comment') {
    const comment = await store.getComment(Number(form.get('id')));
    if (!comment) return redirect('/board?m=gone');
    if (!admin && comment.author_email !== member.email) return new Response('Forbidden', { status: 403 });
    await store.deleteComment(comment.id);
    return redirect(`/board/${comment.post_id}?m=deleted`);
  }

  return new Response('Unknown action', { status: 400 });
}
