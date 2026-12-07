// The Dave Dispatch: the monthly members' newsletter, in the "Tabloid" style
// (red masthead, shouty lead story, yellow forward strip).
//
// Each issue's words live in content/dispatch/YYYY-MM.mjs. This file turns
// one of those into an email that holds up in Gmail, Outlook and Apple Mail:
// tables for layout, inline styles, and fonts that fall back to Arial Black.
//
// It's sent as a Resend Broadcast, so it can use Resend's placeholders:
//   {{{FIRST_NAME|Dave}}}      the contact's first name, or "Dave"
//   {{{RESEND_UNSUBSCRIBE_URL}}} the one-click unsubscribe link

import { referralLinks } from './welcome-email.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
// Issue content may use simple inline HTML (<b>, <i>, <a>); the text version drops it.
const toText = (html) => String(html)
  .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '$2 ($1)')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export const FIRST_NAME = '{{{FIRST_NAME|Dave}}}';
export const UNSUBSCRIBE = '{{{RESEND_UNSUBSCRIBE_URL}}}';

const RED = '#D9232D';
const YELLOW = '#FFF04D';
const HEAVY = "'Archivo Black','Arial Black',Arial,Helvetica,sans-serif";
const BODY = 'Arial,Helvetica,sans-serif';
const BORDER = '3px solid #000';

const label = (text, bg = '#000', color = '#fff') =>
  `<span style="display:inline-block;background:${bg};color:${color};font-family:${HEAVY};font-size:12px;letter-spacing:1px;text-transform:uppercase;padding:3px 8px;margin:0 0 10px">${esc(text)}</span>`;
const para = (html, extra = '') => `<p style="margin:0 0 12px;${extra}">${html}</p>`;
const button = (href, text, bg = RED, color = '#fff') =>
  `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${color};font-family:${HEAVY};font-size:15px;text-transform:uppercase;text-decoration:none;padding:12px 20px;border:${BORDER}">${esc(text)} &rarr;</a>`;

// Checks an issue file has everything the template needs, so a missing field
// fails loudly before anything reaches Resend.
export function checkIssue(issue) {
  const need = ['number', 'month', 'subject', 'preheader', 'lead', 'stat', 'daveOfTheMonth'];
  const missing = need.filter((k) => !issue?.[k]);
  if (!issue?.lead?.headline || !issue?.lead?.paragraphs?.length) missing.push('lead.headline/paragraphs');
  if (!issue?.stat?.number || !issue?.stat?.caption) missing.push('stat.number/caption');
  if (!issue?.daveOfTheMonth?.name || !issue?.daveOfTheMonth?.paragraphs?.length) missing.push('daveOfTheMonth.name/paragraphs');
  if (missing.length) throw new Error(`Dispatch issue is missing: ${missing.join(', ')}`);
  return issue;
}

