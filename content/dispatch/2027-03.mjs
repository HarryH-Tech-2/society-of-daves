// The Dave Dispatch, Issue 3: March 2027.
// Preview:      npm run dispatch -- 2027-03
// Resend draft: npm run dispatch -- 2027-03 --draft   (never sends; you press Send in Resend)
// Sent on 25 February (sendOn below), so it lands before St David's Day on Monday 1 March.
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 3,
  slug: '2027-03',
  month: 'March 2027',
  sendOn: '2027-02-25',
  subject: "HAPPY ST DAVID'S DAY (The Dave Dispatch, Issue 3)",
  preheader: 'Monday 1 March is the one day a year a whole country celebrates a Dave. Daffodils at the ready.',

  lead: {
    kicker: 'Bank holiday (in our hearts)',
    headline: "It's our day",
    burst: 'Dydd Gŵyl Dewi hapus!',
    paragraphs: [
      "Monday 1 March is St David's Day, the feast of the patron saint of Wales. That's a whole nation celebrating a Dave, with parades, concerts and children dressed in traditional Welsh costume. The Society would like every month to be like this.",
      'The symbols are the <b>daffodil</b> and the <b>leek</b>. We recommend the daffodil for the office. The leek is for advanced Daves only.',
      'Not in Wales? Neither are most of us. Wear a daffodil anyway, and when someone asks, tell them it\'s a Dave thing.',
    ],
  },

  stat: {
    number: '589',
    caption: 'The year Saint David is traditionally said to have died, on 1 March. That\'s why the day never moves. Daves have been celebrating for <b>over 1,400 years</b>.',
    source: 'Source: Welsh tradition. <a href="https://societyofdaves.com/blog/st-davids-day/" style="color:#555">The full story</a>',
  },

  daveOfTheMonth: {
    name: 'Saint David',
    paragraphs: [
      'Dewi Sant was a 6th-century Welsh bishop. He founded a monastery where St Davids Cathedral now stands, in Pembrokeshire, and his monks are said to have drunk only water. The committee has noted this and moved on.',
      'His most famous advice comes from his last sermon: <i>"Do the little things"</i> (in Welsh, <i>Gwnewch y pethau bychain</i>). Fifteen centuries later, it\'s still the best thing any Dave has ever said.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    "<b>St Davids, often called Britain's smallest city,</b> has city status thanks to its cathedral. Population: small. Daveness: maximum.",
    '<b>Daffodils or leeks?</b> The committee voted. Daffodils won. One member abstained because he was eating the leek.',
    '<b>Know a Welsh Dave?</b> Dafydd, Dai and Dewi all count. <a href="https://societyofdaves.com/blog/nicknames-for-david/">The full family of nicknames</a>.',
  ],

  board: {
    headline: 'Show us your daffodil',
    body: "How are you marking St David's Day? A daffodil on the desk, Welsh cakes, a leek in the buttonhole? Post it on the board. Bonus points for anything you did at work without explaining it.",
    button: 'Post yours',
  },

  blog: ['st-davids-day', 'nicknames-for-david'],
};
