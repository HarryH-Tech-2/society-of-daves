// The Dave Dispatch, Issue 2: February 2027.
// Preview:      npm run dispatch -- 2027-02
// Resend draft: npm run dispatch -- 2027-02 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 2,
  slug: '2027-02',
  month: 'February 2027',
  subject: 'YOUR NAME MEANS "BELOVED" (The Dave Dispatch, Issue 2)',
  preheader: "Valentine's Day is a Dave's day, it turns out. Plus: the Dave who had to stop being Davy Jones.",

  lead: {
    kicker: 'Love special',
    headline: 'Officially beloved',
    burst: 'Be mine, Dave',
    paragraphs: [
      'Valentine\'s Day falls on Sunday 14 February this year, and the Society would like to point out that it has been a Dave\'s day all along. David comes from the Hebrew name Dawid, and it means <b>"beloved"</b>.',
      "Other names mean things like \"farmer\", \"from the meadow\" or \"bald\". Yours means somebody, somewhere, was very fond of you. It's written on every form you've ever filled in.",
      'So this month, if anyone asks why you deserve chocolates, you can simply show them your passport.',
    ],
  },

  stat: {
    number: '13.4 million',
    caption: 'People in the world called David. That makes it the <b>13th most common first name on Earth</b>, before you count the Dafydds, Davides and Dawids.',
    source: 'Source: Forebears. <a href="https://societyofdaves.com/blog/how-popular-is-the-name-david/" style="color:#555">More numbers</a>',
  },

  daveOfTheMonth: {
    name: 'David Bowie',
    paragraphs: [
      'Born David Robert Jones in Brixton in 1947. In the mid-1960s he changed his surname to avoid being mixed up with Davy Jones of the Monkees. So the most famous Dave of his generation got there by being one Dave too many.',
      'Our February pick is <i>"Heroes"</i> (1977): a love song about two people meeting by the Berlin Wall. The committee listened to it twice and had to have a sit down.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>St David\'s Day is Monday 1 March.</b> Get your daffodil in now. <a href="https://societyofdaves.com/blog/st-davids-day/">10 facts about Saint David</a> to bring up at dinner.',
    '<b>Writing a card for a Dave?</b> We have <a href="https://societyofdaves.com/blog/dave-jokes/">30 clean Dave jokes</a>, and at least four of them are good.',
    '<b>The committee received one Valentine</b> this year. It was from another committee member, and it was about the minutes.',
  ],

  board: {
    headline: 'Who is the best Dave you know?',
    body: "A dad, a neighbour, a man at work who fixes the printer. Tell the board about him. It's the closest thing the Society has to an awards ceremony.",
    button: 'Nominate a Dave',
  },

  blog: ['what-does-the-name-dave-mean', 'famous-daves'],
};
