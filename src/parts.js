// Pieces shared by the home page and the service pages.
const wa = text => 'https://wa.me/923711023020?text=' + encodeURIComponent(text);
const MARK = '<span class="beam" aria-hidden="true"></span>';

const header = (base, chat) => `<header class="bar">
  <a class="brand" href="${base || '#main'}" aria-label="I Developer, home">${MARK}Developer</a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main">
    <a href="${base}#services">Services</a>
    <a href="${base}#work">Work</a>
    <a href="${base}#prices">Prices</a>
    <a href="${base}#questions">Questions</a>
    <a class="btn small" href="${chat}" target="_blank" rel="noopener">WhatsApp us</a>
  </nav>
</header>`;

const footer = (base, chat) => `<footer>
  <div class="wrap foot">
    <p>I Developer is run by <a href="https://www.linkedin.com/in/ibad-ahmed-8b2a83366/">Ibad Ahmed</a>. We meet clients in Karachi and work online across Pakistan.</p>
    <ul>
      <li><a href="${chat}">WhatsApp 0371 1023020</a></li>
      <li><a href="tel:+923711023020">Call us</a></li>
      <li><a href="https://www.linkedin.com/company/i-developer-karachi/">LinkedIn</a></li>
    </ul>
    <ul>
      <li><a href="https://www.instagram.com/ibad.unfiltered/">Our edits</a></li>
      <li><a href="https://www.instagram.com/ibad_tech.ai/">Our AI videos</a></li>
      <li><a href="https://github.com/innoibad">Our code</a></li>
    </ul>
    <ul>
      <li><a href="${base}website-development/">Websites</a></li>
      <li><a href="${base}seo/">SEO</a></li>
      <li><a href="${base}social-media-management/">Account handling</a></li>
      <li><a href="${base}video-editing/">Video editing</a></li>
      <li><a href="${base}ai-video/">AI video</a></li>
    </ul>
    <button type="button" id="motion" hidden>Pause motion</button>
  </div>
  <div class="giant" aria-hidden="true">${MARK}Developer</div>
</footer>
<a class="float" href="${chat}" target="_blank" rel="noopener">WhatsApp us</a>`;

// Small working pictures of each service. Decorative: the text beside them says the same thing.
const visual = (key, base) => `<div class="vis v-${key}" aria-hidden="true">${{
  web: `<div class="frame"><i></i><i></i><i></i><div class="view"><img class="run" src="${base}images/tall-lumina.jpg" width="1152" height="2160" alt="" loading="lazy"></div></div><div class="hand"><img src="${base}images/mob-lumina.jpg" width="546" height="1182" alt="" loading="lazy"></div>`,
  seo: `<div class="search"><span class="type">clothing shop near me</span></div><ol class="ranks"><li></li><li></li><li></li><li class="you"><b>Your business</b><span>Open today, order online</span></li></ol>`,
  marketing: `<div class="week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div><span>${d}</span>${{ 0: '<b class="p1">Reel</b>', 2: '<b class="p2">Offer</b>', 4: '<b class="p3">Story</b><b class="p1">Reel</b>', 6: '<b class="p2">New stock</b>' }[i] || ''}</div>`).join('')}</div>`,
  business: `<ul class="todo"><li>Change the Eid prices</li><li>Add 3 new products</li><li>Answer 5 customers</li><li>Renew the domain</li></ul>`,
  accounts: `<div class="chat"><p>Yeh suit Large mein hai?</p><p class="me">Ji haan, Large aur XL dono hain.</p><p>Delivery kitne din mein?</p><p class="me">Karachi mein do din. Order laga dein?</p></div>`,
  editing: `<div class="edit"><div class="mon"><img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=450&fit=crop&q=70" width="800" height="450" alt="" loading="lazy"><b><span>Ten</span> <span>minutes</span> <span>a</span> <span>day</span></b></div><div class="tracks"><div><i style="flex:3"></i><i style="flex:5"></i><i style="flex:2"></i><i style="flex:4"></i></div><div><i style="flex:2"></i><i style="flex:2"></i><i style="flex:3"></i><i style="flex:2"></i></div><div class="wave">${Array.from({ length: 44 }, (_, i) => `<s style="height:${25 + Math.round(70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .37)))}%"></s>`).join('')}</div><em></em></div></div>`,
  aivideo: `<div class="make"><p class="type">A perfume bottle in the desert at sunset</p><svg viewBox="0 0 400 225"><defs><linearGradient id="sky${base ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1d6e"/><stop offset=".55" stop-color="#f0605d"/><stop offset="1" stop-color="#ffc65c"/></linearGradient></defs><rect width="400" height="225" fill="url(#sky${base ? 1 : 0})"/><circle cx="285" cy="118" r="34" fill="#fff0b8"/><path d="M0 150q90-42 190-6t210-20v101H0z" fill="#c2503f"/><path d="M0 182q120-46 230-10t170-14v67H0z" fill="#7d2b45"/><g class="bottle"><rect x="172" y="64" width="26" height="22" rx="3" fill="#24123f"/><rect x="180" y="84" width="10" height="12" fill="#ffd98a"/><rect x="146" y="94" width="78" height="92" rx="13" fill="#ffd98a" fill-opacity=".9"/><rect x="146" y="128" width="78" height="58" rx="13" fill="#e8743b" fill-opacity=".75"/><rect x="154" y="102" width="7" height="72" rx="3.5" fill="#fff" fill-opacity=".8"/></g></svg><div class="play"></div></div>`,
}[key]}</div>`;

const SERVICES = [
  ['web', 'Websites', 'website-development/', 'Business sites, online stores and web apps that work on phones as well as computers. You get a live link, not just a design.'],
  ['seo', 'SEO and Google ranking', 'seo/', 'We find what your customers search for, then fix your pages, speed and site structure so Google can understand and rank them.'],
  ['editing', 'Video editing', 'video-editing/', 'Raw footage turned into finished reels, shorts and long videos with clean cuts, captions, motion graphics and sound.', ['https://www.instagram.com/ibad.unfiltered/', 'Watch our edits']],
  ['aivideo', 'AI video', 'ai-video/', 'AI-generated scenes, characters and voice for ads and reels, plus the titles and keywords that help people find the video.', ['https://www.instagram.com/ibad_tech.ai/', 'Watch our AI videos']],
  ['accounts', 'Account handling', 'social-media-management/', 'Day-to-day care of your social media accounts: profile setup, a posting schedule, captions and replies.'],
  ['marketing', 'Digital marketing', '', 'Posts, reels and campaigns planned around one goal at a time: more messages, more orders or more visitors.'],
  ['business', 'Business handling', '', 'We look after the online side of your business: website updates, product listings, content and customer enquiries.'],
];
module.exports = { wa, MARK, header, footer, visual, SERVICES };
