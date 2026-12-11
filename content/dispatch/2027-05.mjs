// The Dave Dispatch, Issue 5: May 2027.
// Preview:      npm run dispatch -- 2027-05
// Resend draft: npm run dispatch -- 2027-05 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 5,
  slug: '2027-05',
  month: 'May 2027',
  subject: 'THE YEAR OF THE DAVE (The Dave Dispatch, Issue 5)',
  preheader: 'In 1955 America produced more baby Davids than in any year before or since. We went looking for why.',

  lead: {
    kicker: 'History',
    headline: '1955: Peak Dave',
    burst: '86,000 babies!',
    paragraphs: [
      'If you want to know where all the Daves came from, look at 1955. More baby boys were named David in the US that year than in any other year on record.',
      'It was the baby boom, families were big, and parents picked from a much shorter list of names than they do now. David was near the top of almost every list. By 1960 it was <b>number one</b>.',
      "That's why so many Daves went to school with another Dave. Some went to school with four. A few classrooms in the 1960s were, by modern standards, a Society meeting with a register.",
    ],
  },

  stat: {
    number: '86,000',
    caption: 'Baby Davids born in the US in 1955, the busiest year in the name\'s history. That\'s about <b>235 a day</b>.',
    source: 'Source: US Social Security baby-name data. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">The full numbers</a>',
  },

  daveOfTheMonth: {
    name: 'David Beckham',
    paragraphs: [
      'Born 2 May 1975 in Leytonstone, east London. He played 115 times for England and captained the side.',
      'His finest Dave moment: October 2001, the last minute against Greece at Old Trafford, England losing 2–1. Free kick. Into the top corner. England went to the World Cup. Happy birthday, David.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Born in 1955?</b> You\'re one of the vintage Daves. The committee recommends telling people this at parties.',
    '<b>David ranked 31st</b> in the US in 2024. Still more Davids every year than most names manage in a decade. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/">How the name rose and fell</a>.',
    '<b>Football Daves:</b> the committee has started a list. It is already too long to read out at meetings.',
  ],

  board: {
    headline: 'How many Daves were in your class?',
    body: "One? Three? A Dave A and a Dave B? Tell the board, and tell us what year. We're trying to prove the 1955 theory with science.",
    button: 'Add your class',
  },

  blog: ['how-popular-is-the-name-david', 'famous-daves'],
};
