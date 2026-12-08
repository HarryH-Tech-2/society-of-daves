import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { handleBoard } from '../lib/board.js';
import { memoryStore } from '../lib/board-store.js';
import { signToken, verifyToken, sessionCookie, SESSION_TTL_MS } from '../lib/board-auth.js';
import { formatBody } from '../lib/board-pages.js';

const env = {
  BOARD_SECRET: 'test-secret-that-is-long-enough',
  BOARD_ADMIN_EMAILS: 'boss@example.com',
  STRIPE_SECRET_KEY: 'sk_test_x',
  RESEND_API_KEY: 're_test',
  SITE_URL: 'https://societyofdaves.com',
};
const MEMBER = 'dave@example.com';

let calls;
let payingMembers;
const realFetch = globalThis.fetch;

// Fakes Stripe (customer + subscription lookups, gift search) and Resend.
beforeEach(() => {
  calls = [];
  payingMembers = new Set([MEMBER]);
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), body: init.body, headers: init.headers });
    const u = String(url);
    let body = {};
    if (u.includes('/customers/search')) {
      const email = decodeURIComponent(u).match(/email:"([^"]+)"/)[1];
      body = { data: payingMembers.has(email) ? [{ id: 'cus_1' }] : [] };
    } else if (u.includes('/subscriptions')) body = { data: u.includes('status=active') ? [{ id: 'sub_1' }] : [] };
    else if (u.includes('/payment_intents/search')) body = { data: [] };
    else if (u.includes('api.resend.com')) body = { id: 'email_1' };
    return new Response(JSON.stringify(body), { status: 200 });
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

const get = (path, cookie) => new Request(`https://societyofdaves.com${path}`, { headers: cookie ? { cookie } : {} });
const post = (fields, cookie, origin = 'https://societyofdaves.com') => {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  const headers = { origin };
  if (cookie) headers.cookie = cookie;
  return new Request('https://societyofdaves.com/api/board', { method: 'POST', body: form, headers });
};
async function cookieFor(email) {
  const token = await signToken(env.BOARD_SECRET, { email, purpose: 'session', ttlMs: SESSION_TTL_MS });
  return sessionCookie(token).split(';')[0];
}

test('tokens: a sign-in link cannot be used as a session, and tampering or expiry fails', async () => {
  const login = await signToken(env.BOARD_SECRET, { email: MEMBER, purpose: 'login', ttlMs: 1000, now: 0 });
  assert.equal(await verifyToken(env.BOARD_SECRET, login, 'login', 500), MEMBER);
  assert.equal(await verifyToken(env.BOARD_SECRET, login, 'session', 500), null);
  assert.equal(await verifyToken(env.BOARD_SECRET, login, 'login', 2000), null);
  assert.equal(await verifyToken('another-secret-long-enough', login, 'login', 500), null);
  assert.equal(await verifyToken(env.BOARD_SECRET, `x${login}`, 'login', 500), null);
});

test('signed-out visitors see the sign-in form, not the threads', async () => {
  const store = memoryStore();
  await store.createPost({ title: 'Secret Dave business', body: 'Society body text', isSociety: true });
  await store.createPost({ title: 'A member thread title', body: 'Member body text', authorEmail: MEMBER, isSociety: false });
  await store.createPost({ title: 'Welcome to the Dave Board', body: 'Welcome body text', isSociety: true, pinned: true });
  const html = await (await handleBoard(get('/api/board'), env, store)).text();
  assert.match(html, /Email me a link/);
  assert.match(html, /board-backdrop/);
  assert.match(html, /Welcome to the Dave Board/); // opening threads are public
  assert.doesNotMatch(html, /Secret Dave business/);
  assert.doesNotMatch(html, /A member thread title/);
  assert.doesNotMatch(html, /body text/);
  assert.doesNotMatch(html, new RegExp(MEMBER));
});

test('a member who asks to sign in is emailed a link; a non-member gets the same reply and no email', async () => {
  const store = memoryStore();
  const res = await handleBoard(post({ action: 'login', email: ' Dave@Example.com ' }), env, store);
  assert.equal(res.headers.get('location'), '/board?m=sent');
  const sent = calls.find((c) => c.url.endsWith('/emails'));
  assert.equal(JSON.parse(sent.body).to, MEMBER);
  assert.match(JSON.parse(sent.body).html, /board\?verify=/);

  calls = [];
  const res2 = await handleBoard(post({ action: 'login', email: 'steve@example.com' }), env, store);
  assert.equal(res2.headers.get('location'), '/board?m=sent');
  assert.equal(calls.filter((c) => c.url.endsWith('/emails')).length, 0);
});

test('the emailed link signs the member in', async () => {
  const store = memoryStore();
  const token = await signToken(env.BOARD_SECRET, { email: MEMBER, purpose: 'login', ttlMs: 60000 });
  const res = await handleBoard(get(`/api/board?verify=${encodeURIComponent(token)}`), env, store);
  assert.equal(res.status, 303);
  assert.match(res.headers.get('set-cookie'), /^dave_board=.+HttpOnly; Secure; SameSite=Lax/);
  assert.ok(store.members.has(MEMBER));
});

