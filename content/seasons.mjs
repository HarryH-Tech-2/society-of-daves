// The gift wording for each selling season (see lib/season.js for the dates).
//
// `html` fills the <!-- build:season-NAME --> regions in the hand-written
// pages (index.html, gift.html, gift-sent.html). The rest is used by
// content/posts.mjs (the gift guide) and scripts/site.mjs (the gift box at the
// end of posts). Every season must have every key: the build stops if one is
// missing.

import { currentSeason } from '../lib/season.js';

const badge = ({ festive, writeIn }) => {
  const marker = writeIn ? 'marker write-in' : 'marker';
  return festive
    ? `<div class="badge badge-festive" role="img" aria-label="A red name badge reading: Ho ho ho, my name is Dave">
          <span class="badge-hello" aria-hidden="true">HO HO HO</span>
          <span class="badge-sub" aria-hidden="true">my name is</span>
          <div class="badge-name" aria-hidden="true"><span class="${marker}">Dave</span></div>
          <div class="badge-foot"></div>
        </div>`
    : `<div class="badge" role="img" aria-label="A red name badge reading: Hello, my name is Dave">
          <span class="badge-hello" aria-hidden="true">HELLO</span>
          <span class="badge-sub" aria-hidden="true">my name is</span>
          <div class="badge-name" aria-hidden="true"><span class="${marker}">Dave</span></div>
          <div class="badge-foot"></div>
        </div>`;
};

const faq = (q, a) => `<details>
            <summary>${q}</summary>
            <div class="faq-body"><p>${a}</p></div>
          </details>`;

const GUIDE_LINK = 'For more ideas, see our <a href="/blog/gifts-for-daves/">35 gift ideas for Dave</a>.';

// Christmas: exactly the wording the site had in December 2026.
const christmas = {
  html: {
    'gift-head': `<title>Gift a Society of Daves membership this Christmas | The Society of Daves</title>
  <meta name="description" content="The Christmas gift for the Dave who has everything: 6 or 12 months of The Dave Dispatch, delivered by email on Christmas Day. One payment from $6, nothing renews.">`,
    'gift-og': '<meta property="og:description" content="A Society of Daves gift membership, delivered on Christmas Day. From $6, one payment, nothing renews.">',
    'gift-hero': `<p class="lede">A Society of Daves gift membership: The Dave Dispatch, our monthly newsletter about their name, for 6 or 12 months. We email it to them on Christmas morning. You pay once, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>It's not too late.</strong> It arrives by email, so you can order right up to Christmas Day.</p>`,
    'gift-badge': badge({ festive: true, writeIn: true }),
    'gift-placeholder': `<textarea id="message" name="message" maxlength="300" rows="4" placeholder="Merry Christmas, Dave. You're one of a kind. Well, one of several million."></textarea>`,
    'gift-deliver': `<label class="choice"><input type="radio" name="deliver" value="christmas" checked> <span id="christmas-label">On Christmas Day (25 December)</span></label>
              <label class="choice"><input type="radio" name="deliver" value="now"> Straight away</label>`,
    'gift-step': `<li><strong>They unwrap it.</strong> On Christmas morning, or the day you chose, your Dave gets their gift email and joins the Society.</li>`,
    'gift-faq-when': faq('When is the last day to order for Christmas?', "You can order right up to Christmas Day. Gifts booked for Christmas go out early on 25 December, UK time. If you order on Christmas Day itself, the gift is sent as soon as you've paid."),
    'gift-faq-other': faq("Can I give a gift that isn't for Christmas?", 'Yes. Choose "Straight away" or pick any date in the next year. It works for birthdays and for St David\'s Day on 1 March.'),
    'gift-faq-late': faq('Is this a good last-minute gift for a Dave?', `Yes. It's delivered by email, so you can order on Christmas Eve, or choose "Straight away" for a birthday you nearly forgot. ${GUIDE_LINK}`),
    'sent-badge': badge({ festive: true, writeIn: true }),
    'home-ticker-1': '<li>Christmas gift memberships now available. Recipients advised to act surprised</li>',
    'home-ticker-2': '<li>Christmas gift memberships now available. Recipients advised to act surprised</li>',
    'home-badge': badge({ festive: true, writeIn: false }),
    'home-gift': `<p>Our Christmas gift membership: 6 or 12 months of The Dave Dispatch, emailed to them on Christmas morning with your message. One payment from $6. Nothing renews, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>Left it late?</strong> It arrives by email, so you can order right up to Christmas Day.</p>`,
    'home-faq-gift': '<div class="faq-body"><p>Yes. A gift membership is 6 months for $6 or 12 months for $12, paid once. We email it to them on Christmas Day, straight away, or on a date you choose, along with your message. Nothing renews.</p></div>',
  },
  giftCtaLine: 'We can send it on Christmas morning with your message.',
  guideTitle: 'Gifts for Dave: 35 Christmas gift ideas for a Dave or David',
  guideDescription: 'Christmas gifts for anyone called Dave or David: funny, personalised and last-minute ideas by budget, from a $6 gift membership to a trip to Florence.',
  guideNudge: `<strong>Left it late? It's not too late.</strong> A <a href="/gift">Society of Daves gift membership</a> arrives by email, so you can order right up to Christmas Day: we send it on Christmas morning, or straight away if you'd rather. From $6, one payment, nothing renews.`,
  guideMembershipWhen: 'We email it to them on Christmas morning with your message',
  guidePlaylistWhen: 'can be sent "straight away" as well as on Christmas morning',
  guideDates: 'Good dates for a Dave gift: their birthday, Christmas (Friday 25 December 2026) and St David\'s Day (Monday 1 March 2027).',
  guideFaqWhen: 'We email it to them on Christmas Day, straight away, or on a date you choose, with your message.',
};

