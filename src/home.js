// Body of the home page. Run: node src/build-pages.js
const { wa, header, footer, visual, SERVICES } = require('./parts');
const chat = wa('Hello I Developer, I need help with: ');
const SHOTS = [
  ['jacket', 'lumina', 'LUMINA jacket store', 'An online store that picks the jacket for the weather. Shop, product, bag and checkout pages all work.', 'Move the slider to Murree and watch the jacket change.', 'Open the store', 1152, 2160, 'LUMINA store page with a temperature slider, a camel coat and a grid of jackets'],
  ['coding-night-19-4-2026', 'helphub', 'HelpHub AI', 'Students write what they are stuck on and see who can help. Started at SMIT Grand Coding Night 2026.', 'Type a problem in your own words and see who matches.', 'Open HelpHub', 1280, 1500, 'HelpHub AI page where a student writes a problem and sees people who can help'],
  ['Hackathon-2-28-2026', 'clinic', 'AI Clinic Manager', 'One screen for a clinic’s schedule, patients and prescriptions. Started at a hackathon in February 2026.', 'Open it as Reception and book a visit.', 'Open the clinic', 1280, 1100, 'AI Clinic Manager schedule with three doctors and the day’s patients'],
];
const FAQ = [
  ['What is I Developer?', 'I Developer is a digital agency run by Ibad Ahmed in Karachi, Pakistan. It offers website development, SEO, digital marketing, business and account handling, video editing and AI video.'],
  ['How much does a website cost?', 'A business website starts from Rs 8,000 at launch price. Online stores, logins and payment features cost more. Send us your idea and we will reply with the full price before any work starts.'],
  ['Can one agency handle my website, SEO and videos together?', 'Yes. You can take a single service or combine them. A common order is website first, then SEO, then videos that bring people to the site.'],
  ['Can you guarantee the top position on Google?', 'No one can honestly guarantee that, because Google decides the order. We do the work that improves your chances and show you how your pages are doing.'],
  ['Can you help my business appear in ChatGPT answers?', 'We can make your site readable to AI search, write clear answers to what customers ask, and keep your business details the same everywhere. ChatGPT chooses which sources it shows.'],
  ['Pakistan mein website kaun bana kar deta hai?', 'I Developer business website, online store aur web app banata hai. Apna idea WhatsApp par bhejein, kaam shuru hone se pehle aap ko price bata di jayegi.', 1],
  ['Kya aap video editing aur AI video bhi karte hain?', 'Ji haan. Reels, shorts aur lambi videos ki editing bhi hoti hai, aur AI se scenes, characters aur awaaz bhi banayi jati hai.', 1],
];
module.exports = priceTable => `<body>
<a class="skip" href="#main">Skip to content</a>
${header('', chat)}

<main id="main">
<section class="hero" data-kind="food">
  <div class="wrap opening">
    <div class="pitch">
      <h1>Watch your business go online</h1>
      <p>Type your name and see a sample at once. I Developer is a digital agency in Karachi for websites, SEO, marketing and video.</p>
      <form id="try">
        <label for="biz">Your business name</label>
        <input id="biz" maxlength="24" autocomplete="off" placeholder="Zaiqa Kitchen">
        <div class="kinds" role="group" aria-label="Type of business">
          <button type="button" data-k="food" aria-pressed="true">Food</button>
          <button type="button" data-k="shop" aria-pressed="false">Clothes</button>
          <button type="button" data-k="clinic" aria-pressed="false">Clinic</button>
          <button type="button" data-k="salon" aria-pressed="false">Salon</button>
          <button type="button" data-k="school" aria-pressed="false">School</button>
        </div>
        <a class="btn" id="want" href="${chat}" target="_blank" rel="noopener">Get this for my business</a>
      </form>
    </div>
    <div class="stage" aria-hidden="true">
      <div class="deep">
        <div class="win">
          <div class="chrome"><i></i><i></i><i></i><span data-t="name">Zaiqa Kitchen</span></div>
          <div class="site">
            <div class="snav"><b data-t="name">Zaiqa Kitchen</b><span data-t="n1">Menu</span><span data-t="n2">Find us</span></div>
            <img class="pic" data-pic="0" src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&h=620&fit=crop&q=75" alt="">
            <strong data-t="line">Hot karahi, made when you order</strong>
            <em data-t="act">Order on WhatsApp</em>
          </div>
        </div>
        <div class="reel"><img data-pic="1" src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&h=900&fit=crop&q=75" alt=""><b data-t="reel">Friday special is back</b><span data-t="name">Zaiqa Kitchen</span><u></u></div>
        <div class="found"><p><span data-t="q">karahi near me</span></p><b data-t="name">Zaiqa Kitchen</b><small data-t="desc">Fresh karahi, tikka and naan. See the menu and order.</small></div>
      </div>
    </div>
  </div>
</section>

<section id="services">
  <div class="wrap"><h2>One team for everything your business needs online</h2></div>
  <div class="deck wrap">
${SERVICES.map(([k, n, url, text, see], i) => `    <article class="card c-${k}" style="--i:${i}">
      <div>
        <h3>${n}</h3>
        <p>${text}</p>
        <p class="links">${url ? `<a class="btn" href="${url}">See ${n === 'SEO and Google ranking' ? 'SEO' : n === 'Websites' ? 'website' : n.toLowerCase().replace('ai ', 'AI ')} details</a>` : `<a class="btn" href="${wa('Hello I Developer, I want to ask about: ' + n)}" target="_blank" rel="noopener">Ask about ${n.toLowerCase()}</a>`}${see ? `<a href="${see[0]}" target="_blank" rel="noopener">${see[1]}</a>` : ''}</p>
      </div>
      ${visual(k, '')}
    </article>`).join('\n')}
  </div>
</section>

<section id="work">
  <div class="wrap">
    <h2>Real sites you can open and use</h2>
    <p class="lead">We designed and built all three as demos. They scroll here, and they work when you open them.</p>
${SHOTS.map(([u, i, n, d, t, b, w, h, alt], k) => `    <article class="show${k % 2 ? ' flip' : ''}">
      <a class="tilt" href="https://innoibad.github.io/${u}/" tabindex="-1" aria-hidden="true"><span class="frame"><i></i><i></i><i></i><span class="view"><img class="pan" loading="lazy" src="images/tall-${i}.jpg" width="${w}" height="${h}" alt="${alt}"></span></span></a>
      <div>
        <h3>${n}</h3>
        <p>${d}</p>
        <p class="hint">${t}</p>
        <a class="btn sun" href="https://innoibad.github.io/${u}/">${b}</a>
      </div>
    </article>`).join('\n')}
  </div>
</section>

<section id="prices">
  <div class="wrap">
    <h2>Prices you can see before you ask</h2>
${priceTable}
  </div>
</section>

<section id="questions">
  <div class="wrap ask">
    <h2>Questions people ask</h2>
    <div>
${FAQ.map(([q, a, ur], i) => `      <details${i ? '' : ' open'}${ur ? ' lang="ur-Latn"' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section id="contact">
  <div class="wrap">
    <h2>Pick what you need</h2>
    <p class="lead">Tap the ones you want. We will put them in the message for you.</p>
  </div>
  <div class="pit" role="group" aria-label="Services to ask about">
${['Website', 'Online store', 'SEO', 'Reels', 'AI video', 'Account handling', 'Marketing', 'YouTube editing', 'Google listing', 'Logo', 'Product listing', 'Website repair'].filter(x => x !== 'Logo').map((x, i) => `    <button type="button" class="pill s${i % 4}" aria-pressed="false">${x}</button>`).join('\n')}
  </div>
  <div class="wrap send"><a class="btn sun big" id="send" href="${chat}" target="_blank" rel="noopener">Message us on WhatsApp</a><p>Or call <a href="tel:+923711023020">0371 1023020</a></p></div>
</section>
</main>

${footer('', chat)}
<script src="site.js" defer></script>
</body>`;
