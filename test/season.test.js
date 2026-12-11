import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { seasonOn, currentSeason, SEASONS } from '../lib/season.js';
import { SEASON_COPY } from '../content/seasons.mjs';

const on = (day) => seasonOn(new Date(`${day}T12:00:00Z`));

test('each season starts on its date', () => {
  assert.equal(on('2026-10-31'), 'evergreen');
  assert.equal(on('2026-12-11'), 'christmas');
  assert.equal(on('2026-12-17'), 'christmas');
  assert.equal(on('2026-12-18'), 'last-minute');
  assert.equal(on('2026-12-25'), 'last-minute');
  assert.equal(on('2026-12-26'), 'new-year');
  assert.equal(on('2027-01-31'), 'new-year');
  assert.equal(on('2027-02-01'), 'st-davids');
  assert.equal(on('2027-03-01'), 'st-davids');
  assert.equal(on('2027-03-02'), 'evergreen');
});

test('SEASON overrides the date, and a typo is refused', () => {
  assert.equal(currentSeason({ SEASON: 'st-davids' }), 'st-davids');
  assert.throws(() => currentSeason({ SEASON: 'xmas' }), /Unknown SEASON/);
});

test('every season has wording for every seasonal region and for the gift guide', () => {
  const names = ['index.html', 'gift.html', 'gift-sent.html'].flatMap((file) =>
    [...readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8').matchAll(/<!-- build:season-([\w-]+) -->/g)].map((m) => m[1]));
  assert.ok(names.length >= 15);
  for (const season of SEASONS) {
    const copy = SEASON_COPY[season];
    for (const name of names) assert.equal(typeof copy.html[name], 'string', `${season} is missing ${name}`);
    for (const key of ['giftCtaLine', 'guideTitle', 'guideDescription', 'guideNudge', 'guideMembershipWhen', 'guidePlaylistWhen', 'guideDates', 'guideFaqWhen']) {
      assert.equal(typeof copy[key], 'string', `${season} is missing ${key}`);
    }
  }
});

test('after Christmas, nothing offers Christmas delivery', () => {
  for (const season of ['new-year', 'st-davids', 'evergreen']) {
    const { html, ...rest } = SEASON_COPY[season];
    const text = [...Object.values(html), ...Object.values(rest)].join(' ').replace(/<label class="choice" hidden>.*?<\/label>/s, '');
    assert.doesNotMatch(text, /christmas (day|morning|eve)|HO HO HO/i, season);
    assert.match(html['gift-deliver'], /value="now" checked/, `${season} defaults to straight away`);
  }
});