// The week before Christmas: lead with "last-minute", which is what people search for then.
const lastMinute = {
  ...christmas,
  html: {
    ...christmas.html,
    'gift-head': `<title>A last-minute Christmas gift for a Dave, sent by email | The Society of Daves</title>
  <meta name="description" content="A last-minute Christmas gift for anyone called Dave or David: a Society of Daves gift membership, emailed on Christmas morning. Order right up to Christmas Day. From $6, nothing renews.">`,
    'gift-og': '<meta property="og:description" content="A last-minute Christmas gift for a Dave: emailed on Christmas morning. From $6, one payment, nothing renews.">',
    'gift-hero': `<p class="lede">A Society of Daves gift membership: The Dave Dispatch, our monthly newsletter about their name, for 6 or 12 months. We email it to them on Christmas morning. You pay once, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>The last-minute gift that's never late.</strong> It arrives by email, so you can order right up to Christmas Day: book it for Christmas morning, or have it sent straight away.</p>`,
    'home-gift': `<p>Our Christmas gift membership: 6 or 12 months of The Dave Dispatch, emailed to them on Christmas morning with your message. One payment from $6. Nothing renews, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>Last-minute?</strong> It arrives by email, so you can order right up to Christmas Day.</p>`,
  },
  giftCtaLine: "It arrives by email, so there's still time: order right up to Christmas Day and we'll send it on Christmas morning.",
  guideTitle: 'Last-minute gifts for Dave: 35 Christmas ideas for a Dave or David',
  guideDescription: 'Last-minute Christmas gifts for anyone called Dave or David, including ones that arrive by email on Christmas morning, plus funny and personalised ideas by budget.',
};

// After Christmas: birthdays and any day of the year.
const anyDay = {
  html: {
    'gift-head': `<title>A gift membership for anyone called Dave | The Society of Daves</title>
  <meta name="description" content="A birthday gift for the Dave who has everything: 6 or 12 months of The Dave Dispatch, emailed on the day you choose with your message. One payment from $6, nothing renews.">`,
    'gift-og': '<meta property="og:description" content="A Society of Daves gift membership, emailed on the day you choose. From $6, one payment, nothing renews.">',
    'gift-hero': `<p class="lede">A Society of Daves gift membership: The Dave Dispatch, our monthly newsletter about their name, for 6 or 12 months. We email it to them straight away, or on the day you choose, such as their birthday. You pay once, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>Forgot a birthday?</strong> It arrives by email, so it can go out the moment you've paid.</p>`,
    'gift-badge': badge({ festive: false, writeIn: true }),
    'gift-placeholder': `<textarea id="message" name="message" maxlength="300" rows="4" placeholder="Happy birthday, Dave. You're one of a kind. Well, one of several million."></textarea>`,
    // The Christmas option stays in the page (hidden) for the script that labels it.
    'gift-deliver': `<label class="choice" hidden><input type="radio" name="deliver" value="christmas"> <span id="christmas-label">On Christmas Day (25 December)</span></label>
              <label class="choice"><input type="radio" name="deliver" value="now" checked> Straight away</label>`,
    'gift-step': `<li><strong>They unwrap it.</strong> On the day you chose, your Dave gets their gift email and joins the Society.</li>`,
    'gift-faq-when': faq('When will they get it?', 'Early in the morning, UK time, on the day you choose. If you choose "Straight away", we send it as soon as you\'ve paid.'),
    'gift-faq-other': faq("Can I send it for a birthday or St David's Day?", "Yes. Pick any date in the next year, such as their birthday or St David's Day on 1 March, and it arrives that morning."),
    'gift-faq-late': faq('Is this a good last-minute gift for a Dave?', `Yes. It's delivered by email, so choose "Straight away" for a birthday you nearly forgot. ${GUIDE_LINK}`),
    'sent-badge': badge({ festive: false, writeIn: true }),
    'home-ticker-1': '<li>Gift memberships now available. Recipients advised to act surprised</li>',
    'home-ticker-2': '<li>Gift memberships now available. Recipients advised to act surprised</li>',
    'home-badge': badge({ festive: false, writeIn: false }),
    'home-gift': `<p>Our gift membership: 6 or 12 months of The Dave Dispatch, emailed to them on the day you choose, such as their birthday, with your message. One payment from $6. Nothing renews, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>Forgot a birthday?</strong> It arrives by email, so it can go out straight away.</p>`,
    'home-faq-gift': '<div class="faq-body"><p>Yes. A gift membership is 6 months for $6 or 12 months for $12, paid once. We email it to them straight away or on a date you choose, such as their birthday, along with your message. Nothing renews.</p></div>',
  },
  giftCtaLine: 'We send it on the day you choose, such as their birthday, with your message.',
  guideTitle: 'Gifts for Dave: 35 gift ideas for anyone called Dave or David',
  guideDescription: 'The best gifts for someone called Dave or David: personalised, funny and last-minute ideas, sorted by type of Dave and by budget, from a $6 gift membership to a trip to Florence.',
  guideNudge: '<strong>Forgot a birthday?</strong> A <a href="/gift">Society of Daves gift membership</a> arrives by email, so you can send it straight away or book it for the day. From $6, one payment, nothing renews.',
  guideMembershipWhen: 'We email it to them on the day you choose, with your message',
  guidePlaylistWhen: 'can be sent "straight away" or booked for the day itself',
  guideDates: 'Good dates for a Dave gift: their birthday, St David\'s Day (Monday 1 March 2027) and Christmas.',
  guideFaqWhen: 'We email it to them straight away or on a date you choose, with your message.',
};