test('a member must pick a name, then can post and reply; text is escaped', async () => {
  const store = memoryStore();
  const cookie = await cookieFor(MEMBER);
  assert.match(await (await handleBoard(get('/api/board', cookie), env, store)).text(), /What should the other Daves call you/);

  assert.equal((await handleBoard(post({ action: 'post', title: 'Hello', body: 'Hi' }, cookie), env, store)).headers.get('location'), '/board?m=name');
  await handleBoard(post({ action: 'name', display_name: 'Dave from Leeds' }, cookie), env, store);

  const created = await handleBoard(post({ action: 'post', title: 'Which Dave are you?', body: '<script>alert(1)</script>' }, cookie), env, store);
  assert.equal(created.headers.get('location'), '/board/1');
  await handleBoard(post({ action: 'comment', post: '1', body: 'Dave here' }, cookie), env, store);

  const page = await (await handleBoard(get('/api/board?post=1', cookie), env, store)).text();
  assert.match(page, /Dave from Leeds/);
  assert.match(page, /Dave here/);
  assert.ok(!page.includes('<script>alert(1)'));
  assert.ok(page.includes('&lt;script&gt;alert(1)'));
});

test('members can delete their own posts but not other people\'s; admins can delete anything', async () => {
  const store = memoryStore();
  payingMembers.add('other@example.com');
  await store.touchMember('other@example.com', new Date().toISOString());
  const theirs = await store.createPost({ email: 'other@example.com', title: 'Theirs', body: 'x' });
  const cookie = await cookieFor(MEMBER);
  assert.equal((await handleBoard(post({ action: 'delete-post', id: String(theirs) }, cookie), env, store)).status, 403);
  await handleBoard(post({ action: 'delete-post', id: String(theirs) }, await cookieFor('boss@example.com')), env, store);
  assert.equal(await store.getPost(theirs), null);
});

test('only admins can post as The Society', async () => {
  const store = memoryStore();
  const cookie = await cookieFor(MEMBER);
  await store.touchMember(MEMBER, new Date().toISOString());
  await store.setDisplayName(MEMBER, 'Dave');
  await handleBoard(post({ action: 'post', title: 'Official!', body: 'Hello all', as_society: '1', pinned: '1' }, cookie), env, store);
  assert.equal(store.posts[0].is_society, false);
  assert.equal(store.posts[0].pinned, false);

  await handleBoard(post({ action: 'post', title: 'Welcome, Daves', body: 'Hello all', as_society: '1', pinned: '1' }, await cookieFor('boss@example.com')), env, store);
  assert.equal(store.posts[1].is_society, true);
  assert.equal(store.posts[1].pinned, true);
  assert.equal(store.posts[1].author_email, null);
});

test('someone whose membership has ended is signed out at the daily re-check', async () => {
  const store = memoryStore();
  await store.touchMember(MEMBER, new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString());
  payingMembers.delete(MEMBER);
  const res = await handleBoard(get('/api/board', await cookieFor(MEMBER)), env, store);
  assert.match(await res.text(), /Email me a link/);
  assert.match(res.headers.get('set-cookie'), /Max-Age=0/);
});

test('posts from another website are refused', async () => {
  const res = await handleBoard(post({ action: 'logout' }, null, 'https://evil.example'), env, memoryStore());
  assert.equal(res.status, 403);
});

test('posting is rate limited', async () => {
  const store = memoryStore();
  const cookie = await cookieFor(MEMBER);
  await store.touchMember(MEMBER, new Date().toISOString());
  await store.setDisplayName(MEMBER, 'Dave');
  for (let i = 0; i < 5; i++) await handleBoard(post({ action: 'post', title: `Post ${i}`, body: 'Hello' }, cookie), env, store);
  const res = await handleBoard(post({ action: 'post', title: 'One more', body: 'Hello' }, cookie), env, store);
  assert.equal(res.headers.get('location'), '/board?m=slow');
});

test('formatBody makes links clickable without letting HTML through', () => {
  const out = formatBody('See https://example.com/a?b=1.\n\n<b>bold</b>');
  assert.match(out, /<a href="https:\/\/example.com\/a\?b=1" rel="nofollow ugc noopener"/);
  assert.match(out, /&lt;b&gt;bold&lt;\/b&gt;/);
});

test('setUpBoard adds the Society opening threads once, and never again', async () => {
  const { setUpBoard, OPENING_THREADS } = await import('../lib/board-seed.js');
  const store = memoryStore();
  assert.equal((await setUpBoard(store)).seeded, OPENING_THREADS.length);
  assert.equal((await setUpBoard(store)).seeded, 0);
  const posts = await store.listPosts();
  assert.equal(posts.length, OPENING_THREADS.length);
  assert.ok(posts.every((p) => p.is_society && p.author_email === null));
  assert.equal(posts[0].title, 'Welcome to the Dave Board');
});
