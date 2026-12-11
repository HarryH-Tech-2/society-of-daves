// The Dave Dispatch, Issue 10: October 2027.
// Preview:      npm run dispatch -- 2027-10
// Resend draft: npm run dispatch -- 2027-10 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 10,
  slug: '2027-10',
  month: 'October 2027',
  subject: "I'M SORRY, DAVE (The Dave Dispatch, Issue 10)",
  preheader: 'The Halloween issue: the most frightening thing ever said to a Dave.',

  lead: {
    kicker: 'Halloween special',
    headline: "I'm afraid I can't do that",
    burst: 'Spooky!',
    paragraphs: [
      'Halloween falls on Sunday 31 October, and the Society has chosen the scariest moment in Dave history. It is not a ghost. It is a computer, politely refusing to open a door.',
      '<i>"Open the pod bay doors, HAL."</i> <i>"I\'m sorry, Dave. I\'m afraid I can\'t do that."</i>',
      'Every Dave has heard that line, usually from a friend who thinks they invented it. Next time it happens, smile, nod, and remember: <b>Dave won in the end</b>.',
    ],
  },

  stat: {
    number: '9000',
    caption: 'HAL\'s model number in <i>2001: A Space Odyssey</i> (1968). Number of times a Dave has been told "I\'m sorry, Dave" since: <b>also about 9,000</b>, by our estimate.',
    source: 'Source: the film, and the committee\'s own experience.',
  },

  daveOfTheMonth: {
    name: 'Dave Bowman',
    paragraphs: [
      'Our first fictional Dave of the Month. Dr Dave Bowman, played by Keir Dullea, is the astronaut at the heart of Stanley Kubrick\'s <i>2001: A Space Odyssey</i>.',
      'When the ship\'s computer turned on the crew, Dave stayed calm, found another way in, and switched HAL off. A cool head in a crisis. That is the Dave way.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Halloween costume idea:</b> a "HELLO my name is Dave" badge. Terrifying to anyone called Steve.',
    '<b>Fictional Daves</b> are welcome in the Society, provided they pay their dollar. So far, none have.',
    '<b>Christmas is coming.</b> Gift memberships for a Dave start at $6 (£6 in the UK), and you can book them now for Christmas Day. <a href="https://societyofdaves.com/gift">Give a Dave a membership</a>.',
  ],

  board: {
    headline: 'Your worst "I\'m sorry, Dave"',
    body: "Who said it, where, and how many times this year? Post it on the board. It helps to talk about it.",
    button: 'Share your story',
  },

  blog: ['dave-jokes', 'famous-daves'],
};
