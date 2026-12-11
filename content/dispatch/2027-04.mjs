// The Dave Dispatch, Issue 4: April 2027.
// Preview:      npm run dispatch -- 2027-04
// Resend draft: npm run dispatch -- 2027-04 --draft   (never sends; you press Send in Resend)
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 4,
  slug: '2027-04',
  month: 'April 2027',
  subject: 'THE RAREST DAVES OF ALL (The Dave Dispatch, Issue 4)',
  preheader: 'Most Daves are secretly Davids. A few hundred thousand are Dave all the way down.',

  lead: {
    kicker: 'Investigation',
    headline: 'Dave on the birth certificate',
    burst: 'Rare breed',
    paragraphs: [
      'Here is a secret most Daves keep: on paper, nearly all of us are Davids. "Dave" lives on name badges, in pubs and in work emails. "David" lives on the passport, and only comes out for the bank and the doctor.',
      'But a small, proud group were christened <b>Dave</b>. No David, no long version, nothing to fall back on. When their mum shouted down the street, she shouted the same name everyone else did.',
      'If that\'s you, the Society salutes you. If you\'re a David on paper, the Society also salutes you, slightly less formally.',
    ],
  },

  stat: {
    number: '308,000',
    caption: 'People in the world whose actual given name is <b>Dave</b>, not David. Most of them live in the US and Canada.',
    source: 'Source: Forebears. <a href="https://societyofdaves.com/blog/what-does-the-name-dave-mean/" style="color:#555">Dave vs David</a>',
  },

  daveOfTheMonth: {
    name: 'David Tennant',
    paragraphs: [
      'Born David John McDonald in Bathgate, Scotland, on 18 April 1971. When he needed a stage name, he borrowed one from Neil Tennant of the Pet Shop Boys. He kept the David, obviously.',
      'He played the Doctor in <i>Doctor Who</i> from 2005 to 2010, then came back in 2023 for the 60th anniversary. A Dave who travels through time is still a Dave, the committee has ruled. Happy birthday, David.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>1 April is a Thursday.</b> The Society will not be doing an April Fool. The committee tried one in 2026 and nobody could tell.',
    '<b>Dave vs David:</b> which one are you? We wrote down <a href="https://societyofdaves.com/blog/what-does-the-name-dave-mean/">everything the name means</a>, and both answers are correct.',
    '<b>A birthday Dave in your life?</b> Here are <a href="https://societyofdaves.com/blog/happy-birthday-dave/">40 birthday messages</a> written specifically for him.',
  ],

  board: {
    headline: 'Dave or David?',
    body: 'What does it say on your passport, and what does everyone actually call you? Settle it on the board. The committee is keeping a tally.',
    button: 'Cast your vote',
  },

  blog: ['what-does-the-name-dave-mean', 'happy-birthday-dave'],
};
