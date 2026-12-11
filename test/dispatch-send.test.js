import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dueIssue, scheduledAt, sendDate, issueEmail, runDispatch } from '../lib/dispatch-send.js';
import { issues } from '../content/dispatch/index.mjs';
import { posts } from '../content/posts.mjs';

const at = (iso) => new Date(iso);

test('every issue builds, with real blog links, and they run January to December 2027 in order', () => {
  assert.deepEqual(issues.map((i) => i.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  for (const issue of issues) {
    const email = issueEmail(issue, posts);
    assert.match(email.subject, new RegExp(`Issue ${issue.number}\\)`));
    assert.doesNotMatch(email.html + email.text, /[←→]|undefined/);
  }
  const dates = issues.map(sendDate);
  assert.deepEqual([...dates].sort(), dates, 'send dates are in order');
});

test('each issue is due from the day before its send date until 6 days after', () => {
  assert.equal(dueIssue(issues, at('2026-12-28T12:00:00Z')), null);
  assert.equal(dueIssue(issues, at('2026-12-31T20:00:00Z')).slug, '2027-01');
  assert.equal(dueIssue(issues, at('2027-01-07T20:00:00Z')).slug, '2027-01');
  assert.equal(dueIssue(issues, at('2027-01-08T20:00:00Z')), null);
  assert.equal(dueIssue(issues, at('2027-02-24T20:00:00Z')).slug, '2027-03', 'St David issue goes early');
  assert.equal(dueIssue(issues, at('2027-03-01T10:00:00Z')).slug, '2027-03', 'and is not replaced by issue 4');
  assert.equal(dueIssue(issues, at('2027-11-30T22:00:00Z')).slug, '2027-12');
});

test('the send is booked for 09:00 UTC on the day, or sent now if that has passed', () => {
  const jan = issues[0];
  assert.equal(scheduledAt(jan, at('2026-12-31T21:00:00Z')), '2027-01-01T09:00:00.000Z');
  assert.equal(scheduledAt(jan, at('2027-01-01T08:00:00Z')), '2027-01-01T09:00:00.000Z');
  assert.equal(scheduledAt(jan, at('2027-01-01T10:00:00Z')), null);
});

function fakeResend(broadcasts) {
  const calls = [];
  globalThis.fetch = async (url, opts) => {
    calls.push({ url: String(url), method: opts.method, body: opts.body && JSON.parse(opts.body) });
    const data = opts.method === 'GET' ? { data: broadcasts } : { id: 'b_1' };
    return new Response(JSON.stringify(data), { status: 200 });
  };
  return calls;
}
const env = { RESEND_API_KEY: 're_x', RESEND_SEGMENT_ID: 'seg_1' };

test('a due issue is saved to the members segment and scheduled', async () => {
  const calls = fakeResend([{ name: 'Dave Dispatch 2027-01', status: 'draft' }]);
  const result = await runDispatch({ env, issues, posts, now: at('2026-12-31T21:00:00Z') });
  assert.equal(result.action, 'scheduled');
  assert.equal(calls[1].body.segment_id, 'seg_1');
  assert.equal(calls[1].body.name, 'Dave Dispatch 2027-01');
  assert.match(calls[2].url, /\/broadcasts\/b_1\/send$/);
  assert.equal(calls[2].body.scheduled_at, '2027-01-01T09:00:00.000Z');
});

test('an issue already scheduled or sent is never sent again', async () => {
  for (const status of ['scheduled', 'queued', 'sent']) {
    const calls = fakeResend([{ name: 'Dave Dispatch 2027-01', status }]);
    const result = await runDispatch({ env, issues, posts, now: at('2027-01-01T12:00:00Z') });
    assert.equal(result.action, 'already in Resend');
    assert.equal(calls.length, 1, 'only the lookup');
  }
});

test('a dry run sends nothing', async () => {
  const calls = fakeResend([]);
  const result = await runDispatch({ env, issues, posts, now: at('2027-01-01T12:00:00Z'), dryRun: true });
  assert.equal(result.action, 'would send');
  assert.equal(calls.length, 1);
});
