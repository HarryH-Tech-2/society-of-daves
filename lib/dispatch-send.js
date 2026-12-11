// Sends The Dave Dispatch on schedule. Called by .github/workflows/dispatch.yml
// through /api/cron/dispatch with the CRON_SECRET.
//
// Each issue goes out at 09:00 UTC on its send date (the 1st of its month, or
// the issue's own `sendOn`). The job runs every day. When an issue is due
// tomorrow or today, it saves it in Resend as a Broadcast to the members'
// segment and schedules (or sends) it. GitHub often starts scheduled jobs hours
// late, which is why it books the send a day ahead. An issue that's already in
// Resend as anything other than a draft is never sent again. An issue more than
// 6 days late is skipped rather than sent stale.

import { dispatchEmail } from './dispatch-email.js';

const RESEND_API = 'https://api.resend.com';
const SEND_HOUR_UTC = 9;
const LATE_LIMIT_DAYS = 6;
const DAY = 24 * 60 * 60 * 1000;

export const sendDate = (issue) => issue.sendOn || `${issue.slug}-01`;
export const broadcastName = (issue) => `Dave Dispatch ${issue.slug}`;

// The issue to handle now, or null. Picks the latest issue whose send date is
// between LATE_LIMIT_DAYS ago and tomorrow.
export function dueIssue(issues, now = new Date()) {
  const day = (offset) => new Date(now.getTime() + offset * DAY).toISOString().slice(0, 10);
  const earliest = day(-LATE_LIMIT_DAYS);
  const latest = day(1);
  const due = issues
    .filter((i) => sendDate(i) >= earliest && sendDate(i) <= latest)
    .sort((a, b) => sendDate(a).localeCompare(sendDate(b)));
  return due.at(-1) || null;
}

// When Resend should send it: 09:00 UTC on the send date, or now if that has passed.
export function scheduledAt(issue, now = new Date()) {
  const at = new Date(`${sendDate(issue)}T${String(SEND_HOUR_UTC).padStart(2, '0')}:00:00Z`);
  return at.getTime() > now.getTime() + 5 * 60 * 1000 ? at.toISOString() : null;
}

export function issueEmail(issue, posts, siteUrl = 'https://societyofdaves.com') {
  const blogPosts = (issue.blog || []).map((slug) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) throw new Error(`Issue ${issue.slug}: no blog post with slug "${slug}"`);
    return { title: post.title, url: `${siteUrl}/blog/${post.slug}/` };
  });
  return dispatchEmail(issue, { siteUrl, blogPosts });
}

async function resend(apiKey, method, path, body) {
  const res = await fetch(`${RESEND_API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Resend ${method} ${path} failed (${res.status}): ${JSON.stringify(data)}`);
  return data;
}

export async function runDispatch({ env, issues, posts, now = new Date(), dryRun = false }) {
  const issue = dueIssue(issues, now);
  if (!issue) return { action: 'nothing due' };

  const name = broadcastName(issue);
  const when = scheduledAt(issue, now);
  const base = { issue: issue.slug, sendDate: sendDate(issue), scheduledAt: when || 'now' };
  const email = issueEmail(issue, posts, env.SITE_URL || 'https://societyofdaves.com');

  if (!env.RESEND_API_KEY || !env.RESEND_SEGMENT_ID) {
    throw new Error('RESEND_API_KEY and RESEND_SEGMENT_ID must be set');
  }
  const existing = ((await resend(env.RESEND_API_KEY, 'GET', '/broadcasts?limit=100')).data || [])
    .filter((b) => b.name === name && b.status !== 'draft');
  if (existing.length) return { ...base, action: 'already in Resend', status: existing[0].status };

  if (dryRun) return { ...base, action: 'would send', subject: email.subject };

  const broadcast = await resend(env.RESEND_API_KEY, 'POST', '/broadcasts', {
    segment_id: env.RESEND_SEGMENT_ID,
    from: env.EMAIL_FROM || 'The Society of Daves <hello@societyofdaves.com>',
    reply_to: 'hello@societyofdaves.com',
    subject: email.subject,
    html: email.html,
    text: email.text,
    name,
  });
  await resend(env.RESEND_API_KEY, 'POST', `/broadcasts/${broadcast.id}/send`, { scheduled_at: when || 'in 1 min' });
  return { ...base, action: when ? 'scheduled' : 'sent', broadcast: broadcast.id, subject: email.subject };
}

export async function handleDispatchCron(request, env, { issues, posts }) {
  const auth = request.headers.get('authorization') || '';
  if (!env.CRON_SECRET || auth !== `Bearer ${env.CRON_SECRET}`) {
    return Response.json({ error: 'unauthorised' }, { status: 401 });
  }
  const dryRun = new URL(request.url).searchParams.get('dry') === '1';
  try {
    return Response.json(await runDispatch({ env, issues, posts, dryRun }));
  } catch (error) {
    console.error(error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
