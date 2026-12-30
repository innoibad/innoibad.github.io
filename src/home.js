// Body of the home page. Run: node src/build-pages.js
const { wa, header, footer, clip, SERVICES } = require('./parts');
const chat = wa('Hello I Developer, I need help with: ');
const SHOTS = [
  ['jacket', 'lumina', 'Online store', 'A jacket shop with products, a bag and a checkout.', 1000, 1876, 'LUMINA store page with a temperature slider, a camel coat and a grid of jackets'],
  ['Hackathon-2-28-2026', 'clinic', 'Clinic software', 'Appointments, patients and prescriptions on one screen.', 1000, 860, 'AI Clinic Manager schedule with three doctors and the day’s patients'],
  ['coding-night-19-4-2026', 'helphub', 'Student help app', 'Students write a problem and see who can help.', 1000, 1172, 'HelpHub AI page where a student writes a problem and sees people who can help'],
];
// Each line of the shop list: wording, picture in the window, picture on the phone.
const TOUR = [
  ['Customers pick a size and order on the website', 'fabric-size', 'fabric-women'],
  ['Cash on delivery or payment in advance', 'fabric-shop', 'fabric-pay'],
  ['An order number to track the parcel', 'fabric-shop', 'fabric-track'],
  ['An owner’s page for orders, products and prices', 'fabric-owner', 'fabric-women'],
];
const CLIPS = [['web-developer', 'Our website reel'], ['dm-me', 'Motion graphics reel'], ['no-excuses', 'Video editing'], ['degree-skill', 'AI video'], ['papa-ki-daarhi', 'AI cartoon']];
const STEPS = [
  ['Send a message', 'Tell us on WhatsApp what your business does and what you need. Write in English or Urdu.'],
  ['Get your price', 'We tell you the full price and the delivery date. Nothing starts until you say yes.'],
  ['Check it, then use it', 'You see the work first and ask for changes. Then it is yours.'],
];
const PICKS = ['Website', 'Online store', 'Reel editing', 'YouTube editing', 'AI video', 'Google ranking', 'Social media', 'Fix my website', 'Not sure yet'];
const FAQ = [
  ['What is I Developer?', 'I Developer is a digital agency run by Ibad Ahmed in Karachi, Pakistan. It offers website development, SEO, digital marketing, business and account handling, video editing and AI video.'],
  ['How much does a website cost?', 'A business website starts from Rs 8,000 at launch price. Online stores, logins and payment features cost more. Send us your idea and we will reply with the full price before any work starts.'],
  ['Can one agency handle my website, SEO and videos together?', 'Yes. You can take a single service or combine them. A common order is website first, then SEO, then videos that bring people to the site.'],
  ['Can you guarantee the top position on Google?', 'No one can honestly guarantee that, because Google decides the order. We do the work that improves your chances and show you how your pages are doing.'],
  ['Can you help my business appear in ChatGPT answers?', 'We can make your site readable to AI search, write clear answers to what customers ask, and keep your business details the same everywhere. ChatGPT chooses which sources it shows.'],
];
const price = (p, { amount, off, rs, nb }) => `<p class="cost">${p.regular ? `<s><span class="sr">Regular price </span>${nb(rs(p.regular))}</s> ` : ''}<strong>${nb(amount(p))}</strong> <span>${p.unit}</span>${off(p) ? ` <span class="off">${off(p)}% off</span>` : ''}</p>`;
module.exports = m => `<body>
<a class="skip" href="#main">Skip to content</a>
${header('', chat)}

<main id="main">
<section class="hero home">
  <div class="wrap opening">
    <div class="pitch">
      <h1>Websites and videos for your business</h1>
      <p>I Developer is a digital agency in Karachi. We build your website, edit your videos, help people find you on Google and run your social media.</p>
      <div class="acts">
        <a class="btn" href="${chat}" target="_blank" rel="noopener">Message us on WhatsApp</a>
        <a class="btn line" href="#services">See services and prices</a>
      </div>
      <ul class="facts">
        <li>Websites from Rs 8,000</li>
        <li>Reel editing from Rs 500</li>
        <li>Full price before work starts</li>
      </ul>
    </div>
    <div class="cast">
      <div class="frame shop"><i></i><i></i><i></i><img src="images/fabric-shop.webp" width="1000" height="832" alt="Ibad Fabric, an online clothes shop built by I Developer" fetchpriority="high"></div>
      <img class="tall" src="videos/no-excuses.webp" width="540" height="960" alt="A reel edited by I Developer">
      <img class="ibad" src="images/ibad.webp" width="800" height="1000" alt="Ibad Ahmed sitting in a leather chair" fetchpriority="high">
      <p class="tag"><b>Ibad Ahmed</b><span>Founder, I Developer</span></p>
    </div>
  </div>
</section>

<section id="services">
  <div class="wrap">
    <h2>What we do and what it costs</h2>
    <div class="menu" id="prices">
${SERVICES.map(([k, n, url, text, keys, pic]) => `      <article class="item c-${k}${pic ? ' has' : ''}">
        <div>
          <h3>${n}</h3>
          <p>${text}</p>
          ${keys.map(x => price(m.P[x], m)).join('\n          ')}
          <p class="links"><a class="btn" href="${wa('Hello I Developer, I want to ask about: ' + n)}" target="_blank" rel="noopener" aria-label="Ask about ${n} on WhatsApp">Ask on WhatsApp</a><a href="${url}" aria-label="More about ${n}">More details</a></p>
        </div>${pic && pic[3] ? `
        <video class="peek" src="${pic[3]}" poster="${pic[0]}" width="${pic[1]}" height="${pic[2]}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : pic ? `
        <img class="peek" src="${pic[0]}" width="${pic[1]}" height="${pic[2]}" alt="" loading="lazy">` : ''}
      </article>`).join('\n')}
    </div>
    <p class="note"><span>These are launch prices. You get the final price in writing before any work starts. We also do digital marketing and look after online listings and customer messages:</span> <a href="${wa('Hello I Developer, I want to ask about: marketing or business handling')}" target="_blank" rel="noopener">ask us for a price</a>.</p>
  </div>
