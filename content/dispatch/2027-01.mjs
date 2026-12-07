// The Dave Dispatch, Issue 1: January 2027.
// Preview:      npm run dispatch -- 2027-01
// Resend draft: npm run dispatch -- 2027-01 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 1,
  slug: '2027-01',
  month: 'January 2027',
  subject: 'NEW YEAR, SAME DAVE (The Dave Dispatch, Issue 1)',
  preheader: "Our first ever issue. Plus: a Dave who sold a million records, and the members' board is open.",

  lead: {
    kicker: 'World exclusive',
    headline: 'New year, same Dave',
    burst: 'Issue No. 1!',
    paragraphs: [
      "Millions of people woke up on 1 January and promised to become someone new. Not you. You woke up a Dave, you'll go to bed a Dave, and the Society could not be prouder.",
      "Welcome to the very first Dave Dispatch, the monthly newsletter about the name Dave and the people lucky enough to have it. Every month: one big story, one number, one Dave worth celebrating, and whatever else the committee finds funny.",
      'The Society has made exactly one resolution for 2027: <b>more Daves</b>. You can help with that. See the yellow bit at the bottom.',
    ],
  },

  stat: {
    number: '770,000',
    caption: 'Davids born in the US in the 1950s, the name\'s best decade ever. That\'s <b>Peak Dave</b>.',
    source: 'Source: US Social Security baby-name data. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">The full numbers</a>',
  },

  daveOfTheMonth: {
    name: 'Dave Brubeck',
    paragraphs: [
      'In 1959 the Dave Brubeck Quartet recorded <i>Time Out</i>, with "Take Five" on it. It became one of the best-selling jazz albums ever made.',
      'Yes, "Take Five" was written by his saxophonist, Paul Desmond. The committee has reviewed this and ruled that it still counts.',
    ],
  },

  brief: [
    '<b>St David\'s Day is Monday 1 March.</b> That\'s the patron saint of Wales, and the closest thing we have to a bank holiday. <a href="https://societyofdaves.com/blog/st-davids-day/">Start planning</a>.',
    '<b>Dave, Davy, Dai, Taavi, Davo.</b> We counted the nicknames for David, and there are more than you think. <a href="https://societyofdaves.com/blog/nicknames-for-david/">See the full list</a>.',
    '<b>A motion to admit Steves</b> was raised at the last committee meeting. It was discussed briefly, then laughed at.',
  ],

  board: {
    headline: "The members' board is open",
    body: 'A place for Daves to talk to other Daves, and only Daves. Introduce yourself, tell us which Dave you are, and settle the Dave vs David question once and for all. Sign in with the email address this newsletter came to.',
    button: 'Say hello',
  },

  // Blog posts to link at the bottom, by slug (from content/posts.mjs).
  blog: ['famous-daves', 'david-in-other-languages'],
};
