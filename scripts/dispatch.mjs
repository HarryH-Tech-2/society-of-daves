// Builds an issue of The Dave Dispatch.
//
//   npm run dispatch -- 2027-01            preview in your browser (previews/2027-01.html)
//   npm run dispatch -- 2027-01 --draft    also save it in Resend as a draft Broadcast
//                                          to the Members segment. Nothing is sent:
//                                          you review it in Resend and press Send.
//   npm run dispatch -- --setup            create the "Society of Daves members" segment
//                                          in Resend (once) and print its ID
//
// The issue's words live in content/dispatch/<YYYY-MM>.mjs.

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { exec } from 'node:child_process';
import { loadEnv } from './env.mjs';
import { dispatchEmail } from '../lib/dispatch-email.js';
import { posts } from '../content/posts.mjs';

const env = await loadEnv();
const args = process.argv.slice(2);
const siteUrl = 'https://societyofdaves.com';
const SEGMENT_NAME = 'Society of Daves members';

async function resend(method, path, body) {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is missing from .env.local');
  const res = await fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Resend ${method} ${path} failed (${res.status}): ${JSON.stringify(data)}`);
  return data;
}

if (args.includes('--setup')) {
  const existing = (await resend('GET', '/segments')).data || [];
  const found = existing.find((s) => s.name === SEGMENT_NAME);
  const segment = found || await resend('POST', '/segments', { name: SEGMENT_NAME });
  console.log(`${found ? 'Already exists' : 'Created'}: "${SEGMENT_NAME}"`);
  console.log(`\nRESEND_SEGMENT_ID=${segment.id}\n`);
  console.log('Put that in .env.local and in Vercel (Settings > Environment Variables), then redeploy.');
  process.exit(0);
}

const slug = args.find((a) => /^\d{4}-\d{2}$/.test(a));
if (!slug) {
  console.error('Which issue? For example: npm run dispatch -- 2027-01');
  process.exit(1);
}

const issue = (await import(new URL(`../content/dispatch/${slug}.mjs`, import.meta.url).href)).default;
const blogPosts = (issue.blog || []).map((s) => {
  const post = posts.find((p) => p.slug === s);
  if (!post) throw new Error(`No blog post with slug "${s}" in content/posts.mjs`);
  return { title: post.title, url: `${siteUrl}/blog/${post.slug}/` };
});

const email = dispatchEmail(issue, { siteUrl, blogPosts });

// The preview fills in Resend's placeholders the way a member would see them.
const preview = email.html
  .replaceAll('{{{FIRST_NAME|Dave}}}', 'Dave')
  .replaceAll('{{{RESEND_UNSUBSCRIBE_URL}}}', '#unsubscribe');
await mkdir(new URL('../previews/', import.meta.url), { recursive: true });
const previewPath = fileURLToPath(new URL(`../previews/${slug}.html`, import.meta.url));
await writeFile(previewPath, preview);
console.log(`Subject: ${email.subject}`);
console.log(`Preview: ${previewPath}`);
if (!args.includes('--no-open')) {
  const opener = process.platform === 'win32' ? 'start ""' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${opener} "${previewPath}"`);
}

if (args.includes('--draft')) {
  if (!env.RESEND_SEGMENT_ID) {
    console.error('\nRESEND_SEGMENT_ID is not set. Run: npm run dispatch -- --setup');
    process.exit(1);
  }
  const broadcast = await resend('POST', '/broadcasts', {
    segment_id: env.RESEND_SEGMENT_ID,
    from: env.EMAIL_FROM || 'The Society of Daves <hello@societyofdaves.com>',
    reply_to: 'hello@societyofdaves.com',
    subject: email.subject,
    html: email.html,
    text: email.text,
    name: `Dave Dispatch ${slug}`,
  });
  console.log(`\nSaved in Resend as a draft Broadcast (${broadcast.id}). Nothing has been sent.`);
  console.log('Review it at https://resend.com/broadcasts and press Send (or schedule it) when you\'re happy.');
}
