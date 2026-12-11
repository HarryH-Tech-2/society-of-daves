import { CONSENT_COUNTRIES } from '../lib/consent.js';
import { S } from '../content/seasons.mjs';

// Shared page pieces for generated pages (blog, posts). The homepage and
// legal pages are hand-written HTML in public/ and use the same markup.

export const SITE = {
  name: 'The Society of Daves',
  url: 'https://societyofdaves.com',
  email: 'hello@societyofdaves.com',
  description: 'The members\' club for people called Dave. Learn where your name comes from, meet the notable Daves, and join for $1 a month.',
};

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

export const stripTags = (html) => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Permanent+Marker&display=swap';

export function head({ title, description, path, ogType = 'website', image = '/og.png', jsonLd = [] }) {
  const url = `${SITE.url}${path}`;
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE.url}${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#D9232D">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="alternate" type="application/rss+xml" title="The Society of Daves blog" href="/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${FONTS}">
  <link rel="stylesheet" href="/styles.css">
${jsonLd.map((d) => `  <script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n')}
${GOOGLE_TAG}`;
}

// Google Analytics 4 (property "Society of Daves"). npm run build copies this
// snippet into the hand-written pages in public/ too, so change it only here.
// Consent Mode: where the law requires asking (lib/consent.js), cookies stay
// off until the visitor says yes in the banner (public/consent.js); everywhere
// else they're on by default. A saved answer from the banner wins either way.
export const GA_ID = 'G-0WLED48Q40';
const CONSENT_KEYS = ['analytics_storage', 'ad_storage', 'ad_user_data', 'ad_personalization'];
const consentState = (v, extra = '') => `{ ${CONSENT_KEYS.map((k) => `${k}: '${v}'`).join(', ')}${extra} }`;
export const GOOGLE_TAG = `  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', ${consentState('denied', `, region: ${JSON.stringify(CONSENT_COUNTRIES).replace(/"/g, "'")}`)});
    gtag('consent', 'default', ${consentState('granted')});
    try { var c = localStorage.getItem('dave-cookies'); if (c) gtag('consent', 'update', c === 'granted' ? ${consentState('granted')} : ${consentState('denied')}); } catch (e) {}
    if (/(?:^|;\\s*)dave-ga=off(?:;|$)/.test(document.cookie)) window['ga-disable-${GA_ID}'] = true;
    gtag('set', 'url_passthrough', true);
    gtag('set', 'ads_data_redaction', true);
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  </script>`;

export const header = () => `<a class="skip" href="#main">Skip to content</a>
  <header class="wrap masthead">
    <a class="wordmark" href="/">The Society of <span>Daves</span></a>
    <nav aria-label="Main">
      <a class="optional" href="/blog/">Blog</a>
      <a class="optional" href="/gift">Give a gift</a>
      <a class="optional" href="/board">Members' board</a>
      <a class="nav-join" href="/#join"><span class="nav-join-hello" aria-hidden="true">Hello, Dave</span>Join for <span class="nav-price">$1</span></a>
    </nav>
  </header>`;

// The site footer. The hand-written pages in public/ get the same markup
// copied in by build.mjs, so edit it here only.
export const footerHtml = `<footer class="footer">
    <div class="dave-wall" aria-hidden="true"></div>
    <div class="footer-glow" aria-hidden="true"></div>
    <div class="wrap footer-main">
      <div class="member-card" role="img" aria-label="A Society of Daves membership card. Name: Dave. Member number 3,700,001. Valid for life. Signed, Dave.">
        <div class="member-card-head" aria-hidden="true">
          <span>The Society of Daves</span>
          <span class="member-card-kind">Member</span>
        </div>
        <div class="member-card-body" aria-hidden="true">
          <svg class="member-photo" viewBox="0 0 80 100">
            <rect width="80" height="100" rx="4" class="member-photo-bg"/>
            <circle cx="40" cy="38" r="17" class="member-photo-ink"/>
            <path d="M8 100 C 10 70, 70 70, 72 100 Z" class="member-photo-ink"/>
            <path d="M31 46 q9 -5 18 0 q-9 3 -18 0 Z" class="member-photo-tash"/>
          </svg>
          <dl class="member-fields">
            <div><dt>Name</dt><dd class="member-name">Dave</dd></div>
            <div><dt>Member no.</dt><dd>3,700,001</dd></div>
            <div><dt>Valid</dt><dd>For life</dd></div>
          </dl>
        </div>
        <div class="member-card-foot" aria-hidden="true">
          <span class="member-sign"><span>Dave</span></span>
        </div>
        <svg class="seal member-stamp" viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="footer-seal-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
          <circle cx="100" cy="100" r="96" class="seal-disc"/>
          <circle cx="100" cy="100" r="56" class="seal-inner"/>
          <g class="seal-spin">
            <text class="seal-text"><textPath href="#footer-seal-ring" textLength="462">CERTIFIED DAVE &#8226; SOCIETY OF DAVES &#8226; EST. 2026 &#8226;</textPath></text>
          </g>
          <text class="seal-d" x="100" y="124" text-anchor="middle">D</text>
        </svg>
        <span class="member-shine" aria-hidden="true"></span>
      </div>
      <nav class="footer-nav" aria-label="Footer">
        <div>
          <h2>Read</h2>
          <a href="/blog/">Blog</a>
          <a href="/blog/what-does-the-name-dave-mean/">What Dave means</a>
          <a href="/blog/famous-daves/">Famous Daves</a>
        </div>
        <div>
          <h2>Members</h2>
          <a href="/#join">Join for $1</a>
          <a href="/gift">Give a gift</a>
          <a href="/board">Members' board</a>
          <a href="/api/manage">Manage membership</a>
        </div>
        <div>
          <h2>Small print</h2>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <button type="button" data-cookie-settings>Cookie settings</button>
        </div>
        <div>
          <h2>Write to us</h2>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </div>
      </nav>
    </div>
    <div class="wrap footer-base">
      <p>&copy; 2026 The Society of Daves. A parody, for fun. Not affiliated with any Dave, David, or TV channel mentioned on this site.</p>
    </div>
  </footer>`;

export const footer = () => `${footerHtml}
  <script src="/app.js" defer></script>
  <script src="/consent.js" defer></script>
  <script src="/currency.js" defer></script>`;

export const joinCta = () => `<aside class="cta-band" aria-labelledby="cta-title">
  <div class="dave-wall" aria-hidden="true"></div>
  <div class="cta-inner">
    <h2 id="cta-title">Get The Dave Dispatch</h2>
    <p>One email a month about the name Dave: history, notable Daves, Daves in the news, and statistics nobody asked for. $1 a month, cancel any time.</p>
    <form method="post" action="/api/checkout" data-checkout>
      <button class="button" type="submit">Join for $1 a month</button>
    </form>
  </div>
</aside>`;

// For posts whose readers mostly aren't Daves themselves (fans, gift
// shoppers): sell the gift membership, with joining as the small print.
export const giftCta = () => `<aside class="cta-band cta-gift" aria-labelledby="cta-title">
  <div class="dave-wall" aria-hidden="true"></div>
  <div class="cta-inner">
    <h2 id="cta-title">Know a Dave? Sign them up</h2>
    <p>Give the Dave in your life a gift membership: The Dave Dispatch, a monthly email about their own name. $6 for 6 months, paid once, and nothing renews. ${S.giftCtaLine}</p>
    <a class="button" href="/gift">Give a Dave a membership</a>
    <p class="cta-alt">Are you a Dave yourself? <a href="/#join">Join for $1 a month</a>.</p>
  </div>
</aside>`;

// A one-line nudge to drop into a post body with <!-- gift-nudge -->.
export const giftNudge = () => `<p class="gift-nudge"><strong>Know a David who'd enjoy this?</strong> <a href="/gift">Give them a Society of Daves membership</a>: a monthly email about their own name, $6 for 6 months, nothing renews.</p>`;

export function faqList(faqs) {
  return `<div class="faq">
${faqs.map((f) => `    <details>
      <summary>${esc(f.q)}</summary>
      <div class="faq-body"><p>${f.a}</p></div>
    </details>`).join('\n')}
  </div>`;
}

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: stripTags(f.q),
    acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
  })),
});

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#org`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/favicon.svg`,
  email: SITE.email,
};