// blogPosts: [{ title, url }] picked by the caller (scripts/dispatch.mjs).
export function dispatchEmail(issue, { siteUrl = 'https://societyofdaves.com', blogPosts = [] } = {}) {
  checkIssue(issue);
  const { lead, stat, daveOfTheMonth: dotm } = issue;
  const campaign = `dispatch-${issue.slug || issue.number}`;
  const tag = (url, content) => {
    if (!url.startsWith(siteUrl)) return url;
    return `${url}${url.includes('?') ? '&' : '?'}utm_source=dispatch&utm_medium=email&utm_campaign=${campaign}&utm_content=${content}`;
  };
  const refer = referralLinks(siteUrl, campaign);
  const boardUrl = tag(`${siteUrl}/board`, 'board');

  const brief = (issue.brief || []).map((item) => `
          <tr><td valign="top" style="padding:0 10px 10px 0;color:${RED};font-family:${HEAVY};font-size:16px;line-height:1.4">&#9654;</td>
              <td style="padding:0 0 10px;font-size:15px;line-height:1.5">${item}</td></tr>`).join('');

  const blog = blogPosts.map((p) => `
          <tr><td style="padding:0 0 10px;font-size:15px;line-height:1.4"><a href="${esc(tag(p.url, 'blog'))}" style="color:#000;font-weight:700">${esc(p.title)}</a></td></tr>`).join('');

  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<title>${esc(issue.subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Permanent+Marker&display=swap" rel="stylesheet">
<style>
  a { color: #000; }
  @media (max-width: 620px) {
    .stack { display: block !important; width: 100% !important; box-sizing: border-box; }
    .stack + .stack { border-left: 0 !important; border-top: ${BORDER} !important; }
    .mast { font-size: 40px !important; }
    .headline { font-size: 38px !important; }
    .burst { display: none !important; }
    .pad { padding-left: 16px !important; padding-right: 16px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#EEF0F3;font-family:${BODY};color:#000">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(issue.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF0F3"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fff;border:${BORDER}">

  <!-- ticker -->
  <tr><td class="pad" style="background:#000;color:#fff;font-family:${HEAVY};font-size:11px;letter-spacing:1px;text-transform:uppercase;padding:7px 20px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="color:#fff;font-family:${HEAVY};font-size:11px">Members only</td>
      <td align="right" style="color:${YELLOW};font-family:${HEAVY};font-size:11px">Still only $1</td>
    </tr></table>
  </td></tr>

  <!-- masthead -->
  <tr><td class="pad" style="background:${RED};padding:18px 20px 14px;border-bottom:${BORDER}">
    <div class="mast" style="font-family:${HEAVY};font-size:54px;line-height:.92;letter-spacing:-2px;color:#fff;text-transform:uppercase">The Dave<br>Dispatch</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px;border-top:2px solid #fff"><tr>
      <td style="padding-top:6px;color:#fff;font-family:${HEAVY};font-size:12px;text-transform:uppercase">Issue No. ${esc(issue.number)} &middot; ${esc(issue.month)}</td>
      <td align="right" style="padding-top:6px;color:#fff;font-family:${HEAVY};font-size:12px;text-transform:uppercase">The Society of Daves</td>
    </tr></table>
  </td></tr>

  <!-- lead story -->
  <tr><td class="pad" style="padding:22px 20px 10px;border-bottom:${BORDER}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td valign="top">
        ${label(lead.kicker || 'Exclusive', RED)}
        <div class="headline" style="font-family:${HEAVY};font-size:46px;line-height:.95;letter-spacing:-1px;text-transform:uppercase;margin:0 0 14px">${esc(lead.headline)}</div>
      </td>
      ${lead.burst ? `<td class="burst" valign="top" width="96" style="padding-left:10px">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr><td align="center" valign="middle" width="92" height="92" style="width:92px;height:92px;background:${YELLOW};border:${BORDER};border-radius:50%;font-family:${HEAVY};font-size:13px;line-height:1.05;text-transform:uppercase;padding:6px">${esc(lead.burst)}</td></tr></table>
      </td>` : ''}
    </tr></table>
    <div style="font-size:16px;line-height:1.55">
      ${para(`<b>Morning, ${FIRST_NAME}.</b> ${lead.paragraphs[0]}`)}
      ${lead.paragraphs.slice(1).map((p) => para(p)).join('\n      ')}
    </div>
  </td></tr>

  <!-- stat + dave of the month -->
  <tr><td style="border-bottom:${BORDER}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td class="stack pad" valign="top" width="42%" style="width:42%;padding:20px;background:#FFFDF7">
        ${label('The Dave stat')}
        <div style="font-family:${HEAVY};font-size:48px;line-height:1;color:${RED};letter-spacing:-1px;margin:0 0 8px">${esc(stat.number)}</div>
        <div style="font-size:15px;line-height:1.45">${stat.caption}</div>
        ${stat.source ? `<div style="font-size:12px;color:#555;margin-top:8px">${stat.source}</div>` : ''}
      </td>
      <td class="stack pad" valign="top" style="padding:20px;border-left:${BORDER}">
        ${label('Dave of the month', YELLOW, '#000')}
        <div style="font-family:${HEAVY};font-size:24px;line-height:1.05;text-transform:uppercase;margin:0 0 8px">${esc(dotm.name)}</div>
        <div style="font-size:15px;line-height:1.5">${dotm.paragraphs.map((p) => para(p)).join('')}</div>
      </td>
    </tr></table>
  </td></tr>

  ${brief ? `<!-- in brief -->
  <tr><td class="pad" style="padding:20px 20px 10px;border-bottom:${BORDER}">
    ${label('In brief')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${brief}
    </table>
  </td></tr>` : ''}

  ${issue.board ? `<!-- members' board -->
  <tr><td class="pad" style="background:#000;color:#fff;padding:22px 20px;border-bottom:${BORDER}">
    ${label("Members' board", YELLOW, '#000')}
    <div style="font-family:${HEAVY};font-size:28px;line-height:1;text-transform:uppercase;color:#fff;margin:0 0 10px">${esc(issue.board.headline)}</div>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.5;color:#fff">${issue.board.body}</p>
    ${button(boardUrl, issue.board.button || 'Go to the board', YELLOW, '#000')}
  </td></tr>` : ''}

  ${blog ? `<!-- from the blog -->
  <tr><td class="pad" style="padding:20px 20px 10px;border-bottom:${BORDER}">
    ${label('Further Dave reading')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${blog}
    </table>
  </td></tr>` : ''}

  <!-- forward strip -->
  <tr><td class="pad" style="background:${YELLOW};padding:20px">
    <div style="font-family:${HEAVY};font-size:24px;line-height:1.05;text-transform:uppercase;margin:0 0 8px">Know another Dave? Forward this.</div>
    <p style="margin:0 0 14px;font-size:15px;line-height:1.5">It's what Dave would do. Every Dave deserves to be organised, and most of them don't know we exist yet.</p>
    <p style="margin:0;font-size:15px;line-height:2">${button(refer.mailto, 'Email a Dave', '#000', '#fff')}&nbsp; ${button(refer.giftUrl, 'Gift a membership', RED, '#fff')}</p>
  </td></tr>

  <!-- footer -->
  <tr><td class="pad" style="background:#000;color:#fff;padding:18px 20px;font-size:12px;line-height:1.6">
    <p style="margin:0 0 6px;color:#fff;font-family:${HEAVY};font-size:13px;text-transform:uppercase">Yours in Daveness, the Society of Daves</p>
    <p style="margin:0 0 6px;color:#ccc">You're getting The Dave Dispatch because you're a member of the Society of Daves, or someone gave you a membership.</p>
    <p style="margin:0;color:#ccc"><a href="${esc(siteUrl)}" style="color:#fff">societyofdaves.com</a> &middot; <a href="${esc(siteUrl)}/api/manage" style="color:#fff">Manage membership</a> &middot; <a href="${UNSUBSCRIBE}" style="color:#fff">Unsubscribe</a></p>
  </td></tr>

</table>
</td></tr></table>
</body></html>`;

  const text = [
    `THE DAVE DISPATCH · Issue No. ${issue.number} · ${issue.month}`,
    '',
    `${(lead.kicker || 'Exclusive').toUpperCase()}: ${lead.headline.toUpperCase()}`,
    '',
    `Morning, ${FIRST_NAME}. ${toText(lead.paragraphs[0])}`,
    ...lead.paragraphs.slice(1).flatMap((p) => ['', toText(p)]),
    '',
    `THE DAVE STAT: ${stat.number}`,
    toText(stat.caption),
    ...(stat.source ? [toText(stat.source)] : []),
    '',
    `DAVE OF THE MONTH: ${dotm.name}`,
    ...dotm.paragraphs.map(toText),
    ...(issue.brief?.length ? ['', 'IN BRIEF', ...issue.brief.map((b) => `- ${toText(b)}`)] : []),
    ...(issue.board ? ['', `MEMBERS' BOARD: ${issue.board.headline}`, toText(issue.board.body), boardUrl] : []),
    ...(blogPosts.length ? ['', 'FURTHER DAVE READING', ...blogPosts.map((p) => `- ${p.title}: ${tag(p.url, 'blog')}`)] : []),
    '',
    'KNOW ANOTHER DAVE? FORWARD THIS.',
    `Send them this link: ${refer.joinUrl}`,
    `Or give one a membership: ${refer.giftUrl}`,
    '',
    'Yours in Daveness,',
    'The Society of Daves',
    '',
    `Manage membership: ${siteUrl}/api/manage`,
    `Unsubscribe: ${UNSUBSCRIBE}`,
  ].join('\n');

  return { subject: issue.subject, html, text };
}
