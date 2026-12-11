// The Dave Dispatch, Issue 12: December 2027.
// Preview:      npm run dispatch -- 2027-12
// Resend draft: npm run dispatch -- 2027-12 --draft   (never sends; you press Send in Resend)
// Goes out on 1 December, before the gift memberships given last Christmas end (on or around 28 December).
//
// Text may use simple inline HTML: <b>, <i>, <a href="...">.

export default {
  number: 12,
  slug: '2027-12',
  month: 'December 2027',
  subject: "ONCE IN ROYAL DAVID'S CITY (The Dave Dispatch, Issue 12)",
  preheader: 'A whole year of Daves. Plus: the Christmas carol that starts with one.',

  lead: {
    kicker: 'Christmas special',
    headline: 'A year of Dave',
    burst: 'Issue No. 12!',
    paragraphs: [
      'Twelve issues. One saint, one starman, one time traveller, one free kick, one vanishing statue and one very polite computer. The committee would like to thank every Dave who read them, and every non-Dave who agreed to be called Dave.',
      "Christmas is a good time for Daves. The best-known carol about Bethlehem calls it <b>Royal David's city</b>, after the shepherd boy who became king. Every Christmas Eve, a choir sings about a Dave to millions of people. The committee asks for nothing more.",
      'If someone gave you this membership as a gift last Christmas, thank them from all of us. And if you\'d like to stay, you can carry on for $1 a month (£1 in the UK). We\'d love to keep you.',
    ],
  },

  stat: {
    number: '1848',
    caption: 'The year "Once in Royal David\'s City" was written by Cecil Frances Alexander. It has opened the King\'s College, Cambridge Christmas Eve service <b>every year since 1919</b>.',
    source: 'Source: King\'s College, Cambridge.',
  },

  daveOfTheMonth: {
    name: 'King David',
    paragraphs: [
      'The original Dave. A shepherd boy from Bethlehem who beat Goliath with a sling and a stone, became king of Israel, and wrote, by tradition, many of the Psalms.',
      'Every David, Dave, Dafydd, Davide and Dawid since is named after him. Three thousand years later, the name is still going strong. Not bad for a shepherd.',
    ],
  },

  // Add a Dave in the news here if there is one this month.
  brief: [
    '<b>Christmas Day is a Saturday.</b> Last-minute present for a Dave? A gift membership can be ordered right up to Christmas morning. <a href="https://societyofdaves.com/gift">Give a Dave a membership</a>.',
    '<b>Need more ideas?</b> <a href="https://societyofdaves.com/blog/gifts-for-daves/">35 gifts for Dave</a>, from under $10 to the ridiculous.',
    '<b>The committee\'s Christmas party</b> will be held as usual. Everyone is wearing a name badge. They all say the same thing.',
  ],

  board: {
    headline: 'Merry Christmas, Daves',
    body: "Leave a Christmas message for your fellow Daves on the board. Tell us what you're doing, what you're eating and how many Daves will be at the table.",
    button: 'Leave a message',
  },

  blog: ['gifts-for-daves', 'famous-daves'],
};
