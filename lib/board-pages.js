// HTML for the members' board. Uses the site's styles.css plus board.css.
// Everything a member typed goes through esc() or formatBody().

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

// Plain text in, safe HTML out: paragraphs, line breaks and clickable links.
export function formatBody(text) {
  return String(text ?? '').trim().split(/\n\s*\n/).map((para) => {
    const html = esc(para).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)'"]/g, (url) =>
      `<a href="${url}" rel="nofollow ugc noopener" target="_blank">${url}</a>`);
    return `<p>${html.replace(/\n/g, '<br>')}</p>`;
  }).join('\n');
}

export function timeAgo(date, now = Date.now()) {
  const s = Math.max(0, Math.round((now - new Date(date).getTime()) / 1000));
  if (s < 60) return 'just now';
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [name, size] of units) {
    const n = Math.floor(s / size);
    if (n >= 1) return `${n} ${name}${n === 1 ? '' : 's'} ago`;
  }
  return 'just now';
}

const MESSAGES = {
  sent: ['ok', "Check your email. If that address belongs to a member, a sign-in link is on its way. It works for 30 minutes."],
  expired: ['error', 'That sign-in link has expired or has already been replaced. Ask for a new one below.'],
  notmember: ['error', "That email address doesn't have an active membership. Use the address you joined with (or the one your gift was sent to)."],
  email: ['error', "That doesn't look like an email address."],
  name: ['error', 'Choose the name other Daves will see before you post.'],
  namebad: ['error', 'Names need to be between 2 and 40 characters.'],
  saved: ['ok', 'Name saved.'],
  short: ['error', "That's a bit short. Give the other Daves something to work with."],
  long: ['error', "That's longer than the board allows. Trim it down a bit."],
  slow: ['error', "You're posting faster than the committee can read. Have a cup of tea and try again in a bit."],
  deleted: ['ok', 'Deleted.'],
  out: ['ok', "You're signed out. See you soon, Dave."],
  gone: ['error', "That thread isn't here any more."],
};

function flash(code) {
  const m = MESSAGES[code];
  return m ? `<p class="board-flash board-flash-${m[0]}" role="${m[0] === 'error' ? 'alert' : 'status'}">${esc(m[1])}</p>` : '';
}

