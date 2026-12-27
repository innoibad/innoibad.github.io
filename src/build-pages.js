// Writes the service pages, the price table on the home page, and the sitemap.
// Change prices here only, then run: node src/build-pages.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const SITE = 'https://innoibad.github.io/';
const today = new Date().toISOString().slice(0, 10);
const rs = n => 'Rs ' + n.toLocaleString('en-US');
const wa = text => 'https://wa.me/923711023020?text=' + encodeURIComponent(text);

const PRICES = [
  { key: 'website', name: 'Business website', price: 8000, regular: 15000, unit: 'per website', from: true, page: 'website-development' },
  { key: 'reel', name: 'Reel editing', price: 500, regular: 5000, unit: 'per reel', from: true, page: 'video-editing' },
  { key: 'ai1', name: 'AI video, single', price: 800, unit: 'per video', from: true, page: 'ai-video' },
  { key: 'ai30', name: 'AI video, pack of 30', price: 14000, regular: 24000, unit: 'for 30 videos', page: 'ai-video' },
  { key: 'social', name: 'Social media handling', price: 10000, unit: 'per month', from: true, page: 'social-media-management' },
  { key: 'seo', name: 'SEO', price: 9000, unit: 'per month', from: true, page: 'seo' },
];
const P = Object.fromEntries(PRICES.map(p => [p.key, p]));
const amount = p => (p.from ? 'From ' : '') + rs(p.price);