</section>

<section id="how">
  <div class="wrap split">
    <div>
      <h2>How it works</h2>
      <p class="lead">You deal with Ibad Ahmed, who runs I Developer. We can meet in Karachi or do everything online.</p>
    </div>
    <ol class="steps">
${STEPS.map(([a, b]) => `      <li><strong>${a}.</strong> ${b}</li>`).join('\n')}
    </ol>
  </div>
</section>

<section class="demo" data-kind="food">
  <div class="wrap opening">
    <div class="pitch">
      <h2>See your business online</h2>
      <p>Type your business name. The picture changes at once.</p>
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
        <a class="btn" id="want" href="${chat}" target="_blank" rel="noopener">I want a website like this</a>
      </form>
    </div>
    <div class="stage" aria-hidden="true">
      <div class="deep">
        <div class="win">
          <div class="chrome"><i></i><i></i><i></i><span data-t="name">Zaiqa Kitchen</span></div>
          <div class="site">
            <div class="snav"><b data-t="name">Zaiqa Kitchen</b><span data-t="n1">Menu</span><span data-t="n2">Find us</span></div>
            <img class="pic" data-pic="0" src="images/hero/1585937421612-70a008356fbe-0.webp" alt="" loading="lazy">
            <strong data-t="line">Hot karahi, made when you order</strong>
            <em data-t="act">Order on WhatsApp</em>
          </div>
        </div>
        <div class="reel"><img data-pic="1" src="images/hero/1565557623262-b51c2513a641-1.webp" alt="" loading="lazy"><b data-t="reel">Friday special is back</b><span data-t="name">Zaiqa Kitchen</span><u></u></div>
        <div class="found"><p><span data-t="q">karahi near me</span></p><b data-t="name">Zaiqa Kitchen</b><small data-t="desc">Fresh karahi, tikka and naan. See the menu and order.</small></div>
      </div>
    </div>
  </div>
</section>

<section id="work">
  <div class="wrap">
    <h2>See our work</h2>
    <article class="feature">
      <div class="shot" aria-hidden="true"><div class="frame"><i></i><i></i><i></i><img loading="lazy" src="images/fabric-shop.webp" width="1000" height="832" alt=""></div><img class="tall" loading="lazy" src="images/fabric-women.webp" width="420" height="909" alt=""></div>
      <div>
        <h3>Ibad Fabric, a complete online shop</h3>
        <p class="tap">Tap a line to see that part of the shop.</p>
        <ul>
${TOUR.map(([t, big, tall]) => `          <li><button type="button" aria-pressed="false" data-big="${big}" data-tall="${tall}">${t}</button></li>`).join('\n')}
        </ul>
        <a class="btn sun" href="${wa('Hello I Developer, I want an online shop like Ibad Fabric.')}" target="_blank" rel="noopener">I want a shop like this</a>
        <p class="fine">This is our own project. The products and the order shown are samples.</p>
      </div>
    </article>
    <h3>Websites you can open and try</h3>
    <p class="lead">We designed and built these three as demos.</p>
    <div class="shows">
${SHOTS.map(([u, i, n, d, w, h, alt]) => `      <article id="${i}" class="show">
        <a href="https://innoibad.github.io/${u}/"><span class="frame"><i></i><i></i><i></i><span class="view"><img class="pan" loading="lazy" src="images/tall-${i}.webp" width="${w}" height="${h}" alt="${alt}"></span></span>
        <b>${n}</b></a>
        <p>${d}</p>
      </article>`).join('\n')}
    </div>
    <h3 id="videos">Videos we made</h3>
    <div class="clips">
${CLIPS.map(([id, t]) => `      <figure class="vis"><figcaption>${t}</figcaption>${clip('', id)}</figure>`).join('\n')}
    </div>
  </div>
</section>

<section id="questions">
  <div class="wrap ask">
    <h2>Common questions</h2>
    <div>
${FAQ.map(([q, a], i) => `      <details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
    </div>
  </div>
</section>

<section id="contact">
  <div class="wrap">
    <h2>What do you need?</h2>
    <p class="lead">Tap one or more, then press the yellow button. WhatsApp opens with your message ready to send.</p>
    <div class="picks" role="group" aria-label="Services to ask about">
${PICKS.map(x => `      <button type="button" class="pill" aria-pressed="false">${x}</button>`).join('\n')}
    </div>
  </div>
  <div class="wrap send"><a class="btn sun big" id="send" href="${chat}" target="_blank" rel="noopener">Message us on WhatsApp</a><p><span>Or call</span> <a href="tel:+923711023020">0371 1023020</a></p></div>
</section>
</main>

${footer('', chat)}
<script src="site.js" defer></script>
</body>`;
