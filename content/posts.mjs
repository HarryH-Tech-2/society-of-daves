// Blog posts. Each body is HTML. `takeaways` appear as a short answer box at
// the top of the post (good for readers in a hurry, and for answer engines).
// `faqs` render as dropdowns and as FAQPage structured data.
// After editing, run `npm run build`.

import { S } from './seasons.mjs';

export const posts = [
  {
    slug: 'happy-birthday-dave',
    cta: 'gift', // readers are mostly friends and family looking for words, not Daves
    title: 'Happy birthday, Dave: 40 birthday messages and wishes for a Dave or David',
    description: 'Funny, short and heartfelt happy birthday messages for anyone called Dave or David: for a card, a text, Dad, a partner or the office. Plus a last-minute gift.',
    date: '2026-12-07',
    dek: 'You\'ve got the card. You\'ve got the pen. You\'ve written "Happy birthday, Dave" and now you\'re stuck. We can help.',
    takeaways: [
      'For a card, keep it short: "Happy birthday to the one and only Dave (allegedly)" or "Many happy returns, Dave."',
      'For a laugh, play on how common the name is: "Of all the Daves in the world, I\'m glad I got you."',
      'For a partner: David means "beloved", so "David means beloved, and it\'s never been more accurate" works for any David or Dave.',
      'In Welsh, happy birthday is "Penblwydd hapus", so a Welsh Dave gets "Penblwydd hapus, Dai!"',
      'Forgot the present? A Society of Daves gift membership arrives by email on the day you choose, from $6.',
    ],
    body: `
<p><strong>The best happy birthday message for a Dave plays on the name.</strong> Dave is one of the most common names in the English-speaking world (about 13.4 million people are called David, see <a href="/blog/how-popular-is-the-name-david/">how many Davids there are</a>), so most Daves have heard every joke about it and still enjoy a good one. Below are 40 birthday messages for a Dave or David, sorted by who you're writing to. Copy one, change it, or use it as a starting point.</p>
<p class="gift-nudge"><strong>Card sorted, present not?</strong> A <a href="/gift">Society of Daves gift membership</a> arrives by email on their birthday, or straight away if it's today. From $6, one payment, nothing renews.</p>

<h2 id="funny">Funny happy birthday messages for Dave</h2>
<ol>
  <li>Happy birthday, Dave. Tens of thousands of other Davids share your birthday, but you're our favourite.</li>
  <li>Another year older, and still the best Dave I know. Admittedly, I know nine.</li>
  <li>Happy birthday to a man who has never once had to spell his name over the phone.</li>
  <li>You're not getting older, Dave. You're becoming a vintage Dave.</li>
  <li>Happy birthday, Dave. Your name peaked in 1960. You're still going strong.</li>
  <li>Of all the Daves in the world, I'm glad I got you.</li>
  <li>Happy birthday! I'd have got you a personalised mug, but you've already got eleven.</li>
  <li>Congratulations on another lap of the sun, Dave. Same name, new number.</li>
  <li>Happy birthday, Dave. Age is just a number. Dave is a lifestyle.</li>
  <li>Today is officially Dave Day. In this house, anyway.</li>
</ol>

<h2 id="short">Short birthday messages for a Dave's card</h2>
<p>For when the card is small, or you've used most of it on the drawing.</p>
<ol start="11">
  <li>Happy birthday, Dave!</li>
  <li>Happy birthday to the one and only Dave (allegedly).</li>
  <li>Have a brilliant birthday, Dave. You deserve it.</li>
  <li>Cheers to you, Dave. Here's to another great year.</li>
  <li>Happy Dave Day!</li>
  <li>Many happy returns, Dave.</li>
  <li>Here's to you, Dave, and the next lap.</li>
  <li>To the best Dave in the business: happy birthday.</li>
</ol>

<h2>Birthday messages for a friend called Dave</h2>
<ol start="19">
  <li>Happy birthday, mate. There are millions of Daves, and you're still the one I'd call at 2am.</li>
  <li>Happy birthday, Dave. Thanks for another year of bad advice and good company.</li>
  <li>Happy birthday to my favourite Dave. Don't tell the others.</li>
  <li>Another year of being a top Dave. Proud of you, mate.</li>
  <li>Happy birthday! Let's celebrate like it's 1955, the busiest year in history for baby Davids.</li>
</ol>

<h2>Birthday messages for Dad or Grandad Dave</h2>
<ol start="24">
  <li>Happy birthday, Dad. You'll always be the original Dave.</li>
  <li>To the Dave who taught me everything, including how to blame the other Dave: happy birthday.</li>
  <li>Happy birthday, Grandad. They don't make Daves like you any more. They do make Daves, just not as good.</li>
  <li>Happy birthday, Dad. Thanks for the lifts, the loans and the terrible jokes.</li>
  <li>Happy birthday to the head of the household and Chief Dave.</li>
</ol>

<h2>Birthday messages for a Dave at work</h2>
<ol start="29">
  <li>Happy birthday, Dave, from all of us. Yes, even Other Dave.</li>
  <li>Happy birthday to the Dave who actually replies to emails.</li>
  <li>Happy birthday to our favourite Dave in the office. We checked, and it's you.</li>
  <li>Happy birthday, Dave. There's a cake in the kitchen with your name on it. Literally.</li>
  <li>Happy birthday! Today's meetings have been cancelled. (They haven't, but enjoy the thought.)</li>
</ol>

<h2>Birthday messages for a husband or partner called Dave</h2>
<ol start="34">
  <li>Happy birthday to my Dave. Of all the Daves in the world, you're the one I chose.</li>
  <li>Happy birthday, love. My favourite person and my favourite Dave.</li>
  <li>David means "beloved". It's never been more accurate. Happy birthday.</li>
  <li>Happy birthday, Dave. Here's to another year of you being you.</li>
</ol>

<h2>Birthday messages for a David, a Davey or a Dai</h2>
<p>Not every David answers to Dave. Our guide to <a href="/blog/nicknames-for-david/">nicknames for David</a> has the full list.</p>
<ol start="38">
  <li>Happy birthday, David. All five letters, as requested.</li>
  <li>Penblwydd hapus, Dai! (That's happy birthday in Welsh, for a Welsh David.)</li>
  <li>Happy birthday, Davey. Still the best version of the name.</li>
</ol>

<h2>How to sing happy birthday to Dave</h2>
<p>Good news: "Dave" fits the tune perfectly. "Happy birthday, dear Da-ave" stretches over the two notes as well as any name ever has. "David" fits too, one syllable per note. If you want to make it a proper Dave occasion, get everyone to sing the last line as "Happy birthday, all Daves", and see how many people in the room join in.</p>

<h2>Famous Daves who celebrate a birthday</h2>
<p>If your Dave shares a birthday month with a famous one, put it in the card. A few to check against (see our full list of <a href="/blog/famous-daves/">famous Daves</a>):</p>
<ul>
  <li><strong>David Bowie:</strong> 8 January</li>
  <li><strong>Dave Grohl:</strong> 14 January</li>
  <li><strong>David Beckham:</strong> 2 May</li>
  <li><strong>David Attenborough:</strong> 8 May</li>
</ul>

<h2>A birthday present to go with the message</h2>
<p>A message is good. A message with a present is better. A <a href="/gift">Society of Daves gift membership</a> makes them a member for 6 or 12 months: they get The Dave Dispatch, our monthly newsletter about the name, and a place among their fellow Daves. You choose the date, so it can land on their birthday morning, or straight away if the birthday is today and you've only just remembered. For more ideas, see our <a href="/blog/gifts-for-daves/">gift guide for Daves</a>, and if your card needs a joke, try our <a href="/blog/dave-jokes/">Dave jokes</a>.</p>
`,
    faqs: [
      { q: 'What do you write in a birthday card for Dave?', a: 'Keep it short and play on the name: "Happy birthday to the one and only Dave (allegedly)", "Many happy returns, Dave" or "Of all the Daves in the world, I\'m glad I got you."' },
      { q: 'What is a funny happy birthday message for Dave?', a: 'Try "Another year older, and still the best Dave I know. Admittedly, I know nine", or "You\'re not getting older, Dave. You\'re becoming a vintage Dave."' },
      { q: 'What is a romantic birthday message for a Dave or David?', a: 'David means "beloved", so "David means beloved. It\'s never been more accurate. Happy birthday" works for any David or Dave.' },
      { q: 'How do you say happy birthday Dave in Welsh?', a: '"Penblwydd hapus, Dai." Penblwydd hapus means happy birthday, and Dai is the traditional Welsh nickname for David.' },
      { q: 'What is a good last-minute birthday gift for a Dave?', a: 'A <a href="/gift">Society of Daves gift membership</a> is delivered by email, straight away or on the date you choose. It costs $6 for 6 months or $12 for a year, paid once.' },
    ],
    sources: [
      ['David Bowie, Wikipedia', 'https://en.wikipedia.org/wiki/David_Bowie'],
      ['Dave Grohl, Wikipedia', 'https://en.wikipedia.org/wiki/Dave_Grohl'],
      ['David Beckham, Wikipedia', 'https://en.wikipedia.org/wiki/David_Beckham'],
      ['David Attenborough, Wikipedia', 'https://en.wikipedia.org/wiki/David_Attenborough'],
    ],
  },
  {
    slug: 'dave-jokes',
    title: 'Dave jokes: 30 jokes and puns about the name Dave',
    description: 'The best jokes and puns about the name Dave: one-liners, office jokes, knock-knock jokes and lines for a card or a best man\'s speech. All clean, all Dave.',
    date: '2026-12-07',
    listSchema: true,
    dek: 'Every Dave has heard "Which Dave?" a thousand times. Here are 30 jokes they might not have heard yet.',
    takeaways: [
      'Best one-liner: "What\'s the difference between a David and a Dave? About three pints."',
      'Best pun: "Dave-ja vu: the feeling you\'ve met this Dave before. You have. It\'s a different Dave."',
      'Best knock-knock joke: "Knock knock. Who\'s there? Dave. Dave who? There are 13 million of us, you\'ll have to be more specific."',
      'Most Dave jokes are about how common the name is. That\'s fair: David was the most popular boys\' name in the US in 1960.',
    ],
    body: `
<p><strong>Most jokes about the name Dave are about how many Daves there are.</strong> With about 13.4 million Davids in the world (<a href="/blog/how-popular-is-the-name-david/">we counted</a>), every Dave has stood in a room where someone shouted "Dave!" and half the room turned round. These 30 Dave jokes and puns are clean enough for a birthday card, a work leaving card or a best man's speech.</p>

<h2>Dave one-liners</h2>
<ol>
  <li><strong>What did one Dave say to the other Dave?</strong> "Nice name."</li>
  <li><strong>What's the difference between a David and a Dave?</strong> About three pints.</li>
  <li><strong>How many Daves does it take to change a light bulb?</strong> One. But if you ask for help, three will answer.</li>
  <li><strong>How do you find Dave at a party?</strong> Shout "Dave". Then pick one.</li>
  <li><strong>Why don't Daves ever get lost?</strong> Wherever they go, there's already a Dave there to ask.</li>
  <li><strong>Why did Michelangelo carve a David and not a Dave?</strong> Dave wouldn't stand still for three years.</li>
  <li><strong>What's every Dave's favourite underdog story?</strong> David and Goliath. Goliath never stood a chance. He wasn't called Dave.</li>
  <li><strong>What do you call a Dave in Wales?</strong> Dai. In Italy? Davide. In your office? Probably Other Dave.</li>
  <li><strong>Why did David shorten his name to Dave?</strong> To save time. He now spends it explaining he's not the other Dave.</li>
  <li><strong>What do you call a room full of Daves?</strong> A 1960s school register.</li>
</ol>

<h2>Dave puns</h2>
<ol start="11">
  <li><strong>Dave-ja vu:</strong> the feeling you've met this Dave before. You have. It's a different Dave.</li>
  <li><strong>Daveloper:</strong> a Dave who writes software. Every tech team has at least one.</li>
  <li><strong>Daventure:</strong> any trip with a Dave that goes slightly wrong in a fun way.</li>
  <li><strong>Dave the date:</strong> the invitation to a Dave's wedding.</li>
  <li><strong>Brave Dave:</strong> the Dave who goes first at karaoke.</li>
  <li><strong>In Dave we trust:</strong> the official motto of every pub quiz team with a Dave in it.</li>
  <li><strong>Keep calm and call Dave:</strong> advice for any problem involving a ladder, a van or a spare key.</li>
  <li><strong>Daves of our lives:</strong> the long-running drama of an office with four Daves in it.</li>
</ol>

<h2>Office jokes about Dave</h2>
<ol start="19">
  <li><strong>"Can you ask Dave?" "Which Dave?" "Yes."</strong> A complete conversation in most offices.</li>
  <li><strong>Every office has a Dave.</strong> Good offices have two, so each can blame the other.</li>
  <li><strong>The meeting has been moved.</strong> Dave knows. Not that Dave.</li>
  <li><strong>New starter's first question:</strong> "Is that Dave or Other Dave?" Second question: "Where are the mugs?" The answer to both is "it depends".</li>
</ol>

<h2>Dave knock-knock jokes</h2>
<ol start="23">
  <li><strong>Knock knock. Who's there? Dave. Dave who?</strong> There are 13 million of us. You'll have to be more specific.</li>
  <li><strong>Knock knock. Who's there? Dai. Dai who?</strong> Dai-ing to come in, it's raining.</li>
  <li><strong>Knock knock. Who's there? Davide. Davide who?</strong> Davide the pizza, there's enough for everyone.</li>
  <li><strong>Knock knock. Who's there? Other Dave.</strong> We know. We heard the first one.</li>
</ol>

<h2>Dave jokes for a card or a speech</h2>
<p>Lines that work in a birthday card, a leaving card or a best man's speech. For more card ideas, see our <a href="/blog/happy-birthday-dave/">happy birthday messages for Dave</a>.</p>
<ol start="27">
  <li><strong>"I've known Dave for twenty years.</strong> Well, I've known lots of Daves. This is the best one."</li>
  <li><strong>"Dave was named after his grandfather, his uncle</strong> and, as far as I can tell, half his school year."</li>
  <li><strong>"They say you can't choose your family.</strong> But if you could, you'd still end up with at least one Dave."</li>
  <li><strong>"David means beloved.</strong> Dave means beloved, but can also fix your car."</li>
</ol>

<h2>Why are there so many Dave jokes?</h2>
<p>Because there are so many Daves. David was the most popular name for baby boys in the US in 1960, and about 770,000 were born there in the 1950s alone, so anyone who went to school in the 60s or 70s probably had more than one in their class. The name means "beloved" (see <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>), and most Daves take the jokes in that spirit. It's also why the Society's bylaws include the "Other Dave" rule.</p>
<p>Know a Dave who'd enjoy these? A <a href="/gift">Society of Daves gift membership</a> gets them a monthly newsletter full of this sort of thing, from $6.</p>
`,
    faqs: [
      { q: 'What is a good joke about the name Dave?', a: '"What\'s the difference between a David and a Dave? About three pints." Or: "How many Daves does it take to change a light bulb? One. But if you ask for help, three will answer."' },
      { q: 'What are some puns on the name Dave?', a: 'Dave-ja vu (meeting a Dave you think you know, but it\'s a different Dave), Daveloper (a Dave who writes software), Daventure, Dave the date and In Dave we trust.' },
      { q: 'What is a Dave knock-knock joke?', a: '"Knock knock. Who\'s there? Dave. Dave who? There are 13 million of us. You\'ll have to be more specific."' },
      { q: 'Why are there so many jokes about Daves?', a: 'Because the name is so common. About 13.4 million people worldwide are called David, and it was the most popular boys\' name in the US in 1960, so most people know more than one Dave.' },
    ],
    sources: [],
  },
  {
    slug: 'is-david-martinez-a-netrunner-cyberpunk-edgerunners',
    cta: 'gift', // readers are mostly fans and gift-buyers, not Daves
    title: 'Is David Martinez a netrunner? Cyberpunk: Edgerunners explained',
    description: 'No. David Martinez isn\'t a netrunner: his edge is a military Sandevistan and a rare tolerance for cyberware. Lucy is the netrunner. Who David is, with spoilers.',
    date: '2026-12-07',
    dek: 'The Society looks into the most famous David in Night City. Spoilers for the whole first series.',
    takeaways: [
      'No, David Martinez is not a netrunner. His edge is a military-grade Sandevistan implant and an unusually high tolerance for cyberware.',
      'The netrunners in his crew are Lucy and her mentor Kiwi.',
      'David Martinez and D from Cyberpunk: Edgerunners 2 are different characters who share the name David.',
    ],
    body: `
<p><strong>Is David Martinez a netrunner? No.</strong> The hero of <a href="https://en.wikipedia.org/wiki/Cyberpunk:_Edgerunners">Cyberpunk: Edgerunners</a> fights up close. His edge is a military-grade Sandevistan implant and a body that can take far more cyberware than most people's. The hacking in his crew is done by Lucy, the show's netrunner, and her mentor Kiwi. Here's who David is, from the Society's official position of having opinions about anyone called David.</p>
<p><strong>Spoiler warning:</strong> this post discusses how the first series ends.</p>

<h2>Who is David Martinez?</h2>
<p>David Martinez is a street kid in Night City in 2075, and a talented but financially struggling student at the prestigious Arasaka Academy. He lives with his mother, <strong>Gloria Martinez</strong>, a paramedic who sells cyberware from corpses on the black market to pay his tuition.</p>
<p>In the first episode, Gloria is caught in a drive-by shooting. The Trauma Team arrives but won't treat them because they can't afford it, and she dies in hospital. David finds a military Sandevistan among her things, has it installed by a ripperdoc, and uses it to beat up his school bully. The academy expels him. From there he joins Maine's crew of edgerunners, and eventually leads it.</p>

<h2>Is David a netrunner?</h2>
<p><strong>No.</strong> A netrunner is a hacker who breaks into systems through the Net. David doesn't do that. His defining traits are his Sandevistan, which lets him move faster than anyone can follow, and his unusually high tolerance for cyberware. Later in the series he takes on Maine's arm implants and finally a military Cyberskeleton.</p>
<p>The netrunners in the story are <strong>Lucy</strong>, a young netrunner with a mysterious past, and <strong>Kiwi</strong>, the crew's veteran netrunner and Lucy's mentor.</p>

<h2>What is David's last name in Cyberpunk?</h2>
<p><strong>Martinez.</strong> The show doesn't give a longer name. He isn't the same person as <strong>D</strong>, the netrunner in the sequel, Cyberpunk: Edgerunners 2, who is also called David. They're two different characters who share a first name, and the sequel sets them side by side on purpose. We explain that in <a href="/blog/why-is-d-called-david-cyberpunk-edgerunners-2/">is D David Martinez?</a></p>

<h2>Does David Martinez have a nickname?</h2>
<p>Not an official one. By the later episodes he has become a renowned edgerunner, which is about as close to a title as Night City gives anyone. Under the Society's rules he's a full member regardless: anyone called David is a Dave, and nicknames are no barrier.</p>

<h2>How does David Martinez's story end?</h2>
<p>In the final episode, David tells Falco to get Lucy to safety and split the crew's money with her, then stays behind to hold off Adam Smasher. Smasher kills him. Later, Lucy fulfils her dream of travelling to the Moon, but David isn't there with her.</p>

<h2>Who voices David Martinez?</h2>
<p><strong>KENN</strong> in Japanese and <strong>Zach Aguilar</strong> in the English dub.</p>

<h2>Where can I watch Cyberpunk: Edgerunners?</h2>
<p>On <strong>Netflix</strong>. The series came out on 13 September 2022: ten episodes made by Studio Trigger with CD Projekt Red, set in the world of the game Cyberpunk 2077. A standalone sequel, Cyberpunk: Edgerunners 2, followed in 2026.</p>

<h2>What does the name David mean?</h2>
<p>David is a Hebrew name, usually translated as <strong>"beloved"</strong>. Given how the series treats him, that's either touching or very bleak. The full story is in <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>.</p>
<!-- gift-nudge -->
`,
    faqs: [
      { q: 'Is David Martinez a netrunner?', a: 'No. David Martinez relies on a military-grade Sandevistan implant and an unusually high tolerance for cyberware. The netrunners in his crew are Lucy and Kiwi.' },
      { q: 'What is David\'s last name in Cyberpunk: Edgerunners?', a: 'Martinez. His mother is Gloria Martinez.' },
      { q: 'Is David Martinez the same person as D?', a: 'No. D, from Cyberpunk: Edgerunners 2, is a different character who is also called David.' },
      { q: 'Who voices David Martinez?', a: 'KENN in Japanese and Zach Aguilar in English.' },
    ],
    sources: [
      ['Cyberpunk: Edgerunners, Wikipedia', 'https://en.wikipedia.org/wiki/Cyberpunk:_Edgerunners'],
    ],
  },

  {
    slug: 'nicknames-for-david',
    title: 'Nicknames for David: Dave, Davy, Dai and every other short form',
    description: 'The nicknames for David: Dave, Davey, Davy and Davie in English, Dai and Daf in Welsh, plus old and international ones like Daw, Taavi and Dudel, and where each one comes from.',
    date: '2026-11-17',
    dek: 'Most Davids answer to at least three names. Here is where every one of them comes from.',
    takeaways: [
      'The most common nicknames for David are Dave, Davey, Davy and Davie. Dave is the one most people use today.',
      'In Wales, David becomes Dai or Daf for short, and Dewi is the Welsh form used for Saint David.',
      'Older and international short forms include Daw (medieval English), Taavi (Finnish and Estonian) and Dudel (Yiddish).',
      'Informal versions include Davo, popular in Australia, and simply D.',
    ],
    body: `
<p><strong>The most common nicknames for David are Dave, Davey, Davy and Davie.</strong> Dave is by far the most used today, and Davie is the traditional Scottish one. In Wales, a David is often Dai or Daf. Go back far enough, or travel far enough, and you'll find Daw, Taavi and Dudel too. Here's every short form of David the Society could verify, and where each one comes from.</p>

<h2>The classic English nicknames for David</h2>
<ul>
  <li><strong>Dave.</strong> The default nickname, and the one on most name badges. It's so common that some people are given Dave as their full name; more on that in <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>.</li>
  <li><strong>Davy.</strong> The older spelling, best known from <a href="https://en.wikipedia.org/wiki/Davy_Crockett">Davy Crockett</a>, the frontiersman born David Crockett in 1786, and from <a href="https://en.wikipedia.org/wiki/Davy_Jones_(musician)">Davy Jones</a> of the Monkees, who was born David Jones.</li>
  <li><strong>Davey.</strong> The same name as Davy with an extra e. Neither spelling is more correct.</li>
  <li><strong>Davie.</strong> The Scottish form, and the traditional nickname for David in Scotland.</li>
</ul>

<h2>Welsh nicknames for David</h2>
<p>Wales has a long love of the name, thanks to its patron saint, so it's no surprise it has short forms of its own:</p>
<ul>
  <li><strong>Dai</strong> (said "die"). The classic Welsh nickname for David or Dafydd. The Welsh hurdler <a href="https://en.wikipedia.org/wiki/Dai_Greene">Dai Greene</a>, the 2011 world champion, was born David Greene.</li>
  <li><strong>Daf.</strong> A short form of Dafydd, the Welsh spelling of David.</li>
  <li><strong>Dewi.</strong> Strictly a Welsh form of the name rather than a nickname, and the one used for Saint David, Dewi Sant. See our <a href="/blog/st-davids-day/">guide to St David's Day</a>.</li>
  <li><strong>Dewey.</strong> An English name that grew out of the Welsh Dewi.</li>
  <li><strong>Taffy.</strong> Comes from Dafydd, but it's now mostly a slang word for any Welsh person, and many people find it offensive. Best not used for your Welsh colleague.</li>
</ul>

<h2>Old and international short forms of David</h2>
<ul>
  <li><strong>Daw.</strong> A medieval English nickname for David. It lives on in surnames such as Dawson, "son of Daw".</li>
  <li><strong>Taavi.</strong> The Finnish and Estonian short form, from Taavetti in Finnish and Taavet in Estonian.</li>
  <li><strong>Dudel.</strong> A Yiddish form of David, alongside the more formal Dovid.</li>
</ul>
<p>For the full forms in other languages, from Dafydd to Dawud to Kawika, see <a href="/blog/david-in-other-languages/">David in other languages</a>.</p>

<h2>Informal and modern nicknames for David</h2>
<p>Every Dave collects a few of these at school or at work. Nobody keeps an official list, but you'll hear them everywhere:</p>
<ul>
  <li><strong>Davo.</strong> The Australian version, made the Australian way: shorten the name, add an o.</li>
  <li><strong>D.</strong> Just the initial. Even <a href="/blog/why-is-d-called-david-cyberpunk-edgerunners-2/">the David in Cyberpunk: Edgerunners 2</a> goes by it.</li>
  <li><strong>Big Dave and Little Dave.</strong> The traditional solution when an office has two Daves, regardless of the Daves' actual sizes.</li>
  <li><strong>Dave plus a surname initial.</strong> Dave B, Dave S. The solution when an office has three Daves.</li>
</ul>

<h2>Surnames that started with David</h2>
<p>Several common surnames began as "son of David" in one form or another. <strong>Davidson</strong> and <strong>Davis</strong> both come from David, and <strong>Dawson</strong> comes from the medieval nickname Daw. So if you're a Dave Davis, you're about as Dave as it's possible to be.</p>

<h2>Davey, Davy or Davie: which spelling is right?</h2>
<p>All three are correct, and they're the same nickname. <strong>Davy</strong> is the older, famous spelling, <strong>Davey</strong> is the same name with an extra e, and <strong>Davie</strong> is the Scottish form. If you're writing to a particular David, use the one they use. If they haven't said, Dave is the safe choice.</p>

<h2>When is David's name day?</h2>
<p>In several countries that celebrate name days, David's falls on <strong>29 or 30 December</strong>. In Spain and Croatia it's <strong>1 March</strong>, the feast of Saint David of Wales. That makes 1 March a good day to do something nice for a David, whatever they call themselves, and a <a href="/gift">Society gift membership</a> can be scheduled to arrive that day.</p>
`,
    faqs: [
      { q: 'What is a nickname for David?', a: 'The most common nicknames for David are Dave, Davey, Davy and Davie. Dave is the one most used today. In Wales, Dai and Daf are common, and informal versions include Davo and D.' },
      { q: 'What is the Welsh nickname for David?', a: 'Dai is the classic Welsh nickname for David or Dafydd, and Daf is also used. Dewi is the Welsh form used for Saint David.' },
      { q: 'What is the Scottish nickname for David?', a: 'Davie is the traditional Scottish short form of David.' },
      { q: 'Is it Davey or Davy?', a: 'Both are correct and they are the same nickname. Davy is the older spelling, as in Davy Crockett, and Davey is the same name with an extra e. Davie is the Scottish form.' },
      { q: 'What is the old nickname for David?', a: 'Daw was a medieval English nickname for David. It survives in the surname Dawson, meaning "son of Daw".' },
      { q: 'Is Taffy a nickname for David?', a: 'It comes from Dafydd, the Welsh form of David, but Taffy is now mostly used as slang for any Welsh person, and many people find it offensive.' },
      { q: 'When is David\'s name day?', a: 'In several countries that celebrate name days, David\'s falls on 29 or 30 December. In Spain and Croatia it is 1 March, the feast of Saint David.' },
    ],
    sources: [
      ['David: related names, Behind the Name', 'https://www.behindthename.com/name/david/related'],
      ['David, Behind the Name', 'https://www.behindthename.com/name/david'],
      ['David (name), Wikipedia', 'https://en.wikipedia.org/wiki/David_(name)'],
      ['Davy Crockett, Wikipedia', 'https://en.wikipedia.org/wiki/Davy_Crockett'],
      ['Davy Jones (musician), Wikipedia', 'https://en.wikipedia.org/wiki/Davy_Jones_(musician)'],
      ['Dai Greene, Wikipedia', 'https://en.wikipedia.org/wiki/Dai_Greene'],
    ],
  },

  {
    slug: 'why-is-d-called-david-cyberpunk-edgerunners-2',
    cta: 'gift', // readers are mostly fans and gift-buyers, not Daves
    title: 'Is D David Martinez? Why D is called David in Edgerunners 2',
    // Deliberately doesn't give the answer away: an answer in the search
    // result meant almost nobody clicked (2,030 appearances, 1 click, Sep to Dec 2026).
    description: 'Are D and David Martinez the same person in Cyberpunk: Edgerunners 2? What the show reveals about D, why he\'s called David, and how his story mirrors the first series. Spoilers.',
    date: '2026-11-02',
    updated: '2026-12-07',
    dek: 'A new Dave has entered Night City. The Society has questions, and one big spoiler warning.',
    takeaways: [
      'No, D is not David Martinez. They are two different characters who share the first name David.',
      'D, the nomad netrunner in Cyberpunk: Edgerunners 2 (2026), is also called David.',
      'The writers built him as a parallel to David Martinez, the hero of the first Cyberpunk: Edgerunners. Both want revenge, and both go after Arasaka.',
      'The show\'s creators haven\'t given a separate reason for the name. The echo of the first series is the point.',
    ],
    body: `
<p><strong>Is D David Martinez? No. D and David Martinez are two different characters who happen to share a first name.</strong> D, the netrunner at the centre of <a href="https://en.wikipedia.org/wiki/D_(Cyberpunk:_Edgerunners_2)">Cyberpunk: Edgerunners 2</a>, is also called David. If that rings a bell, it's meant to. The first series followed a different David, David Martinez, and the new show deliberately sets the two side by side. Here's what we know, from the Society's official position of having opinions about anyone called David.</p>
<p><strong>Spoiler warning:</strong> this post discusses how the second series ends.</p>

<h2>Who is D?</h2>
<p>D is a nomad netrunner from the Snake Nation clan. After his clan is massacred, he sets out to find and punish the man responsible. The character was created by the series' writer and showrunner, <strong>Bartosz Sztybor</strong>, with director <strong>Kai Ikarashi</strong>, for the 2026 series from Studio Trigger and CD Projekt Red. He's voiced by <strong>Koki Uchiyama</strong> in Japanese and <strong>Nazeeh Tarsha</strong> in the English dub.</p>
<p>His fellow survivor <strong>Omi</strong>, another former member of the clan, knew him before everything changed.</p>

<h2>Why is D named David?</h2>
<p>As far as we can find, the creators haven't explained the name in so many words. But the reason is hard to miss: <strong>D was written as a parallel to David Martinez</strong>, the hero of the first <a href="https://en.wikipedia.org/wiki/Cyberpunk:_Edgerunners">Cyberpunk: Edgerunners</a>. Both are young men driven by revenge, and both end up going after the Arasaka corporation, but they go about it very differently. Giving D the same first name makes the comparison impossible to ignore, and reviewers at Radio Times and GamesRadar picked up on how the two characters' final choices mirror each other.</p>
<p>The biggest spoiler is also the clearest link between them. D eventually learns that the man behind his clan's massacre, Tanaka, was already killed by David Martinez's crew. His revenge was taken before he got there, and that leaves him empty in the final act. Sztybor reportedly wanted D's ending to be more ambiguous and more hopeful than the first David's.</p>

<h2>Is D the same person as David Martinez?</h2>
<p>No. They're two different characters who share a first name. That's the source of much of the confusion online, and of most of the searches that brought you here. For more on the first David, see <a href="/blog/is-david-martinez-a-netrunner-cyberpunk-edgerunners/">is David Martinez a netrunner?</a></p>

<h2>What does the name David mean?</h2>
<p>David is a Hebrew name, usually translated as <strong>"beloved"</strong>. That's an interesting choice for two characters whose lives go so badly, and we'd like to think the writers knew it. The full story is in <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>, and the real-life Davids are in <a href="/blog/famous-daves/">famous Daves</a>.</p>

<h2>Does D count as a Dave?</h2>
<p>Under Article 1 of the <a href="/#bylaws">Society's bylaws</a>, anyone called David is a full member, and nicknames are no barrier. D is therefore welcome, though the Society would ask him to leave the cyberware at the door.</p>
<!-- gift-nudge -->
`,
    faqs: [
      { q: 'What is D\'s real name in Cyberpunk: Edgerunners 2?', a: 'D is also called David. He is a nomad netrunner from the Snake Nation clan.' },
      { q: 'Why is D named David?', a: 'The creators built D as a parallel to David Martinez, the hero of the first Cyberpunk: Edgerunners. Both seek revenge and go after Arasaka, and the shared name underlines the comparison. The creators have not given a separate reason.' },
      { q: 'Is D the same person as David Martinez?', a: 'No. D and David Martinez are different characters who share the first name David.' },
      { q: 'Who voices D?', a: 'Koki Uchiyama in Japanese and Nazeeh Tarsha in the English dub.' },
    ],
    sources: [
      ['D (Cyberpunk: Edgerunners 2), Wikipedia', 'https://en.wikipedia.org/wiki/D_(Cyberpunk:_Edgerunners_2)'],
      ['Cyberpunk: Edgerunners, Wikipedia', 'https://en.wikipedia.org/wiki/Cyberpunk:_Edgerunners'],
      ['Cyberpunk: Edgerunners on X, on Omi and D', 'https://x.com/edgerunners/status/2113238944867594386'],
    ],
  },

  {
    slug: 'gifts-for-daves',
    cta: 'gift', // readers are mostly fans and gift-buyers, not Daves
    // The title, description and gift wording follow the season (content/seasons.mjs).
    title: S.guideTitle,
    description: S.guideDescription,
    date: '2026-10-26',
    updated: '2026-12-07',
    listSchema: true,
    dek: 'Every Dave has received a mug that says "Dave". This guide tries harder than that, though we do include the mug.',
    takeaways: [
      'The best gift for someone called Dave plays on what the name is famous for: a David Bowie record, a David Attenborough box set, a small Michelangelo\'s David, or a print explaining that David means "beloved".',
      'Under $10: name badges, daffodil bulbs, a Society of Daves gift membership ($6). $10 to $50: vinyl, a box set, a personalised mug. Bigger: a trip to Florence or St Davids in Wales.',
      'Funny gifts for Dave: a "World\'s Okayest Dave" T-shirt, a "Dave parking only" sign, socks printed with their face, or a Dave of the Month trophy for the office.',
      'Last-minute gifts that arrive instantly: a Society of Daves gift membership by email, a record-shop e-gift card, or a playlist of famous Daves.',
      S.guideDates,
    ],
    body: `
<p><strong>The best gift for someone called Dave is one that plays on the name itself.</strong> David comes with a lot of famous company (Bowie, Attenborough, Beckham, Michelangelo's statue, the patron saint of Wales) and almost all of it can be turned into a present. Buying for a Dave is harder than it looks, because the obvious ideas have been done to them several times: the mug, the keyring, the joke card that says "Dave" on it. Here are 35 better ideas, sorted by the kind of Dave you're buying for, then by budget. Everything here works for a David, a Davey or a Dai too. Want a laugh? Jump to <a href="#funny">funny gifts for Dave</a>. Short on time? Jump to <a href="#last-minute">last-minute gifts for Dave</a>.</p>
<p class="gift-nudge">${S.guideNudge}</p>

<h2>Personalised gifts for any Dave</h2>
<p>These work whether your Dave is 9 or 90.</p>
<ol>
  <li><strong>A box of "HELLO my name is" badges, already filled in.</strong> Write "Dave" on every single one. It's a lifetime supply, and it saves them the effort at every conference they'll ever attend.</li>
  <li><strong>A personalised mug.</strong> Yes, the mug. Make it better by printing "Dave" with a footnote: "from the Hebrew <i>Dawid</i>, meaning beloved". It's the same mug, but now it's educational.</li>
  <li><strong>A framed print of what their name means.</strong> A clean typographic print with the name, its Hebrew origin and its meaning looks good on a wall and costs very little to make. Our explainer on <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a> has the wording you need.</li>
  <li><strong>A desk sign that settles the office question.</strong> Either "Dave (the original)" or, for the newer arrival, "Other Dave". Article 5 of the <a href="/#bylaws">Society's bylaws</a> explains the rules.</li>
  <li><strong>A monogrammed D.</strong> Wallets, leather notebooks, cufflinks and tote bags with a single "D" are easy to find and quietly classy. And a single letter can't be misspelt.</li>
</ol>

<h2 id="funny">Fun and funny gifts for Dave</h2>
<p>For the Dave who has a sense of humour about being one of millions. These are cheap, quick to get hold of, and guaranteed to be opened in front of other people.</p>
<ol start="6">
  <li><strong>A "World's Okayest Dave" T-shirt.</strong> Print-on-demand shops will make one in minutes. It's honest, and it lowers expectations at family gatherings.</li>
  <li><strong>A rubber stamp that says "DAVE".</strong> For signing birthday cards, approving documents and marking territory in the office fridge.</li>
  <li><strong>A doormat that says "Dave lives here".</strong> So visitors know they've found the right Dave, which in some streets is genuinely useful.</li>
  <li><strong>A "Dave parking only" sign.</strong> The classic novelty parking sign, with one change. It works on a garage, a shed or the best chair in the house.</li>
  <li><strong>Socks printed with their own face.</strong> Print-on-demand shops will put any photo on a pair of socks. Add "DAVE" underneath in case anyone is unsure.</li>
  <li><strong>A framed Certificate of Daveness.</strong> Print an official-looking certificate confirming that they are, and always have been, Dave. Put a gold sticker on it. Frame it.</li>
  <li><strong>A Dave of the Month trophy.</strong> A cheap trophy, engraved "Dave of the Month". In an office with more than one Dave, it can be passed around and fought over.</li>
  <li><strong>A cake that just says "DAVE".</strong> No "Happy birthday", no message. Just the name, in large letters. It's somehow funnier than anything you could add.</li>
</ol>

<h2>Gifts for the music Dave</h2>
<p>A remarkable number of great musicians are called Dave (see our full list of <a href="/blog/famous-daves/">famous Daves</a>), which makes this the easiest section of the guide.</p>
<!-- figure:turntable -->
<ol start="14">
  <li><strong>A David Bowie record on vinyl.</strong> <a href="https://en.wikipedia.org/wiki/Hunky_Dory"><i>Hunky Dory</i></a> (1971) and <i>The Rise and Fall of Ziggy Stardust and the Spiders from Mars</i> (1972) are the classic starting points.</li>
  <li><strong>The first Foo Fighters album.</strong> Dave Grohl <a href="https://en.wikipedia.org/wiki/Foo_Fighters_(album)">recorded it in about a week in 1994</a>, singing and playing almost every instrument himself. A one-Dave band deserves a place in any Dave's collection.</li>
  <li><strong>Dave Brubeck's <a href="https://en.wikipedia.org/wiki/Time_Out_(Dave_Brubeck_Quartet_album)"><i>Time Out</i></a>.</strong> The 1959 jazz album with "Take Five" on it. It's one of the best-selling jazz records ever made, and it's ideal for a Dave who likes things calm.</li>
  <li><strong>Talking Heads or Pink Floyd.</strong> Each has a David in a key role: David Byrne fronted Talking Heads, and David Gilmour played guitar and sang in Pink Floyd.</li>
  <li><strong>Gig tickets to any band with a Dave in it.</strong> There's always one. Check the line-up.</li>
</ol>

<h2>Gifts for the nature Dave</h2>
<ol start="19">
  <li><strong>A David Attenborough box set.</strong> <i>Planet Earth</i>, <i>Blue Planet</i> or <i>Life on Earth</i>. <a href="https://en.wikipedia.org/wiki/David_Attenborough">He started presenting <i>Zoo Quest</i> in 1954</a>, so there's no shortage of material.</li>
  <li><strong>Binoculars and a bird book.</strong> Then they can narrate their own garden, in a hushed voice.</li>
  <li><strong>A bird feeder.</strong> This is the budget version of the above.</li>
</ol>

<h2>Gifts for the culture Dave</h2>
<ol start="22">
  <li><strong>A replica of Michelangelo's David.</strong> Small busts and full-figure replicas are widely available. The original is 5.17 metres tall, so we recommend the smaller version.</li>
  <li><strong>A David magnetic dress-up set.</strong> A magnetic Michelangelo's David with a wardrobe of clothes for the fridge. It's silly, and it has been a museum-shop staple for years.</li>
  <li><strong>A trip to Florence.</strong> The statue lives in the <a href="https://www.galleriaaccademiafirenze.it/en/">Galleria dell'Accademia</a>. Book tickets in advance, because everyone wants to meet this Dave.</li>
  <li><strong>A <a href="https://en.wikipedia.org/wiki/David_Hockney">David Hockney</a> print or book.</strong> Hockney is one of Britain's best-known living painters, and his swimming pool paintings make cheerful prints.</li>
</ol>

<h2>Gifts for the Welsh (or Welsh-curious) Dave</h2>
<p>Saint David is the patron saint of Wales, which gives every Dave a reason to celebrate on 1 March. Our <a href="/blog/st-davids-day/">guide to St David's Day</a> has the full story, and we have a whole list of <a href="/blog/st-davids-day-gifts/">St David's Day gifts</a>.</p>
<ol start="26">
  <li><strong>Daffodil bulbs.</strong> The daffodil is a symbol of Wales and of St David's Day. Plant the bulbs in autumn and they'll flower around 1 March, so the gift arrives on time.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/Welsh_cake">Welsh cakes</a>.</strong> These griddle-cooked cakes are eaten all year, and especially on St David's Day. Bake some, or buy a tin.</li>
  <li><strong>A weekend in St Davids, Pembrokeshire.</strong> It's the UK's smallest city, home to <a href="https://www.stdavidscathedral.org.uk/">St Davids Cathedral</a>, and almost certainly the most on-brand short break a Dave can take.</li>
</ol>
<!-- figure:welshCakes -->

<h2>Gifts for the sporty Dave</h2>
<ol start="29">
  <li><strong>A custom football shirt</strong> with "DAVE" and their favourite number on the back. For bonus points, make it number 7 in honour of David Beckham.</li>
  <li><strong>A free-kick practice net.</strong> To bend it like Beckham, they'll need somewhere to practise.</li>
</ol>

<h2>Gifts for the Dave who has everything</h2>
<ol start="31">
  <li><strong>A star, a brick or a bench named "Dave".</strong> Many charities and parks offer a memorial or sponsorship plaque. A bench that just says "Dave" will confuse passers-by for decades.</li>
  <li><strong>A copy of the film <a href="https://en.wikipedia.org/wiki/Dave_(film)"><i>Dave</i></a> (1993).</strong> Kevin Kline plays an ordinary man who is asked to stand in for the US President, because he looks exactly like him. It's a feel-good film about the hidden potential of every Dave.</li>
  <li><strong>A Society of Daves gift membership.</strong> Six months for $6 or a year for $12, paid once. ${S.guideMembershipWhen}, then they get The Dave Dispatch, a monthly newsletter about their own name. Nothing renews, and they never need to cancel. <a href="/gift">Give a gift membership</a>.</li>
</ol>

<h2 id="last-minute">Last-minute gifts for Dave</h2>
<p>Forgot? These arrive the same day, by email or by link, so nobody needs to know.</p>
<ol start="34">
  <li><strong>A record-shop e-gift card, labelled "The Dave Record Fund".</strong> Pair it with a list of the Bowie, Grohl and Brubeck albums from the music section above.</li>
  <li><strong>A playlist of famous Daves.</strong> Bowie, Dave Grohl, Dave Brubeck, David Byrne, David Gilmour and Dave Matthews, shared as a link with a short note. It's free and it takes ten minutes. If you want something to arrive in their inbox too, a <a href="/gift">Society gift membership</a> ${S.guidePlaylistWhen}.</li>
</ol>

<h2>Gifts for a David who isn't a Dave</h2>
<p>Some Davids insist on all five letters. Every idea above still works, because they're all about the name David. For a Welsh David, lean on <strong>Dafydd</strong>, <strong>Dewi</strong> and <strong>Dai</strong> instead: our guide to <a href="/blog/david-in-other-languages/">David in other languages</a> has the right spelling for a mug or a print, in Welsh and about 20 other languages.</p>

<h2>Dave gifts by budget</h2>
<table>
  <thead><tr><th scope="col">Budget</th><th scope="col">Ideas</th></tr></thead>
  <tbody>
    <tr><td>Free</td><td>A famous-Daves playlist, a handwritten "Certificate of Daveness"</td></tr>
    <tr><td>Under $10</td><td>Name badges, daffodil bulbs, a printed "Other Dave" desk sign, a "Dave parking only" sign, a bird feeder, a <a href="/gift">6-month Society gift membership</a> ($6)</td></tr>
    <tr><td>$10 to $50</td><td>Personalised mug, framed name print, a vinyl record, a documentary box set, a magnetic David, a "World's Okayest Dave" T-shirt, face socks, a Dave of the Month trophy, a <a href="/gift">12-month gift membership</a> ($12)</td></tr>
    <tr><td>$50 and up</td><td>A replica statue, gig tickets, a custom football shirt, a trip to Florence or Pembrokeshire</td></tr>
  </tbody>
</table>

<h2>When to give a Dave a present</h2>
<p>Birthdays and the holidays, obviously (for the card, we have <a href="/blog/happy-birthday-dave/">40 happy birthday messages for Dave</a>). But a Dave also has a bonus date most people forget: <strong>St David's Day, 1 March</strong> (<a href="/blog/st-davids-day/">here's what it is</a>). A small gift on 1 March, such as daffodils or Welsh cakes, shows you know something about their name that they might not know themselves. A Society gift membership can be scheduled for that date too.</p>
`,
    faqs: [
      { q: 'What is a good gift for someone called Dave?', a: 'Gifts that play on the name\'s history work best: a David Bowie or Foo Fighters record, a David Attenborough box set, a small replica of Michelangelo\'s David, daffodil bulbs for St David\'s Day, or a framed print explaining that David means "beloved".' },
      { q: 'What is a funny gift for a Dave?', a: 'A "World\'s Okayest Dave" T-shirt, a "Dave parking only" sign, socks printed with their face, a framed Certificate of Daveness, a Dave of the Month trophy, or a DAVE rubber stamp. For a laugh that arrives by email, a Society of Daves gift membership.' },
      { q: 'What is a good last-minute gift for Dave?', a: 'Something that arrives by email: a record-shop e-gift card, a playlist of famous Daves, or a Society of Daves gift membership, which can be sent straight away for $6.' },
      { q: 'What do you get a Dave who has everything?', a: 'Something about their name rather than another thing for the shelf: a bench or star named "Dave", the 1993 film Dave, or a Society of Daves gift membership, which brings a newsletter about their own name every month.' },
      { q: 'What can I get a Dave for under $10?', a: 'A box of "HELLO my name is" badges with Dave written on every one, a bag of daffodil bulbs, a printed "Other Dave" desk sign, or a 6-month Society of Daves gift membership for $6.' },
      { q: 'Do these gift ideas work for someone called David?', a: 'Yes. They are all based on the name David, so they suit a David, Dave, Davey or Dai. For a Welsh David, use Dafydd or Dewi on anything personalised.' },
      { q: 'When is St David\'s Day?', a: 'St David\'s Day is on 1 March every year; in 2027 it falls on a Monday. It celebrates Saint David, the patron saint of Wales, and it\'s a good excuse to give any Dave a small present.' },
      { q: 'Can I give someone a Society of Daves membership?', a: 'Yes. A <a href="/gift">gift membership</a> is $6 for 6 months or $12 for 12 months, paid once. ' + S.guideFaqWhen + ' Nothing renews.' },
    ],
    sources: [
      ['Galleria dell\'Accademia, Florence', 'https://www.galleriaaccademiafirenze.it/en/'],
      ['Foo Fighters (album), Wikipedia', 'https://en.wikipedia.org/wiki/Foo_Fighters_(album)'],
      ['Dave (1993 film), Wikipedia', 'https://en.wikipedia.org/wiki/Dave_(film)'],
    ],
  },

  {
    slug: 'what-does-the-name-dave-mean',
    title: 'Dave name meaning: short for David, which means "beloved"',
    description: 'The name Dave means "beloved". It\'s short for David, from the Hebrew Dawid. Where the name comes from, how it spread, and how Dave became the default nickname.',
    date: '2026-10-26',
    updated: '2026-12-07',
    dek: 'Short answer: "beloved". Long answer: three thousand years of kings, saints, statues and people in your office.',
    takeaways: [
      'Dave is the short form of David, which comes from the Hebrew name Dawid (דָּוִד), usually translated as "beloved".',
      'The name comes from King David of Israel, who is honoured in Judaism, Christianity and Islam. That\'s why it spread so widely.',
      'Davy, Davie and the Welsh Dai are older nicknames. Dave is now the most common one, and some people are given Dave as their full name.',
    ],
    body: `
<p><strong>Dave is short for David, and David is a Hebrew name that is usually translated as "beloved".</strong> That's the answer most name dictionaries give, and it's the one the Society prefers, for obvious reasons. The fuller story involves a shepherd who became a king, a Welsh saint, a Scottish king, a Georgian king and roughly 3.7 million American baby boys.</p>

<h2>Is Dave short for David?</h2>
<p><strong>Yes. Dave is short for David.</strong> It's the most common nickname for David in English, alongside the older Davy and Davie and the Welsh Dai. So Dave and David are the same name: David is the full form, and Dave is what most Davids get called by their friends, their colleagues and anyone who has known them for longer than ten minutes.</p>
<p>A few people are given Dave as their full name, with no David behind it. They're rarer than you might think; more on them <a href="#dave-full-name">below</a>.</p>

<h2>Where does the name David come from?</h2>
<p>David comes from the Hebrew <i>Dawid</i> (דָּוִד). The usual explanation links it to the Hebrew word <i>dod</i>, which can mean "beloved" or "friend", and in some contexts "uncle". Scholars still debate the exact origin, as they do for most names this old. But "beloved" is the meaning that stuck, and it's the one you'll find in almost every baby-name book.</p>

<h2>Who was the first David?</h2>
<!-- figure:kingDavid -->
<p>The first famous David, and the reason anyone is called David at all, is <strong><a href="https://en.wikipedia.org/wiki/David">King David of Israel</a></strong>. In the Hebrew Bible he starts out as a shepherd boy. He beats the giant Goliath with a sling and a single stone, becomes king after Saul, and is remembered as a musician and the traditional author of many of the Psalms.</p>
<p>King David matters to three major religions. In Judaism he is the great king of Israel. In Christianity he is an ancestor of Jesus. In Islam he is the prophet <strong><a href="https://en.wikipedia.org/wiki/David_in_Islam">Dawud</a></strong>, to whom the Psalms (the <i>Zabur</i>) were revealed. That shared respect is a large part of why the name travelled so far.</p>

<h2>How did David become so common?</h2>
<p>The name spread across Europe with Christianity, and a few famous bearers helped it along:</p>
<ul>
  <li><strong>Saint David (Dewi Sant)</strong>, a 6th-century bishop who became the patron saint of Wales. That's why David, Dafydd and Dewi are so common in Wales. See our <a href="/blog/st-davids-day/">guide to St David's Day</a>.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_I_of_Scotland">King David I of Scotland</a></strong>, who reigned from 1124 to 1153, made the name royal in Scotland.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_IV_of_Georgia">King David IV of Georgia</a></strong>, known as "the Builder", is a national hero in Georgia, where the name is spelled Davit.</li>
</ul>
<p>By the 20th century David was one of the most common boys' names in the English-speaking world. In the United States it was <a href="/blog/how-popular-is-the-name-david/">the number one boys' name in 1960</a>.</p>

<h2>When did David become Dave?</h2>
<p>Common names collect nicknames, and David has collected several. <strong>Davy</strong> and <strong>Davie</strong> are the older ones; think of the frontiersman <a href="https://en.wikipedia.org/wiki/Davy_Crockett">Davy Crockett</a>, born in 1786. In Wales the traditional short form is <strong>Dai</strong>. <strong>Dave</strong> is the one most people use today, and it's the version on most office name badges. Every short form is in <a href="/blog/nicknames-for-david/">nicknames for David</a>. For the Daves who made the name famous, see <a href="/blog/famous-daves/">famous Daves</a>.</p>

<h2 id="dave-full-name">Is Dave a real name or just a nickname?</h2>
<p>Both. Most Daves are Davids on their birth certificate, but some parents register Dave as the full name. The name-statistics site <a href="https://forebears.io/forenames/dave">Forebears</a> estimates that about 308,000 people worldwide have Dave as their actual given name, most of them in the US and Canada. That's a small club next to the roughly 13 million Davids (see <a href="/blog/how-popular-is-the-name-david/#how-many-davids">how many Davids there are</a>). Either way, the Society's position is clear: if you answer to Dave, you are a Dave. Article 2 of the <a href="/#bylaws">bylaws</a> covers Davids who insist on being called David.</p>

<h2>What is the female version of David?</h2>
<p>The best-known feminine forms are <strong>Davina</strong>, which is especially common in Scotland, and the rarer <strong>Davida</strong>. Many women are simply called Dave too. The Society welcomes all Daves.</p>

<h2>What is David in other languages?</h2>
<p>The name has a version almost everywhere: Dafydd in Welsh, Davide in Italian, Dawid in Polish, Dawud in Arabic, Kawika in Hawaiian, and many more. We've collected them in <a href="/blog/david-in-other-languages/">David in other languages</a>.</p>
`,
    faqs: [
      { q: 'What does the name Dave mean?', a: 'Dave is short for David, a Hebrew name (Dawid) that is usually translated as "beloved".' },
      { q: 'Is Dave short for David?', a: 'Yes. Dave is the most common short form of David. Older short forms include Davy, Davie and the Welsh Dai. Some people are given Dave as their full legal name.' },
      { q: 'Are Dave and David the same name?', a: 'Yes. David is the full name and Dave is its most common short form, so a Dave is usually a David. About 308,000 people worldwide have Dave itself as their given name.' },
      { q: 'What is Dave\'s full name?', a: 'Usually David. Dave is a nickname for David, though a minority of Daves have Dave as their full legal name.' },
      { q: 'What is the origin of the name David?', a: 'David comes from Hebrew and from King David of Israel. He is honoured in Judaism, Christianity and Islam, which helped the name spread around the world.' },
      { q: 'What is the female version of David?', a: 'Davina, which is especially common in Scotland, and Davida are the best-known feminine forms of David.' },
    ],
    sources: [
      ['David, Wikipedia', 'https://en.wikipedia.org/wiki/David'],
      ['David (name), Wikipedia', 'https://en.wikipedia.org/wiki/David_(name)'],
      ['Popular Baby Names, U.S. Social Security Administration', 'https://www.ssa.gov/oact/babynames/'],
      ['Dave, Forebears', 'https://forebears.io/forenames/dave'],
    ],
  },

  {
    slug: 'how-popular-is-the-name-david',
    title: 'How many Davids are there in the world? The name David in numbers',
    description: 'About 13.4 million people worldwide are called David, making it the 13th most common first name on Earth. Plus a century of US data: number one in 1960, 31st in 2024.',
    date: '2026-10-26',
    updated: '2026-11-02',
    dek: 'The data behind the feeling that there was a Dave in every classroom. There was.',
    takeaways: [
      'About 13.4 million people in the world are called David, according to the name-statistics site Forebears. That makes it the 13th most common first name on Earth, before you count Dafydds, Davides and Dawids.',
      'The US has the most Davids, about 4.6 million, followed by England with about 1.2 million.',
      'About 3.7 million boys named David were born in the US between 1880 and 2025, according to Social Security records.',
      'The peak decade was the 1950s, with about 770,000 Davids. The peak year was 1955, with about 86,000.',
      'David was the number one boys\' name in the US in 1960. In 2024 it ranked 31st, with about 7,300 births.',
    ],
    body: `
<p><strong>About 13.4 million people in the world are called David</strong>, which makes it the 13th most common first name on the planet. In the US alone, about 3.7 million boys named David have been born since records began in 1880. The name peaked in the 1950s, briefly took the top spot in 1960, and is still in the top 40 today.</p>

<h2 id="how-many-davids">How many Davids are there in the world?</h2>
<p>Nobody runs a global register of Daves (the Society is working on it), but the best estimate comes from <a href="https://forebears.io/forenames/david">Forebears</a>, which counts first names across a database of more than four billion people. Its figure is <strong>about 13.4 million Davids worldwide</strong>, ranking David 13th among all the first names in the world.</p>
<table>
  <caption>Countries with the most people called David (Forebears, 2014 data)</caption>
  <thead><tr><th scope="col">Country</th><th scope="col">People called David</th></tr></thead>
  <tbody>
    <tr><td>United States</td><td>4.6 million</td></tr>
    <tr><td>England</td><td>1.2 million</td></tr>
    <tr><td>Mexico</td><td>474,000</td></tr>
    <tr><td>Nigeria</td><td>465,000</td></tr>
    <tr><td>France</td><td>435,000</td></tr>
    <tr><td>Canada</td><td>405,000</td></tr>
    <tr><td>Spain</td><td>400,000</td></tr>
    <tr><td>Uganda</td><td>377,000</td></tr>
    <tr><td>Kenya</td><td>356,000</td></tr>
    <tr><td>DR Congo</td><td>279,000</td></tr>
  </tbody>
</table>
<p>That 13.4 million counts only the spelling David. It leaves out the Dafydds, Davides, Dawids, Davits and Dawuds (see <a href="/blog/david-in-other-languages/">David in other languages</a>), so the real number of Daves in spirit is higher still.</p>

<h2>How many Daves are there?</h2>
<p>If you mean people whose given name is literally Dave, not David, there are far fewer: Forebears puts it at <strong>about 308,000</strong> worldwide, mostly in the US, Canada and the Philippines. Most Daves are Davids on paper; see <a href="/blog/what-does-the-name-dave-mean/">is Dave short for David?</a></p>

<h2>How many Davids are there in the US?</h2>
<p>Forebears counted about 4.6 million Davids in the US. A different method gives a lower figure for those still alive: <a href="https://howmanyofme.org/first-names/david/">HowManyOfMe</a> takes the Social Security birth records and adjusts for life expectancy, and estimates about <strong>2.8 million living Americans named David</strong>, or roughly 1 in 120 people. The two figures measure different things and come from different years, so treat both as estimates.</p>

<!-- chart -->

<h2>When was David most popular?</h2>
<p>The 1950s were peak Dave. About <strong>770,000</strong> Davids were born in the US that decade, and the 1960s were barely behind with about 734,000. The single busiest year was <strong>1955</strong>, with about 86,000 baby Davids.</p>
<p>That means if you went to school in the 1960s or 70s, there was a good chance of more than one David in your class. This is where Article 5 of the <a href="/#bylaws">bylaws</a>, the "Other Dave" rule, comes from.</p>

<h2>Was David ever the number one name?</h2>
<p>Yes. In <strong>1960</strong>, David was the most popular name for baby boys in the United States, with 85,929 births, according to the <a href="https://www.ssa.gov/oact/babynames/">Social Security Administration's baby name data</a>. It narrowly beat Michael, which held the top spot for almost every year from the mid-1950s to the late 1990s. For one year, the Daves won.</p>

<h2>How popular is David now?</h2>
<p>David is less dominant than it was, but it's far from rare. In 2024 it ranked <strong>31st</strong> among US boys' names, with about 7,300 births. That's roughly a twelfth of its 1955 peak, but it's still more Davids every year than most names manage in a decade. You can look up the year-by-year figures on <a href="https://namealmanac.com/name/david">Name Almanac</a>.</p>
<p>Which means there are a lot of Davids born in the 1950s and 60s with a birthday coming up. Our <a href="/blog/gifts-for-daves/">gift guide for Daves</a> can help, and so can a <a href="/gift">Society gift membership</a>.</p>

<h2>Why did David become less popular?</h2>
<p>David didn't fall out of favour so much as the field got bigger. American parents now choose from a much wider range of names than they did in the 1950s, so even the top names have a smaller share of babies than they used to. David has held up better than many names from its era, and it has stayed in the top 50 for decades.</p>
`,
    faqs: [
      { q: 'How many people are called David in the world?', a: 'About 13.4 million people worldwide are called David, according to Forebears, making it the 13th most common first name in the world. That excludes other spellings such as Dafydd, Davide and Dawid.' },
      { q: 'How many Daves are there in the world?', a: 'About 308,000 people have Dave as their actual given name, according to Forebears. Most Daves are Davids on paper, and there are about 13.4 million Davids worldwide.' },
      { q: 'Which country has the most Davids?', a: 'The United States, with about 4.6 million people called David, followed by England with about 1.2 million (Forebears, 2014 data).' },
      { q: 'How popular is the name David?', a: 'David ranked 31st among US boys\' names in 2024, with about 7,300 births. It is one of the most-used boys\' names in American history, with about 3.7 million born since 1880.' },
      { q: 'When was the name David most popular?', a: 'David peaked in the 1950s, with about 770,000 US births in that decade. The single peak year was 1955, and David was the number one boys\' name in 1960.' },
      { q: 'Was David ever the most popular boys\' name?', a: 'Yes. David was the most popular name for baby boys in the United States in 1960, with 85,929 births, just ahead of Michael.' },
    ],
    sources: [
      ['Popular Baby Names, U.S. Social Security Administration', 'https://www.ssa.gov/oact/babynames/'],
      ['David, Name Almanac (SSA data by year)', 'https://namealmanac.com/name/david'],
      ['David, Forebears (worldwide first-name counts)', 'https://forebears.io/forenames/david'],
      ['Dave, Forebears', 'https://forebears.io/forenames/dave'],
      ['David, HowManyOfMe (living US estimate)', 'https://howmanyofme.org/first-names/david/'],
    ],
  },

  {
    slug: 'famous-daves',
    cta: 'gift', // readers are mostly fans and gift-buyers, not Daves
    title: 'Famous Davids: 20 famous people named David and Dave',
    description: 'Famous people named David, from David Bowie, David Attenborough and David Beckham to Dave Grohl and Michelangelo\'s statue, in music, TV, film, sport and history.',
    date: '2026-10-26',
    updated: '2026-12-07',
    dek: 'A roll of honour. None of these Daves are members of the Society, and none have endorsed it. We remain hopeful.',
    takeaways: [
      'Some of the best-known Daves are David Bowie, David Attenborough, Dave Grohl, David Beckham, David Hockney and David Letterman.',
      'Two famous Davids changed their surnames to avoid a clash and kept the David: Bowie (born David Jones) and David Tennant (born David McDonald).',
      'The most famous Dave of all is arguably a statue: Michelangelo\'s David in Florence, carved between 1501 and 1504.',
    ],
    body: `
<p>There are so many famous Daves (about 3.7 million Davids have been born in the US alone; <a href="/blog/how-popular-is-the-name-david/">here are the numbers</a>) that any list will leave someone out. If yours is missing, it's not personal; it's a numbers problem. Here are the Daves we think every Dave should know, grouped by what they're famous for.</p>

<h2>Famous Daves in music</h2>
<ul>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_Bowie">David Bowie</a></strong> (1947–2016) was born David Robert Jones. He changed his surname to avoid confusion with Davy Jones of the Monkees, which makes him the rare Dave with too many Daves around him.</li>
  <li><strong>Dave Grohl</strong> drummed for Nirvana, then founded Foo Fighters. He recorded the band's first album in about a week in 1994, playing almost every instrument himself.</li>
  <li><strong>David Byrne</strong> was the frontman of Talking Heads and is famous for the very big suit.</li>
  <li><strong>David Gilmour</strong> is the guitarist and singer of Pink Floyd.</li>
  <li><strong>Dave Brubeck</strong> (1920–2012) was the jazz pianist whose 1959 album <i>Time Out</i> includes "Take Five".</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/Dave_(rapper)">Dave</a></strong> is the British rapper whose debut album <i>Psychodrama</i> won the Mercury Prize in 2019. He's one of the few people famous enough to be known simply as Dave.</li>
</ul>

<h2>Famous Daves on TV and film</h2>
<ul>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_Attenborough">David Attenborough</a></strong> has presented nature programmes since <i>Zoo Quest</i> in 1954, including <i>Life on Earth</i>, <i>Planet Earth</i> and <i>Blue Planet</i>.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_Tennant">David Tennant</a></strong> was born David McDonald and took his stage name from Neil Tennant of the Pet Shop Boys. He's best known as the Tenth Doctor in <i>Doctor Who</i>.</li>
  <li><strong>David Letterman</strong> hosted <i>Late Show with David Letterman</i> from 1993 to 2015.</li>
  <li><strong>Dave Chappelle</strong> is the comedian behind <i>Chappelle's Show</i>, which started in 2003.</li>
  <li><strong>David Lynch</strong> (1946–2025) was the director of <i>Twin Peaks</i> and <i>Mulholland Drive</i>.</li>
  <li><strong>David Schwimmer</strong> played Ross Geller in <i>Friends</i>.</li>
</ul>

<h2>Famous Daves in art and sport</h2>
<ul>
  <li><strong><a href="https://en.wikipedia.org/wiki/David_Hockney">David Hockney</a></strong> is one of Britain's most celebrated painters, known for his California swimming pools.</li>
  <li><strong>David Beckham</strong> is the footballer whose free kicks gave the 2002 film <i>Bend It Like Beckham</i> its title.</li>
</ul>
<!-- gift-nudge -->
<p>Buying for a Dave who loves any of these? Our <a href="/blog/gifts-for-daves/">gift guide for Daves</a> has a section for music Daves, nature Daves and culture Daves.</p>

<h2>Famous Daves in history</h2>
<ul>
  <li><strong>King David of Israel</strong> is the original Dave, who beat Goliath with a sling. See <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>.</li>
  <li><strong>Saint David</strong> is the patron saint of Wales, celebrated on 1 March. See our <a href="/blog/st-davids-day/">guide to St David's Day</a>.</li>
  <li><strong>Davy Crockett</strong> (1786–1836) was an American frontiersman and congressman, and proof that Davy was a popular nickname long before Dave.</li>
</ul>

<h2>Famous fictional Daves</h2>
<ul>
  <li><strong>Dave Bowman</strong> is the astronaut in <a href="https://en.wikipedia.org/wiki/2001:_A_Space_Odyssey_(film)"><i>2001: A Space Odyssey</i></a> (1968), on the receiving end of the most famous line ever said to a Dave: "I'm sorry, Dave. I'm afraid I can't do that."</li>
  <li><strong>Dave Lister</strong> is the last human alive in the sitcom <i>Red Dwarf</i>, which began in 1988.</li>
  <li><strong>Dave Kovic</strong> is the ordinary man who stands in for the US President in the film <i>Dave</i> (1993).</li>
</ul>

<h2>The most famous Dave of all</h2>
<!-- figure:michelangelo -->
<p>Our vote goes to a statue. <strong><a href="https://en.wikipedia.org/wiki/David_(Michelangelo)">Michelangelo's David</a></strong> was carved from a single block of marble between 1501 and 1504. It's 5.17 metres tall, stands in the <a href="https://www.galleriaaccademiafirenze.it/en/">Galleria dell'Accademia</a> in Florence, and is seen by more than a million people a year. It's the tallest Dave on record, and also the least dressed.</p>

<h2>Honourable mention: Larry David</h2>
<p>The co-creator of <i>Seinfeld</i> and star of <i>Curb Your Enthusiasm</i> is technically not a Dave, because David is his surname. Under Article 4 of the <a href="/#bylaws">bylaws</a> he has observer status, pending a full hearing.</p>
`,
    faqs: [
      { q: 'Who is the most famous person called Dave?', a: 'It depends who you ask, but David Bowie, David Attenborough, David Beckham and Dave Grohl are among the most famous. The most famous Dave of all may be Michelangelo\'s statue of David in Florence.' },
      { q: 'Which famous Davids changed their names?', a: 'David Bowie was born David Jones and changed his surname to avoid confusion with Davy Jones of the Monkees. David Tennant was born David McDonald. Both kept the David.' },
      { q: 'Who said "I\'m sorry, Dave, I\'m afraid I can\'t do that"?', a: 'HAL 9000, the computer in the 1968 film 2001: A Space Odyssey, says it to the astronaut Dave Bowman.' },
    ],
    sources: [
      ['David Bowie, Wikipedia', 'https://en.wikipedia.org/wiki/David_Bowie'],
      ['David Tennant, Wikipedia', 'https://en.wikipedia.org/wiki/David_Tennant'],
      ['Foo Fighters (album), Wikipedia', 'https://en.wikipedia.org/wiki/Foo_Fighters_(album)'],
      ['David (Michelangelo), Wikipedia', 'https://en.wikipedia.org/wiki/David_(Michelangelo)'],
    ],
  },

  {
    slug: 'david-in-other-languages',
    title: 'David in Welsh is Dafydd: David in other languages, from Dewi to Dawud',
    description: 'David in Welsh is Dafydd (said "DAH-vith"), or Dewi for Saint David, and Dai for short. Plus David in Scottish Gaelic, Italian, Polish, Arabic, Hawaiian and more.',
    date: '2026-10-26',
    updated: '2026-11-02',
    dek: 'Wherever you go, there is a Dave. He just spells it differently.',
    takeaways: [
      'David in Welsh is Dafydd, pronounced roughly "DAH-vith". Dewi is the form used for Saint David (Dewi Sant), and Dai is the usual short form.',
      'David has a local form in almost every language: Dàibhidh (Scottish Gaelic), Davide (Italian), Dawid (Polish), Davit (Georgian, Armenian), Dawud (Arabic), Kawika (Hawaiian).',
      'The name travelled so widely because King David is honoured in Judaism, Christianity and Islam.',
    ],
    body: `
<p><strong>David is one of the most international names there is.</strong> King David is honoured in Judaism, Christianity and Islam (more on that in <a href="/blog/what-does-the-name-dave-mean/">what the name Dave means</a>), so the name has a local form in almost every language those traditions reached. Here's how to say Dave around the world.</p>

<h2 id="welsh">What is David in Welsh?</h2>
<p><strong>David in Welsh is Dafydd.</strong> It's pronounced roughly <strong>"DAH-vith"</strong>, because Welsh spelling works differently from English: a single <i>f</i> is said like an English "v", and <i>dd</i> is the "th" sound in "this". So Dafydd is not "Daff-id", whatever your satnav says.</p>
<p>Welsh has two more forms you'll meet:</p>
<ul>
  <li><strong>Dewi</strong> (said "DEH-wee") is an older Welsh form, and the one used for the patron saint: Saint David is <strong>Dewi Sant</strong>, and St David's Day is <i>Dydd Gŵyl Dewi</i>. See our <a href="/blog/st-davids-day/">guide to St David's Day</a>.</li>
  <li><strong>Dai</strong> (said like "dye") is the everyday short form, the Welsh equivalent of Dave.</li>
</ul>
<p>Wales takes the name seriously. Famous Welsh Dafydds include the 14th-century poet <a href="https://en.wikipedia.org/wiki/Dafydd_ap_Gwilym">Dafydd ap Gwilym</a>, often called the greatest poet in the Welsh language; <a href="https://en.wikipedia.org/wiki/Dafydd_ap_Gruffydd">Dafydd ap Gruffudd</a>, the last native Prince of Wales, who died in 1283; and the folk singer <a href="https://en.wikipedia.org/wiki/Dafydd_Iwan">Dafydd Iwan</a>, whose "Yma o Hyd" became an anthem for Wales football fans.</p>

<h2>David in the languages of Britain and Ireland</h2>
<table>
  <thead><tr><th scope="col">Language</th><th scope="col">Form</th><th scope="col">Notes</th></tr></thead>
  <tbody>
    <tr><td>Welsh</td><td>Dafydd, Dewi</td><td>Saint David is Dewi Sant (see <a href="/blog/st-davids-day/">St David's Day</a>). Dai is a common short form.</td></tr>
    <tr><td>Scottish Gaelic</td><td>Dàibhidh</td><td>Davina is the well-known Scottish feminine form.</td></tr>
    <tr><td>Irish</td><td>Dáibhí</td><td></td></tr>
  </tbody>
</table>

<h2>David in European languages</h2>
<table>
  <thead><tr><th scope="col">Language</th><th scope="col">Form</th></tr></thead>
  <tbody>
    <tr><td>Italian</td><td>Davide</td></tr>
    <tr><td>French, Spanish, German, Dutch, Czech</td><td>David (pronounced differently in each)</td></tr>
    <tr><td>Portuguese (Brazil)</td><td>Davi</td></tr>
    <tr><td>Polish</td><td>Dawid</td></tr>
    <tr><td>Hungarian</td><td>Dávid</td></tr>
    <tr><td>Icelandic</td><td>Davíð</td></tr>
    <tr><td>Finnish</td><td>Taavetti</td></tr>
    <tr><td>Greek</td><td>Δαβίδ (Davíd)</td></tr>
    <tr><td>Russian</td><td>Давид (David)</td></tr>
  </tbody>
</table>

<h2>David in Hebrew, Arabic and Yiddish</h2>
<table>
  <thead><tr><th scope="col">Language</th><th scope="col">Form</th><th scope="col">Notes</th></tr></thead>
  <tbody>
    <tr><td>Hebrew</td><td>דָּוִד (David)</td><td>The original. Usually translated as "beloved".</td></tr>
    <tr><td>Arabic</td><td>داود (Dawud, Daoud)</td><td>In Islam, Dawud is a prophet and king.</td></tr>
    <tr><td>Yiddish</td><td>Dovid</td><td></td></tr>
  </tbody>
</table>

<h2>David in the Caucasus</h2>
<p>In <strong>Georgian</strong> and <strong>Armenian</strong> the name is <strong>Davit</strong>. In Georgia it carries special weight because of <a href="https://en.wikipedia.org/wiki/David_IV_of_Georgia">King David IV, "the Builder"</a>, one of the country's great national heroes.</p>
<!-- figure:davidBuilder -->

<h2>David in Hawaiian</h2>
<p>In Hawaiian, David becomes <strong>Kawika</strong>. <a href="https://en.wikipedia.org/wiki/Hawaiian_language">Hawaiian</a> has fewer consonants than English, so names get adapted: D becomes K, and v becomes w. It's possibly the most fun way to be a Dave.</p>

<h2>Which version of Dave are you?</h2>
<p>Under Article 1 of the <a href="/#bylaws">Society's bylaws</a>, Daves, Davids, Davys, Daveys, Dais and Dafydds are all full members. We've taken the liberty of extending that to every form on this page. Kawikas, welcome.</p>
`,
    faqs: [
      { q: 'What is David in Welsh?', a: 'David is Dafydd in Welsh, pronounced roughly "DAH-vith". Dewi is the form used for Saint David (Dewi Sant), and Dai is a common short form.' },
      { q: 'How do you pronounce Dafydd?', a: 'Roughly "DAH-vith". In Welsh a single f sounds like an English v, and dd sounds like the "th" in "this".' },
      { q: 'Is David a Welsh name?', a: 'David comes from Hebrew, but it has been a Welsh favourite for centuries because Saint David (Dewi Sant) is the patron saint of Wales. The Welsh forms are Dafydd, Dewi and Dai.' },
      { q: 'What is David in Arabic?', a: 'David is Dawud (also written Daoud) in Arabic, داود. In Islam, Dawud is honoured as a prophet and king.' },
      { q: 'What is David in Hawaiian?', a: 'David is Kawika in Hawaiian.' },
      { q: 'What is David in Italian?', a: 'David is Davide in Italian.' },
    ],
    sources: [
      ['David (name), Wikipedia', 'https://en.wikipedia.org/wiki/David_(name)'],
      ['David IV of Georgia, Wikipedia', 'https://en.wikipedia.org/wiki/David_IV_of_Georgia'],
      ['Dafydd, Wikipedia', 'https://en.wikipedia.org/wiki/Dafydd'],
      ['Welsh orthography, Wikipedia', 'https://en.wikipedia.org/wiki/Welsh_orthography'],
    ],
  },

  {
    slug: 'st-davids-day',
    cta: 'gift', // readers are mostly fans and gift-buyers, not Daves
    title: 'When is St David\'s Day 2027? Monday 1 March, plus 10 facts about Saint David',
    description: 'St David\'s Day is on 1 March every year; in 2027 that\'s a Monday. What the day is, 10 facts about Saint David, why the Welsh wear daffodils and leeks, and how to celebrate.',
    date: '2026-10-26',
    updated: '2026-11-02',
    dek: 'The one day a year officially about a Dave. It\'s not a bank holiday. Yet.',
    takeaways: [
      'St David\'s Day (Dydd Gŵyl Dewi) is on 1 March every year. In 2027 it falls on a Monday. It celebrates Saint David, the patron saint of Wales.',
      'Saint David was a 6th-century Welsh bishop, traditionally said to have died in 589. His best-known teaching is "Do the little things" (Gwnewch y pethau bychain).',
      'The symbols of the day are the daffodil and the leek. It is not a public holiday, although there have been calls to make it one.',
    ],
    body: `
<p><strong>St David's Day is celebrated on 1 March each year, in honour of Saint David, the patron saint of Wales.</strong> In Welsh it's <i>Dydd Gŵyl Dewi</i>. For Daves everywhere, it's the closest thing to a name day you'll get, and the Society encourages you to take full advantage.</p>

<h2>When is St David's Day 2027?</h2>
<p><strong>St David's Day 2027 is on Monday 1 March.</strong> The date never moves: it's always 1 March, the day Saint David is traditionally said to have died. Because it isn't a bank holiday, most of the parades and school events happen on the day itself, or on the nearest weekend when 1 March falls midweek.</p>
<table>
  <caption>St David's Day in the next few years</caption>
  <thead><tr><th scope="col">Year</th><th scope="col">Date</th></tr></thead>
  <tbody>
    <tr><td>2027</td><td>Monday 1 March</td></tr>
    <tr><td>2028</td><td>Wednesday 1 March</td></tr>
    <tr><td>2029</td><td>Thursday 1 March</td></tr>
  </tbody>
</table>

<h2>What is St David's Day?</h2>
<p>It's the national day of Wales, the feast day of its patron saint. It's the Welsh equivalent of St Patrick's Day in Ireland or St Andrew's Day in Scotland, though noticeably less green-beer-based. People wear daffodils or leeks, children dress up in traditional Welsh costume, and towns hold parades and concerts. More on all of that below.</p>

<h2>Who was Saint David?</h2>
<p><a href="https://en.wikipedia.org/wiki/Saint_David">Saint David</a>, or <strong>Dewi Sant</strong> in Welsh, was a bishop who lived in the 6th century. He founded a monastery in the far west of Wales, where <a href="https://www.stdavidscathedral.org.uk/">St Davids Cathedral</a> now stands, and traditionally he died on 1 March 589. His community was famous for its strict, simple life: hard work and plain food.</p>
<p>The place named after him, <strong>St Davids</strong> in Pembrokeshire, has city status thanks to its cathedral. With fewer than 2,000 residents, it's the smallest city in the UK.</p>
<!-- figure:cathedral -->

<h2>10 facts about Saint David</h2>
<ol>
  <li><strong>His Welsh name is Dewi Sant.</strong> Dewi is an old Welsh form of David; see <a href="/blog/david-in-other-languages/#welsh">David in Welsh</a>.</li>
  <li><strong>His mother is a saint too.</strong> Tradition says he was the son of Saint Non, and the ruins of St Non's Chapel stand on the cliffs near St Davids.</li>
  <li><strong>Nobody is sure where he was born.</strong> Tradition points to the coast near St Davids or somewhere in Ceredigion.</li>
  <li><strong>He died on 1 March</strong>, which is why St David's Day falls then. The year is usually given as 589, sometimes 601.</li>
  <li><strong>The ground rose under him.</strong> Legend says that while he preached at Llanddewi Brefi, the ground he stood on rose into a small hill so the crowd could see and hear him. The village and its church are on it.</li>
  <li><strong>His emblem is a dove</strong>, after a white dove that was said to settle on his shoulder during that same sermon.</li>
  <li><strong>His monks drank only water.</strong> His rule was famously strict: bread, salt and herbs to eat, water to drink, no meat and no beer. His followers were nicknamed the "watermen". The Society does not follow this part of his teaching.</li>
  <li><strong>The Pope made it official around 1120</strong>, when Pope Callixtus II recognised him as a saint.</li>
  <li><strong>He's buried in St Davids Cathedral</strong>, whose shrine to him drew pilgrims for centuries. A new shrine was built in 1275.</li>
  <li><strong>His last words are still quoted</strong>: "Do the little things". More on that next.</li>
</ol>

<h2>What does "do the little things" mean?</h2>
<p>Saint David's best-remembered words come from his last sermon. Translations vary, but tradition records them roughly as: "Be joyful, keep the faith, and do the little things that you have seen me do." In Welsh, <i>Gwnewch y pethau bychain</i> ("Do the little things") is still a well-known saying. It's good advice for anyone, and a reasonable motto for a Dave.</p>

<h2>Why do people wear daffodils and leeks on St David's Day?</h2>
<p>The <strong>leek</strong> is the older symbol. Legend says Saint David told Welsh soldiers to wear leeks in their caps during a battle with the Saxons, so they could tell friend from foe. Whether that happened is another matter, but the leek has been a Welsh emblem for centuries.</p>
<p>The <strong>daffodil</strong> became popular later, possibly helped by a coincidence of language: the Welsh for leek is <i>cenhinen</i>, and the Welsh for daffodil is <i>cenhinen Pedr</i>. Daffodils also bloom around 1 March, and they're nicer to pin on a jumper.</p>
<!-- figure:daffodils -->

<h2>How is St David's Day celebrated?</h2>
<ul>
  <li><strong>Wearing a daffodil or a leek.</strong> We recommend the daffodil if you're going to be indoors.</li>
  <li><strong>Children in traditional Welsh dress</strong> at school, and school concerts called <a href="https://en.wikipedia.org/wiki/Eisteddfod"><i>eisteddfodau</i></a>.</li>
  <li><strong>Parades</strong>, including a national parade in Cardiff.</li>
  <li><strong>Food:</strong> <a href="https://en.wikipedia.org/wiki/Cawl">cawl</a>, a Welsh lamb and vegetable stew, and <a href="https://en.wikipedia.org/wiki/Welsh_cake">Welsh cakes</a>.</li>
</ul>

<h2>Is St David's Day a bank holiday?</h2>
<p>No. St David's Day is not a public holiday in Wales or anywhere else in the UK, although there have been regular calls to make it one. The Society of Daves supports these calls, for reasons that are entirely selfless.</p>

<h2>How should a Dave celebrate St David's Day?</h2>
<p>We suggest:</p>
<ol>
  <li>Wear a daffodil, and tell anyone who asks that it's your day.</li>
  <li>Eat a Welsh cake.</li>
  <li>Do one little thing, as Saint David would have wanted.</li>
  <li>Send a Dave you know a message. There's always one.</li>
</ol>
<p>Looking for a present? See our <a href="/blog/st-davids-day-gifts/">18 St David's Day gift ideas</a>, or the <a href="/blog/gifts-for-daves/">gift guide for Daves</a>. A <a href="/gift">Society gift membership</a> can be scheduled to arrive on 1 March. Curious what Saint David is called in other languages? See <a href="/blog/david-in-other-languages/">David in other languages</a>.</p>
`,
    faqs: [
      { q: 'When is St David\'s Day?', a: 'St David\'s Day is on 1 March every year. In 2027 it falls on a Monday.' },
      { q: 'What is St David\'s Day?', a: 'The national day of Wales and the feast day of its patron saint, Saint David (Dewi Sant). People wear daffodils or leeks, and there are parades, school concerts and traditional Welsh food.' },
      { q: 'Why is St David\'s Day on 1 March?', a: 'Saint David is traditionally said to have died on 1 March, usually given as the year 589.' },
      { q: 'Is St David\'s Day a bank holiday?', a: 'No. St David\'s Day is not a public holiday in Wales or the rest of the UK, although there have been calls to make it one.' },
      { q: 'Why do people wear daffodils on St David\'s Day?', a: 'The daffodil and the leek are both national symbols of Wales. The leek is the older emblem, linked to a legend about Saint David. The daffodil became popular later, and the Welsh words for the two plants are similar: cenhinen (leek) and cenhinen Pedr (daffodil).' },
      { q: 'What did Saint David say?', a: 'His best-known teaching, from his last sermon, is "Do the little things" (in Welsh, Gwnewch y pethau bychain).' },
    ],
    sources: [
      ['Saint David, Wikipedia', 'https://en.wikipedia.org/wiki/Saint_David'],
      ['Saint David\'s Day, Wikipedia', 'https://en.wikipedia.org/wiki/Saint_David%27s_Day'],
      ['St Davids, Wikipedia', 'https://en.wikipedia.org/wiki/St_Davids'],
    ],
  },

  {
    slug: 'st-davids-day-gifts',
    cta: 'gift', // readers are buying for someone else
    title: 'St David\'s Day gifts: 18 ideas for 1 March, for any Dave or David',
    description: 'St David\'s Day gift ideas for Monday 1 March 2027: daffodils, Welsh cakes, a lovespoon, Welsh whisky, a weekend in St Davids and more, plus gifts for anyone called Dave or David.',
    date: '2026-12-11',
    updated: '2026-12-11',
    listSchema: true,
    dek: 'One day a year, the whole of Wales celebrates a Dave. Here is what to give him.',
    takeaways: [
      'St David\'s Day is on 1 March every year. In 2027 it falls on a Monday.',
      'Classic St David\'s Day gifts are Welsh: daffodils, Welsh cakes, bara brith, a carved lovespoon, a Welsh blanket or a bottle of Welsh whisky.',
      'For anyone called David, Dave or Dafydd, it\'s their name day in all but name. A gift that plays on the name, such as a Society of Daves gift membership booked for 1 March, lands well.',
      'Big gift-giving isn\'t a St David\'s Day tradition. A small, thoughtful present goes further than an expensive one.',
    ],
    body: `
<p><strong>The best St David's Day gifts are small and Welsh: a bunch of daffodils, a tin of Welsh cakes, a carved lovespoon or a bottle of Welsh whisky.</strong> St David's Day falls on 1 March every year (a Monday in 2027) and celebrates Saint David, the patron saint of Wales. It isn't a big present-giving day like Christmas. Most people mark it with daffodils, Welsh food and a parade, so a small gift feels generous rather than expected. And if the person you're buying for is called David, Dave, Dai or Dafydd, it's the one day a year a whole country celebrates their name. Here are 18 ideas, from the traditional to the slightly silly.</p>
<p class="gift-nudge"><strong>Buying for a Dave?</strong> A <a href="/gift">Society of Daves gift membership</a> can be booked to arrive by email on the morning of 1 March, with your message: The Dave Dispatch, a monthly newsletter about their own name. From $6, one payment, nothing renews.</p>

<h2>Daffodils and leeks</h2>
<p>The two symbols of Wales and of the day. Our <a href="/blog/st-davids-day/">guide to St David's Day</a> explains why.</p>
<ol>
  <li><strong>A bunch of daffodils.</strong> The simplest St David's Day gift there is, and in early March they're in every supermarket and florist.</li>
  <li><strong>Daffodil bulbs for next year.</strong> Plant them in the autumn and they'll flower around 1 March. It's a present that turns up again every spring.</li>
  <li><strong>A leek.</strong> The other national symbol. Wearing one is traditional. Giving one, beautifully wrapped, is funnier.</li>
</ol>
<!-- figure:daffodils -->

<h2>Welsh food and drink</h2>
<ol start="4">
  <li><strong><a href="https://en.wikipedia.org/wiki/Welsh_cake">Welsh cakes</a>.</strong> Griddle-cooked, dusted with sugar and eaten all year, but especially on 1 March. Bake a batch or buy a tin.</li>
  <li><strong><a href="https://en.wikipedia.org/wiki/Bara_brith">Bara brith</a>.</strong> A Welsh fruit loaf whose name means "speckled bread". Best sliced and buttered.</li>
  <li><strong>A Welsh cheese board.</strong> Start with <a href="https://en.wikipedia.org/wiki/Caerphilly_cheese">Caerphilly</a>, a crumbly cheese named after the town where it was first made, and add some Welsh butter and oatcakes.</li>
  <li><strong>A Welsh rarebit kit.</strong> Strong cheese, ale, mustard and good bread, with the recipe written on a card. It's cheese on toast, upgraded.</li>
  <li><strong>A bottle of Welsh whisky.</strong> <a href="https://en.wikipedia.org/wiki/Penderyn_distillery">Penderyn</a>, in the Brecon Beacons, is the best-known Welsh distillery.</li>
</ol>
<!-- figure:welshCakes -->

<h2>Something Welsh for the home</h2>
<ol start="9">
  <li><strong>A Welsh lovespoon.</strong> A <a href="https://en.wikipedia.org/wiki/Lovespoon">lovespoon</a> is a carved wooden spoon, traditionally given as a token of love, with each carved symbol carrying a meaning. It's the most traditional Welsh gift there is.</li>
  <li><strong>A Welsh blanket.</strong> Traditional woven wool blankets in bold patterns. They're warm, they last for decades, and they look good on the back of a sofa.</li>
  <li><strong>A Welsh flag for the window.</strong> Y Ddraig Goch, the red dragon. Every Dave deserves to fly one on 1 March.</li>
  <li><strong>A card or mug that says "Dydd Gŵyl Dewi Hapus".</strong> That's "Happy St David's Day" in Welsh. Practise saying it before you hand it over.</li>
  <li><strong>A copy of <a href="https://en.wikipedia.org/wiki/Mabinogion">the Mabinogion</a>.</strong> The great collection of medieval Welsh stories, full of kings, giants and magic. Plenty of modern translations are easy to read.</li>
</ol>

<h2>Experiences</h2>
<ol start="14">
  <li><strong>A weekend in St Davids, Pembrokeshire.</strong> The city is named after the saint, and <a href="https://www.stdavidscathedral.org.uk/">St Davids Cathedral</a> stands where his monastery was. It's the most on-brand short break a Dave can take.</li>
  <li><strong>A Wales rugby match.</strong> The <a href="https://en.wikipedia.org/wiki/Six_Nations_Championship">Six Nations</a> usually runs through February and March, so there's often a Wales game close to St David's Day. Tickets if you're feeling generous, snacks for the sofa if you're not.</li>
  <li><strong>A first step into Welsh.</strong> Free language apps such as Duolingo have a Welsh course. Pair it with a pocket phrasebook and the first lesson is a present.</li>
</ol>

<h2>Gifts for a David, Dave or Dafydd</h2>
<p>1 March is about Saint David, so anyone who shares his name gets a little extra. Our main <a href="/blog/gifts-for-daves/">gift guide for Daves</a> has 35 more ideas.</p>
<ol start="17">
  <li><strong>Something personalised in Welsh.</strong> A mug, print or badge with <strong>Dafydd</strong> or <strong>Dewi</strong>, the Welsh forms of David. Our guide to <a href="/blog/david-in-other-languages/">David in other languages</a> has the spellings.</li>
  <li><strong>A Society of Daves gift membership.</strong> Six months for $6 or a year for $12, paid once. Choose 1 March as the delivery date and we email it to them that morning with your message. Then The Dave Dispatch arrives every month, and nothing renews. <a href="/gift">Give a gift membership</a>.</li>
</ol>

<h2>Last-minute St David's Day gifts</h2>
<p>Forgot? Daffodils from the supermarket on the way home always count. If you want something that arrives in their inbox on the day, a <a href="/gift">Society gift membership</a> can be sent straight away, or booked for 1 March.</p>
`,
    faqs: [
      { q: 'When is St David\'s Day 2027?', a: 'St David\'s Day is on 1 March every year. In 2027 it falls on Monday 1 March.' },
      { q: 'Do people give gifts on St David\'s Day?', a: 'Not in a big way. Most people mark the day with daffodils, Welsh food, concerts and parades. A small gift, such as daffodils or Welsh cakes, is a thoughtful extra rather than an expectation.' },
      { q: 'What is a traditional Welsh gift?', a: 'A carved wooden lovespoon is the classic. Welsh blankets, Welsh cakes, bara brith and Welsh whisky are popular too.' },
      { q: 'How do you say Happy St David\'s Day in Welsh?', a: 'Dydd Gŵyl Dewi Hapus.' },
      { q: 'What can I give someone called David on St David\'s Day?', a: 'Something that plays on the name: a mug or print with Dafydd or Dewi on it, or a <a href="/gift">Society of Daves gift membership</a> booked to arrive on 1 March.' },
    ],
    sources: [
      ['Saint David\'s Day, Wikipedia', 'https://en.wikipedia.org/wiki/Saint_David%27s_Day'],
      ['Welsh cake, Wikipedia', 'https://en.wikipedia.org/wiki/Welsh_cake'],
      ['Bara brith, Wikipedia', 'https://en.wikipedia.org/wiki/Bara_brith'],
      ['Lovespoon, Wikipedia', 'https://en.wikipedia.org/wiki/Lovespoon'],
      ['Penderyn distillery, Wikipedia', 'https://en.wikipedia.org/wiki/Penderyn_distillery'],
      ['Mabinogion, Wikipedia', 'https://en.wikipedia.org/wiki/Mabinogion'],
    ],
  },
];