const PAGES = [
  {
    slug: 'website-development', shape: 'web', service: 'Website development', prices: ['website'],
    title: 'Website development in Pakistan from Rs 8,000 | I Developer',
    desc: 'Business websites and online stores in Pakistan from Rs 8,000 at launch price. See live demo sites and message I Developer on WhatsApp.',
    h1: 'Business websites in Pakistan from Rs 8,000',
    intro: 'I Developer builds business sites, online stores and web apps that work on phones as well as computers. When it is finished you get a live link to share with customers.',
    get: ['A design made for your business, not a copied template', 'Pages that work on phone, tablet and computer', 'A WhatsApp button so customers can message you directly', 'Page titles and descriptions set up so Google can read the site'],
    proof: 'Try our demo builds: <a href="https://innoibad.github.io/jacket/">LUMINA jacket store</a>, <a href="https://innoibad.github.io/coding-night-19-4-2026/">HelpHub AI</a> and <a href="https://innoibad.github.io/Hackathon-2-28-2026/">AI Clinic Manager</a>.',
    faq: [
      ['How much does a business website cost in Pakistan?', 'At I Developer a business website starts from Rs 8,000 at launch price. Online stores, logins and payment features cost more, and you get the full price before work starts.'],
      ['Is domain and hosting included?', 'A domain is paid separately to the domain company. We tell you the yearly cost first, and the domain should be registered in your name.'],
      ['Can you improve a website I already have?', 'Yes. Send the link on WhatsApp and we will tell you what can be fixed and what it costs.'],
      ['Business website banwane ka kitna kharcha aata hai?', 'I Developer mein business website Rs 8,000 se shuru hoti hai. Online store ya login wale features ki price kaam dekh kar pehle bata di jati hai.', 'ur'],
    ],
  },
  {
    slug: 'video-editing', shape: 'editing', service: 'Video editing', prices: ['reel'],
    title: 'Reel and video editing in Pakistan from Rs 500 | I Developer',
    desc: 'Instagram reels, TikToks, YouTube Shorts and long video editing in Pakistan. Reel editing from Rs 500 at launch price. See our edits.',
    h1: 'Reel and video editing in Pakistan from Rs 500',
    intro: 'Send your raw footage and get back a finished reel, short or long video with clean cuts, captions, motion graphics and sound.',
    get: ['Silences, mistakes and repeated lines removed', 'Captions in Urdu, Roman Urdu or English', 'Motion graphics, music and sound effects', 'Files sized for Instagram, TikTok, YouTube Shorts or YouTube'],
    proof: 'See finished edits on Instagram: <a href="https://www.instagram.com/ibad.unfiltered/">@ibad.unfiltered</a>.',
    faq: [
      ['How much does reel editing cost in Pakistan?', 'Reel editing at I Developer starts from Rs 500 at launch price. Longer footage and heavy motion graphics cost more, and you hear the price before we start.'],
      ['How do I send my footage?', 'Upload it to Google Drive and send the link on WhatsApp. This keeps the full video quality.'],
      ['Do you edit long YouTube videos?', 'Yes. Send the length and a sample of the style you want, and we will quote for it.'],
      ['Reel edit karwane ke kitne paise lagte hain?', 'I Developer mein reel editing Rs 500 se shuru hoti hai. Footage aur style WhatsApp par bhejein, final price pehle bata di jayegi.', 'ur'],
    ],
  },
  {
    slug: 'ai-video', shape: 'aivideo', service: 'AI video generation', prices: ['ai1', 'ai30'],
    title: 'AI video ads in Pakistan from Rs 800 per video | I Developer',
    desc: 'AI-generated video ads and reels for small businesses in Pakistan. One video from Rs 800, or 30 videos for Rs 14,000.',
    h1: 'AI video ads in Pakistan from Rs 800 per video',
    intro: 'We make scenes, characters and voice with AI, then edit them by hand into a finished ad or reel. You do not need a camera, a model or a studio.',
    get: ['A short script written around your product or offer', 'AI-generated scenes, characters and voice', 'Hand editing with captions, music and sound', 'Title, description and keywords to help people find the video'],
    proof: 'See our AI videos on Instagram: <a href="https://www.instagram.com/ibad_tech.ai/">@ibad_tech.ai</a>.',
    faq: [
      ['How much does an AI video ad cost in Pakistan?', 'One AI video at I Developer starts from Rs 800. A pack of 30 videos is Rs 14,000, which is about Rs 467 per video instead of Rs 800.'],
      ['Who is the 30-video pack for?', 'It suits a business that wants to post one video a day for a month.'],
      ['Can the video show my own product?', 'Yes. Send clear photos of the product and we will build the scenes around it.'],
      ['Pakistan mein AI video ad kaun banata hai?', 'I Developer small business ke liye AI video ads banata hai. Ek video Rs 800 se, aur 30 videos ka pack Rs 14,000 ka hai.', 'ur'],
    ],
  },
  {
    slug: 'seo', shape: 'seo', service: 'SEO', prices: ['seo'],
    title: 'SEO services in Pakistan from Rs 9,000 a month | I Developer',
    desc: 'Affordable monthly SEO for small businesses in Pakistan from Rs 9,000 a month. Keyword research, page fixes and Google Search Console setup.',
    h1: 'SEO for small businesses in Pakistan from Rs 9,000 a month',
    intro: 'We find what your customers type into Google and ChatGPT, then fix your pages so search engines can understand them and show them.',
    get: ['Research into the words your customers search', 'Titles, descriptions, headings and page text improved', 'Google Search Console and Bing Webmaster Tools set up', 'A monthly update on which searches show your site'],
    proof: 'This website is our own SEO project. It is set up in Google Search Console and Bing, and every page answers a question customers ask.',
    faq: [
      ['How much does SEO cost in Pakistan?', 'Monthly SEO at I Developer starts from Rs 9,000. Sites with many pages or strong competition cost more, and we look at your site before we quote.'],
      ['How long does SEO take?', 'Expect months, not days. A new page has to be found and indexed first, and then it competes with older sites.'],
      ['Can you guarantee the first position on Google?', 'No. Google decides the order, so no agency can honestly promise it. We show you the work done and the change in searches each month.'],
      ['Google par website upar kaise aati hai?', 'Sahi keywords, saaf likhe hue pages, tez website aur doosri sites se links se. I Developer yeh kaam Rs 9,000 mahana se karta hai, lekin pehli position ki guarantee koi nahi de sakta.', 'ur'],
    ],
  },
  {
    slug: 'social-media-management', shape: 'accounts', service: 'Social media account handling', prices: ['social'],
    title: 'Social media management in Pakistan, Rs 10,000 a month | I Developer',
    desc: 'Instagram, Facebook and TikTok account handling for small businesses in Pakistan from Rs 10,000 a month. Posts, captions, schedule and replies.',
    h1: 'Social media handling in Pakistan from Rs 10,000 a month',
    intro: 'We look after your Instagram, Facebook or TikTok account day to day, so your page stays active while you run the business.',
    get: ['Profile setup with a clear bio, link and contact button', 'A monthly posting plan you approve first', 'Posts, reels and captions', 'Replies to common customer questions'],
    proof: 'See the accounts we run ourselves: <a href="https://www.instagram.com/ibad_tech.ai/">@ibad_tech.ai</a> and <a href="https://www.instagram.com/ibad.unfiltered/">@ibad.unfiltered</a>.',
    faq: [
      ['How much does social media management cost in Pakistan?', 'Account handling at I Developer starts from Rs 10,000 a month. The price depends on how many posts and platforms you need.'],
      ['Are paid ads included?', 'No. Money spent on Facebook or Instagram ads goes to Meta and is separate from our monthly fee.'],
      ['Do I have to share my password?', 'For Facebook and Instagram business accounts you can usually give access through Meta Business Suite without sharing a password.'],
      ['Instagram account handle karwane ki fees kya hai?', 'I Developer mein account handling Rs 10,000 mahana se shuru hoti hai. Ads ka kharcha is se alag hota hai.', 'ur'],
    ],
  },
];

