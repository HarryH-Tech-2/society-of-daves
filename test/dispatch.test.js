import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dispatchEmail, checkIssue, FIRST_NAME, UNSUBSCRIBE } from '../lib/dispatch-email.js';
import january from '../content/dispatch/2027-01.mjs';

test('January 2027 issue renders with the Resend placeholders and an unsubscribe link', () => {
  const email = dispatchEmail(january, { blogPosts: [{ title: 'Famous Daves', url: 'https://societyofdaves.com/blog/famous-daves/' }] });
  assert.match(email.subject, /Issue 1/);
  for (const part of [email.html, email.text]) {
    assert.ok(part.includes(FIRST_NAME), 'greets by first name');
    assert.ok(part.includes(UNSUBSCRIBE), 'has an unsubscribe link');
    assert.ok(part.includes('NEW YEAR, SAME DAVE') || part.includes('New year, same Dave'));
  }
  assert.match(email.html, /utm_campaign=dispatch-2027-01&amp;utm_content=board|utm_campaign=dispatch-2027-01&utm_content=board/);
  assert.match(email.text, /Famous Daves: https:\/\/societyofdaves\.com\/blog\/famous-daves\/\?utm_source=dispatch/);
  assert.doesNotMatch(email.text, /<[a-z]/i, 'text version has no HTML tags');
});

test('a headline with HTML in it is escaped', () => {
  const issue = { ...january, lead: { ...january.lead, headline: '<script>x</script>' } };
  assert.ok(!dispatchEmail(issue).html.includes('<script>x'));
});

test('an issue missing a section is refused', () => {
  assert.throws(() => checkIssue({ ...january, stat: undefined }), /stat/);
  assert.throws(() => checkIssue({ ...january, daveOfTheMonth: { name: 'Dave' } }), /daveOfTheMonth/);
});
