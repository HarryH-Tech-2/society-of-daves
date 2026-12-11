// The Dave Dispatch, Issue 11: November 2027.
// Preview:      npm run dispatch -- 2027-11
// Resend draft: npm run dispatch -- 2027-11 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 11,
  slug: '2027-11',
  month: 'November 2027',
  subject: 'DR LIVINGSTONE, I PRESUME (The Dave Dispatch, Issue 11)',
  preheader: 'The most famous greeting ever made to a Dave. Plus: the easiest Christmas present on the list.',

  lead: {
    kicker: 'Explorers',
    headline: 'Daves of the world',
    burst: '13.4 million!',
    paragraphs: [
      "Wherever you go, there is a Dave. Davide in Italy. Dawid in Poland. Dávid in Hungary. Dafydd in Wales. Kawika in Hawaii. The name has been carried round the world for three thousand years, and it fits in every language.",
      'That means a Dave abroad is never truly alone. Somewhere in every city there is another one, probably ordering a coffee and spelling his name out.',
      'This month we celebrate the most famous Dave ever found in a faraway place.',
    ],
  },

  stat: {
    number: '12',
    caption: 'Years it would take, at today\'s rate, for America to produce as many baby Davids as it did in <b>1955 alone</b>.',
    source: 'Source: US Social Security baby-name data (about 86,000 in 1955, about 7,300 in 2024). <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">The full numbers</a>',
  },

  daveOfTheMonth: {
    name: 'David Livingstone',
    paragraphs: [
      'Born in Blantyre, Scotland, in 1813, he became a missionary and explorer in Africa. For years nobody in Britain knew where he was.',
      'In November 1871 the journalist Henry Morton Stanley found him at Ujiji, on Lake Tanganyika, and greeted him, or so Stanley said, with <i>"Dr Livingstone, I presume?"</i> The committee uses the same line whenever it meets a new Dave.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Christmas Day is a Saturday</b> this year. A gift membership for a Dave can be booked now for Christmas morning, and you never have to wrap it. <a href="https://societyofdaves.com/gift">Give a Dave a membership</a>.',
    '<b>Stuck for what to get a Dave?</b> Here are <a href="https://societyofdaves.com/blog/gifts-for-daves/">35 gift ideas</a>, sorted by the kind of Dave.',
    '<b>David in 40 languages:</b> <a href="https://societyofdaves.com/blog/david-in-other-languages/">see how the world says it</a>. Kawika remains the committee\'s favourite.',
  ],

  board: {
    headline: 'Met a Dave abroad?',
    body: 'A Davide in Rome, a Dawid in Kraków, a Dave in a bar in Benidorm? Tell the board. The committee is building a map.',
    button: 'Add to the map',
  },

  blog: ['david-in-other-languages', 'gifts-for-daves'],
};