const offer = p => ({
  '@type': 'Offer', name: p.name, url: SITE + p.page + '/', priceCurrency: 'PKR', price: p.price, availability: 'https://schema.org/InStock',
  priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'PKR', ...(p.from ? { minPrice: p.price } : { price: p.price }), unitText: p.unit },
});
const row = p => `        <tr><th scope="row"><a href="{base}${p.page}/">${p.name}</a></th><td><strong>${amount(p).replace(/Rs /, 'Rs\u00a0')}</strong> ${p.unit}</td><td>${p.regular ? rs(p.regular) : 'Same price'}</td></tr>`;

function page(d) {
  const url = SITE + d.slug + '/';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': url + '#service', name: d.service, serviceType: d.service, url, description: d.desc, areaServed: [{ '@type': 'City', name: 'Karachi' }, { '@type': 'Country', name: 'Pakistan' }],
      provider: { '@type': 'ProfessionalService', '@id': SITE + '#agency', name: 'I Developer', url: SITE, telephone: '+923711023020' }, offers: d.prices.map(k => offer(P[k])) },
    { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'I Developer', item: SITE }, { '@type': 'ListItem', position: 2, name: d.service, item: url }] },
  ] };
  const chat = wa(`Hello I Developer, I want to ask about: ${d.service}`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${d.title}</title>
<meta name="description" content="${d.desc}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="I Developer">
<meta property="og:title" content="${d.h1}">
<meta property="og:description" content="${d.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}images/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1b3fd6">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
</head>
<body class="service">
<a class="skip" href="#main">Skip to content</a>

<div class="hero">
  <header class="top wrap">
    <a class="brand" href="../" aria-label="I Developer, home"><span class="beam" aria-hidden="true"></span>Developer</a>
    <nav aria-label="Main">
      <a href="../#services">Services</a>
      <a href="../#prices">Prices</a>
      <a href="../#work">Work</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <div class="wrap opening">
    <div class="stage" data-stage="hero" data-on="blue" data-shape="${d.shape}"></div>
    <div class="pitch">
      <h1>${d.h1.replace(/Rs (?=\d)/g, 'Rs\u00a0')}</h1>
      <p>${d.intro}</p>
      <a class="button" href="${chat}" target="_blank" rel="noopener">Ask on WhatsApp</a>
      <button type="button" id="motion" hidden>Pause motion</button>
    </div>
  </div>
</div>

<main id="main">
  <section class="wrap split">
    <h2>Price</h2>
    <div>
      <table class="prices">
        <thead><tr><th scope="col">Service</th><th scope="col">Launch price</th><th scope="col">Regular price</th></tr></thead>
        <tbody>
${d.prices.map(k => row(P[k])).join('\n').replaceAll('{base}', '../')}
        </tbody>
      </table>
      <p class="note">You get the final price in writing before any work starts.</p>
    </div>
  </section>

  <section class="wrap split">
    <h2>What you get</h2>
    <div>
      <ul class="get">
${d.get.map(g => `        <li>${g}</li>`).join('\n')}
      </ul>
      <p class="note">${d.proof}</p>
    </div>
  </section>

  <section class="wrap split">
    <h2>How it works</h2>
    <ol class="steps">
      <li><strong>Tell us what you need.</strong> Send a WhatsApp message with your business name and an example you like.</li>
      <li><strong>Agree the price.</strong> We reply with the price, the delivery date and the number of changes included.</li>
      <li><strong>Check the work.</strong> You see it and ask for changes before it is final.</li>
    </ol>
  </section>

  <section class="wrap split questions">
    <h2>Questions people ask</h2>
    <div>
${d.faq.map(([q, a, l], i) => `      <details${i ? '' : ' open'}${l ? ' lang="ur-Latn"' : ''}>
        <summary>${q}</summary>
        <p>${a}</p>
      </details>`).join('\n')}
    </div>
  </section>

  <section class="wrap split">
    <h2>Other services</h2>
    <ul class="get">
${PAGES.filter(o => o !== d).map(o => `      <li><a href="../${o.slug}/">${o.service}</a></li>`).join('\n')}
    </ul>
  </section>
</main>

<footer id="contact">
  <div class="wrap close">
    <div>
      <h2>Tell us what you need</h2>
      <p>Send a message with your business name, the service you want and when you need it.</p>
      <a class="button" href="${chat}" target="_blank" rel="noopener">Message on WhatsApp</a>
      <p class="also">Or call <a href="tel:+923711023020">0371 1023020</a></p>
      <p class="small">I Developer, by Ibad Ahmed. We meet clients in Karachi and work online across Pakistan. <a href="../">Go to the home page</a></p>
    </div>
    <div class="stage" data-stage="footer" data-on="blue"></div>
  </div>
</footer>
<script src="../scene.js" defer></script>
</body>
</html>
`;
}

for (const d of PAGES) {
  fs.mkdirSync(path.join(root, d.slug), { recursive: true });
  fs.writeFileSync(path.join(root, d.slug, 'index.html'), page(d));
}

// Home page: everything between the markers is rewritten.
const home = path.join(root, 'index.html');
let h = fs.readFileSync(home, 'utf8');
const between = (name, text) => {
  const re = new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
  if (!re.test(h)) throw Error('marker missing: ' + name);
  h = h.replace(re, (_, a, b) => `${a}\n${text}\n${b}`);
};
between('PRICES', `  <section id="prices" class="price-band">
    <div class="wrap split">
      <h2>Prices</h2>
      <div>
        <table class="prices">
          <thead><tr><th scope="col">Service</th><th scope="col">Launch price</th><th scope="col">Regular price</th></tr></thead>
          <tbody>
${PRICES.map(row).join('\n').replaceAll('{base}', '')}
          </tbody>
        </table>
        <p class="note">You get the final price in writing before any work starts.</p>
      </div>
    </div>
  </section>`);
const m = h.match(/ld\+json">([\s\S]*?)<\/script>/);
const ld = JSON.parse(m[1]);
ld['@graph'][0].priceRange = `${rs(500)} - ${rs(14000)}`;
ld['@graph'][0].makesOffer = PRICES.map(offer);
h = h.replace(m[1], () => '\n' + JSON.stringify(ld, null, 2) + '\n');
fs.writeFileSync(home, h);

fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...PAGES.map(d => d.slug + '/')].map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log('built', PAGES.length, 'service pages, home prices and sitemap');