function layout({ title, body, member }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | The Society of Daves</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Permanent+Marker&display=swap">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/board.css">
</head>
<body class="board-body">
  <a class="skip" href="#main">Skip to content</a>
  <header class="wrap masthead">
    <a class="wordmark" href="/">The Society of <span>Daves</span></a>
    ${member ? `<form method="post" action="/api/board" class="board-signout">
      <input type="hidden" name="action" value="logout">
      <span>Signed in as <a href="/board?edit=name"><strong>${esc(member.display_name || 'A Dave')}</strong></a></span>
      <button type="submit" class="board-link">Sign out</button>
    </form>` : ''}
  </header>
  <main id="main" class="wrap board">
${body}
  </main>
  <footer class="wrap board-foot">
    <p><a href="/">The Society of Daves</a> &middot; <a href="/api/manage">Manage membership</a> &middot; <a href="/terms">Terms</a> &middot; Be nice. Every Dave is somebody's Dave.</p>
  </footer>
</body>
</html>`;
}

const banner = (sub) => `<div class="board-banner">
      <p class="board-kicker">Members only</p>
      <h1>The Dave Board</h1>
      <p class="board-sub">${sub}</p>
    </div>`;

// What a signed-out visitor sees behind the sign-in box: the thread list,
// greyed out. Only the opening threads (already public) show their titles;
// every other title becomes a blank bar, so nothing posted for members
// reaches a non-member. Bodies and member names are never included.
export function lockedBoard(posts, now, publicTitles = new Set()) {
  const rows = posts.slice(0, 8).map((p) => `
        <li class="board-thread${p.is_society ? ' board-thread-society' : ''}${p.pinned ? ' board-thread-pinned' : ''}">
          <span class="board-thread-link">
            ${p.pinned ? '<span class="board-pin">Pinned</span>' : ''}
            ${p.is_society && publicTitles.has(p.title)
              ? `<span class="board-thread-title">${esc(p.title)}</span>`
              : `<span class="board-thread-title board-redacted" style="width:${55 + ((p.id * 37) % 40)}%"></span>`}
            <span class="board-thread-meta">${p.is_society ? '<span class="board-society">The Society</span>' : '<span class="board-author">A Dave</span>'} <span class="board-when">&middot; ${timeAgo(p.created_at, now)}</span></span>
          </span>
          <span class="board-count">${p.comment_count}<small>${p.comment_count === 1 ? 'reply' : 'replies'}</small></span>
        </li>`).join('');
  return `<div class="board-backdrop" aria-hidden="true" inert>
      <div class="board-card board-new"><span class="button button-small">Start a new thread</span></div>
      <h2 class="board-heading">Threads</h2>
      <ul class="board-threads">${rows}
      </ul>
    </div>`;
}

export function signInPage({ message, posts = [], publicTitles, now = Date.now() } = {}) {
  return layout({
    title: "The Dave Board (members' message board)",
    body: `    ${banner('Where Daves talk to other Daves. No Steves.')}
    <div class="board-locked${posts.length ? '' : ' board-locked-empty'}">
    ${posts.length ? lockedBoard(posts, now, publicTitles) : ''}
    <div class="board-gate">
    ${flash(message)}
    <section class="board-card board-signin" aria-labelledby="signin-title">
      <h2 id="signin-title">Sign in</h2>
      <p>Type the email address you joined with (or the one your gift membership was sent to). We'll email you a link. No passwords.</p>
      <form method="post" action="/api/board" class="board-form">
        <input type="hidden" name="action" value="login">
        <label for="email">Email address</label>
        <input id="email" name="email" type="email" autocomplete="email" required maxlength="200">
        <button class="button" type="submit">Email me a link</button>
      </form>
      <p class="board-small">Not a member yet? <a href="/#join">Join for $1 a month</a>, or <a href="/gift">give a Dave a membership</a>.</p>
    </section>
    </div>
    </div>`,
  });
}

function nameForm(member, returnTo = '/board') {
  return `<section class="board-card" aria-labelledby="name-title">
      <h2 id="name-title">${member.display_name ? 'Change your board name' : 'What should the other Daves call you?'}</h2>
      <p>This is shown next to everything you post. Something like "Dave from Leeds" or "Big Dave" works well. Avoid your full name if you'd rather not be findable.</p>
      <form method="post" action="/api/board" class="board-form board-inline">
        <input type="hidden" name="action" value="name">
        <input type="hidden" name="return" value="${esc(returnTo)}">
        <label for="display_name" class="visually-hidden">Board name</label>
        <input id="display_name" name="display_name" required minlength="2" maxlength="40" value="${esc(member.display_name || '')}" placeholder="Dave from Leeds">
        <button class="button button-small" type="submit">Save</button>
      </form>
    </section>`;
}

const byline = (row, now) => `${row.is_society
  ? '<span class="board-society">The Society</span>'
  : `<span class="board-author">${esc(row.author_name)}</span>`} <span class="board-when">&middot; <time datetime="${new Date(row.created_at).toISOString()}">${timeAgo(row.created_at, now)}</time></span>`;

const societyOptions = (admin, withPin) => admin ? `<p class="board-admin-opts">
          <label><input type="checkbox" name="as_society" value="1"> Post as The Society</label>
          ${withPin ? '<label><input type="checkbox" name="pinned" value="1"> Pin to the top</label>' : ''}
        </p>` : '';

export function indexPage({ member, posts, admin = false, message, editName = false, now = Date.now() }) {
  const needsName = !member.display_name || editName;
  const list = posts.length ? posts.map((p) => `
      <li class="board-thread${p.is_society ? ' board-thread-society' : ''}${p.pinned ? ' board-thread-pinned' : ''}">
        <a class="board-thread-link" href="/board/${p.id}">
          ${p.pinned ? '<span class="board-pin">Pinned</span>' : ''}
          <span class="board-thread-title">${esc(p.title)}</span>
          <span class="board-thread-meta">${byline(p, now)}</span>
        </a>
        <span class="board-count" aria-label="${p.comment_count} replies">${p.comment_count}<small>${p.comment_count === 1 ? 'reply' : 'replies'}</small></span>
      </li>`).join('') : '<li class="board-empty">Nothing here yet. Be the first Dave to say something.</li>';

  return layout({
    title: 'The Dave Board',
    member,
    body: `    ${banner(`Welcome back, ${esc(member.display_name || 'Dave')}. Where Daves talk to other Daves. No Steves.`)}
    ${flash(message)}
    ${needsName ? nameForm(member) : ''}
    ${member.display_name ? `<details class="board-card board-new"${message === 'short' || message === 'long' ? ' open' : ''}>
      <summary><span class="button button-small">Start a new thread</span></summary>
      <form method="post" action="/api/board" class="board-form">
        <input type="hidden" name="action" value="post">
        <label for="title">Title</label>
        <input id="title" name="title" required minlength="3" maxlength="120" placeholder="Which Dave are you?">
        <label for="body">What's on your mind, Dave?</label>
        <textarea id="body" name="body" required rows="6" maxlength="5000"></textarea>
        ${societyOptions(admin, true)}
        <button class="button button-small" type="submit">Post it</button>
      </form>
    </details>` : ''}
    <section aria-labelledby="threads-title">
      <h2 id="threads-title" class="board-heading">Threads</h2>
      <ul class="board-threads">${list}
      </ul>
    </section>`,
  });
}

export function postPage({ member, post, admin = false, message, now = Date.now() }) {
  const canDelete = (row) => admin || (row.author_email && row.author_email === member.email);
  const deleteButton = (action, id) => `<form method="post" action="/api/board" class="board-delete">
          <input type="hidden" name="action" value="${action}"><input type="hidden" name="id" value="${id}">
          <input type="hidden" name="post" value="${post.id}">
          <button type="submit" class="board-link">Delete</button>
        </form>`;
  const comments = post.comments.map((c) => `
      <li id="c-${c.id}" class="board-comment${c.is_society ? ' board-comment-society' : ''}">
        <p class="board-meta">${byline(c, now)}</p>
        <div class="board-text">${formatBody(c.body)}</div>
        ${canDelete(c) ? deleteButton('delete-comment', c.id) : ''}
      </li>`).join('');

  return layout({
    title: post.title,
    member,
    body: `    <p class="board-back"><a href="/board">Back to all threads</a></p>
    ${flash(message)}
    <article class="board-card board-post${post.is_society ? ' board-post-society' : ''}">
      <h1>${esc(post.title)}</h1>
      <p class="board-meta">${byline(post, now)}</p>
      <div class="board-text">${formatBody(post.body)}</div>
      ${canDelete(post) ? deleteButton('delete-post', post.id) : ''}
    </article>
    <section aria-labelledby="replies-title">
      <h2 id="replies-title" class="board-heading">${post.comments.length} ${post.comments.length === 1 ? 'reply' : 'replies'}</h2>
      <ol class="board-comments">${comments}
      </ol>
      ${member.display_name ? `<form method="post" action="/api/board" class="board-card board-form" id="reply">
        <input type="hidden" name="action" value="comment">
        <input type="hidden" name="post" value="${post.id}">
        <label for="reply-body">Add a reply</label>
        <textarea id="reply-body" name="body" required rows="4" maxlength="3000"></textarea>
        ${societyOptions(admin, false)}
        <button class="button button-small" type="submit">Reply</button>
      </form>` : nameForm(member, `/board/${post.id}`)}
    </section>`,
  });
}

export function notFoundPage({ member }) {
  return layout({
    title: 'Not found',
    member,
    body: `    <p class="board-back"><a href="/board">Back to all threads</a></p>
    ${flash('gone')}`,
  });
}

export function loginEmail({ link }) {
  const subject = 'Your sign-in link for the Dave Board';
  const text = `Here's your link to the Dave Board, the members' message board:

${link}

It works for 30 minutes. If you didn't ask for it, ignore this email and nothing will happen.

Yours in Daveness,
The Society of Daves`;
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#EEF0F3;font-family:Arial,Helvetica,sans-serif;color:#000">
<table role="presentation" width="100%" style="max-width:520px;margin:0 auto;background:#fff;border:3px solid #000">
  <tr><td style="background:#D9232D;color:#fff;padding:16px 22px;font-family:'Arial Black',Arial,sans-serif;font-size:26px;text-transform:uppercase">The Dave Board</td></tr>
  <tr><td style="padding:22px;font-size:16px;line-height:1.55">
    <p style="margin:0 0 18px">Here's your link to the members' message board.</p>
    <p style="margin:0 0 18px"><a href="${esc(link)}" style="display:inline-block;background:#FFF04D;color:#000;border:3px solid #000;padding:12px 20px;font-family:'Arial Black',Arial,sans-serif;text-transform:uppercase;text-decoration:none">Sign in to the board</a></p>
    <p style="margin:0 0 18px;font-size:14px;color:#4A5260">It works for 30 minutes. If you didn't ask for it, ignore this email and nothing will happen.</p>
    <p style="margin:0">Yours in Daveness,<br>The Society of Daves</p>
  </td></tr>
</table></body></html>`;
  return { subject, html, text };
}