// February: the run-up to St David's Day on Monday 1 March.
const stDavids = {
  ...anyDay,
  html: {
    ...anyDay.html,
    'gift-head': `<title>A St David's Day gift for a Dave | The Society of Daves</title>
  <meta name="description" content="A St David's Day gift for anyone called Dave or David: 6 or 12 months of The Dave Dispatch, emailed on 1 March with your message. One payment from $6, nothing renews.">`,
    'gift-og': '<meta property="og:description" content="A Society of Daves gift membership, emailed on St David\'s Day. From $6, one payment, nothing renews.">',
    'gift-hero': `<p class="lede">A Society of Daves gift membership: The Dave Dispatch, our monthly newsletter about their name, for 6 or 12 months. We can email it to them on St David's Day, 1 March, or on any day you choose. You pay once, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>St David's Day is Monday 1 March.</strong> Choose "On a date I choose", pick 1 March, and it arrives that morning.</p>`,
    'gift-placeholder': `<textarea id="message" name="message" maxlength="300" rows="4" placeholder="Happy St David's Day, Dave. You're one of a kind. Well, one of several million."></textarea>`,
    'home-ticker-1': "<li>St David's Day gift memberships now available. Daffodil not included</li>",
    'home-ticker-2': "<li>St David's Day gift memberships now available. Daffodil not included</li>",
    'home-gift': `<p>Our gift membership: 6 or 12 months of The Dave Dispatch, emailed to them on St David's Day, 1 March, or any day you choose, with your message. One payment from $6. Nothing renews, and there's nothing for them to cancel.</p>
          <p class="gift-deadline"><strong>St David's Day is Monday 1 March.</strong> Pick the date and it arrives that morning.</p>`,
  },
  giftCtaLine: "We can send it on St David's Day, 1 March, with your message.",
  guideTitle: "Gifts for Dave: 35 ideas for St David's Day, birthdays and more",
  guideDescription: "Gifts for anyone called Dave or David, for St David's Day (1 March) and birthdays: Welsh, funny and personalised ideas by budget, from a $6 gift membership to a weekend in St Davids.",
  guideNudge: "<strong>St David's Day is Monday 1 March.</strong> A <a href=\"/gift\">Society of Daves gift membership</a> can be booked to arrive by email that morning, with your message. From $6, one payment, nothing renews.",
  guideMembershipWhen: "We email it to them on St David's Day or any day you choose, with your message",
};

const evergreen = {
  ...anyDay,
  guideDates: 'Good dates for a Dave gift: their birthday, St David\'s Day (1 March every year) and Christmas.',
};

export const SEASON_COPY = {
  christmas,
  'last-minute': lastMinute,
  'new-year': anyDay,
  'st-davids': stDavids,
  evergreen,
};

export const SEASON = currentSeason();
export const S = SEASON_COPY[SEASON];
