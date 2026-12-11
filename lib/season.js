// Which selling season it is. The site's gift wording (titles, the gift page,
// the gift guide, the gift box at the end of posts) follows the season.
// The build picks the season for the day it runs, and
// .github/workflows/season.yml rebuilds the site on each start date below.
// Set SEASON=<name> to build a particular season (for example, to preview it).

export const SEASON_STARTS = [
  ['christmas', '2026-11-01'],
  ['last-minute', '2026-12-18'], // the week before Christmas: "it arrives by email"
  ['new-year', '2026-12-26'], //    after Christmas: birthdays, any day
  ['st-davids', '2027-02-01'], //   the run-up to St David's Day on 1 March
  ['evergreen', '2027-03-02'], //   the rest of the year
];

export const SEASONS = SEASON_STARTS.map(([name]) => name);

export function seasonOn(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  let season = 'evergreen';
  for (const [name, start] of SEASON_STARTS) if (today >= start) season = name;
  return season;
}

export function currentSeason(env = process.env, now = new Date()) {
  if (env.SEASON) {
    if (!SEASONS.includes(env.SEASON)) throw new Error(`Unknown SEASON "${env.SEASON}". Use one of: ${SEASONS.join(', ')}`);
    return env.SEASON;
  }
  return seasonOn(now);
}
