// The Dave Dispatch, Issue 7: July 2027.
// Preview:      npm run dispatch -- 2027-07
// Resend draft: npm run dispatch -- 2027-07 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 7,
  slug: '2027-07',
  month: 'July 2027',
  subject: 'A BIGGER SPLASH (The Dave Dispatch, Issue 7)',
  preheader: 'The summer issue: a Dave who painted swimming pools, and where the Davids have gone.',

  lead: {
    kicker: 'Summer special',
    headline: 'Where have all the baby Davids gone?',
    burst: 'Still top 40!',
    paragraphs: [
      'In 1960, David was the most popular boys\' name in America. In 2024 it came 31st, with about 7,300 baby Davids. Somewhere, a committee member is quietly upset.',
      'But here\'s the thing. Parents now pick from a far longer list of names than they did in the 1950s, so even the top names get a smaller share. Thirty-first out of tens of thousands of names is still <b>excellent</b>.',
      "And 7,300 new Davids a year means 7,300 future Daves. The Society is patient. We'll be here when they're old enough to want a newsletter.",
    ],
  },

  stat: {
    number: '31st',
    caption: 'Where David ranked among US boys\' names in 2024, with about <b>7,300 births</b>. That\'s roughly 20 new Davids every day.',
    source: 'Source: US Social Security baby-name data. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">The full numbers</a>',
  },

  daveOfTheMonth: {
    name: 'David Hockney',
    paragraphs: [
      'Born in Bradford on 9 July 1937. He moved to Los Angeles in the 1960s and painted swimming pools, sunshine and very blue skies, which for a man from Bradford must have been quite a change.',
      'His painting <i>Portrait of an Artist (Pool with Two Figures)</i> sold for $90.3 million in 2018, a record at the time for a living artist. The perfect Dave for July. Happy birthday, David.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Going on holiday?</b> Learn how to say your name abroad: Davide in Italy, Dawid in Poland, Dávid in Hungary. <a href="https://societyofdaves.com/blog/david-in-other-languages/">David in 40 languages</a>.',
    '<b>Out-of-office tip:</b> "Dave is away. Please contact another Dave." There is always another Dave.',
    '<b>The committee\'s summer outing</b> has been postponed after a disagreement about whether a pedalo counts as a boat.',
  ],

  board: {
    headline: 'Postcards from Dave',
    body: "Where are you this summer? Post a photo or just a line from wherever you are. Extra credit for finding a Dave's Café, Dave's Garage or Dave's anything.",
    button: 'Send a postcard',
  },

  blog: ['david-in-other-languages', 'how-popular-is-the-name-david'],
};
