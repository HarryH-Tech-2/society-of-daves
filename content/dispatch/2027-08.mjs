// The Dave Dispatch, Issue 8: August 2027.
// Preview:      npm run dispatch -- 2027-08
// Resend draft: npm run dispatch -- 2027-08 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 8,
  slug: '2027-08',
  month: 'August 2027',
  subject: 'DAVY, DAVIE, DAVEY (The Dave Dispatch, Issue 8)',
  preheader: "Before there was Dave, there was Davy. Plus: the frontiersman who started a hat craze.",

  lead: {
    kicker: 'Family history',
    headline: "Dave's great-grandad",
    burst: 'Est. 1786',
    paragraphs: [
      'Dave feels like a modern name, the name of a man with a lanyard. But it has older relatives. <b>Davy</b> and <b>Davie</b> were the go-to short forms of David for centuries before Dave came along.',
      'In Scotland you still meet Davies. In Wales, Dai. In Australia, Davo. Same family, different accents, all of them welcome at the Society.',
      "If your grandad was a Davy and you're a Dave, congratulations: you're a Dave dynasty.",
    ],
  },

  stat: {
    number: '1960',
    caption: 'The year David became the <b>number one</b> boys\' name in the US. Every Dave born that year was, technically, the most popular boy in the country.',
    source: 'Source: US Social Security baby-name data. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">The full numbers</a>',
  },

  daveOfTheMonth: {
    name: 'Davy Crockett',
    paragraphs: [
      'Born David Crockett in Tennessee on 17 August 1786. Frontiersman, congressman and, eventually, a legend. He died at the Alamo in 1836.',
      'In 1955 a Disney series and the song "The Ballad of Davy Crockett" sent American children out in coonskin caps. Also in 1955: more baby Davids than any year in history. The committee is not saying these are connected. The committee is just leaving them next to each other.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Every nickname for David,</b> from Dai to Taavi to Davo. <a href="https://societyofdaves.com/blog/nicknames-for-david/">The full list</a>. Do you go by one we missed?',
    '<b>Back to school soon.</b> Somewhere a teacher is about to discover she has two Davids in one class. Pray for her.',
    '<b>The committee has bought a coonskin cap</b> for ceremonial use. Nobody wants to wear it.',
  ],

  board: {
    headline: 'What did your family call you?',
    body: 'Davy, Davie, Dai, Day-Day, Big Dave, Little Dave? Tell the board the nickname your family used, and whether you have forgiven them.',
    button: 'Share yours',
  },

  blog: ['nicknames-for-david', 'what-does-the-name-dave-mean'],
};