// US births of boys named David, by decade. Social Security Administration
// data, summed by Name Almanac and rounded to the nearest thousand.
export const DAVID_BY_DECADE = [
  ['1910s', 44000], ['1920s', 89000], ['1930s', 165000], ['1940s', 426000],
  ['1950s', 770000], ['1960s', 734000], ['1970s', 446000], ['1980s', 384000],
  ['1990s', 254000], ['2000s', 180000], ['2010s', 117000],
];

export function daveChart() {
  const peakValue = Math.max(...DAVID_BY_DECADE.map(([, n]) => n));
  const scaleMax = 800000;
  const fmt = (n) => n.toLocaleString('en-US');
  const bars = DAVID_BY_DECADE.map(([decade, n], i) => {
    const peak = n === peakValue;
    return `<li class="bar${peak ? ' is-peak' : ''}" style="--h:${((n / scaleMax) * 100).toFixed(1)}%;--i:${i}" tabindex="0" aria-label="${decade}: about ${fmt(n)} Davids born">
        <span class="bar-tip" aria-hidden="true">${decade}<strong>${fmt(n)}</strong></span>
        ${peak ? `<span class="bar-label" aria-hidden="true">Peak Dave</span>` : ''}
        <span class="bar-fill"></span>
        <span class="bar-x" aria-hidden="true">${decade.slice(0, 4).replace(/^19|^20/, "'")}</span>
      </li>`;
  }).join('\n      ');
  return `<figure class="chart">
    <figcaption class="chart-title">Davids born in the United States, per decade</figcaption>
    <div class="chart-plot">
      <div class="chart-grid" aria-hidden="true"><span data-v="800k"></span><span data-v="600k"></span><span data-v="400k"></span><span data-v="200k"></span><span data-v="0"></span></div>
      <ol class="bars">
      ${bars}
      </ol>
    </div>
    <details class="chart-table">
      <summary>See the numbers</summary>
      <div class="faq-body"><table>
        <thead><tr><th scope="col">Decade</th><th scope="col">Davids born (approx.)</th></tr></thead>
        <tbody>${DAVID_BY_DECADE.map(([d, n]) => `<tr><td>${d}</td><td>${fmt(n)}</td></tr>`).join('')}</tbody>
      </table></div>
    </details>
    <p class="source">Source: U.S. Social Security Administration baby name data, summed by decade via Name Almanac, rounded to the nearest thousand.</p>
  </figure>`;
}
