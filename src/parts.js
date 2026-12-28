// Pieces shared by the home page and the service pages.
const wa = text => 'https://wa.me/923711023020?text=' + encodeURIComponent(text);
const MARK = '<span class="beam" aria-hidden="true"></span>';
const LOGO = '<svg class="logo" viewBox="9 9 82 82" aria-hidden="true"><rect x="9" y="9" width="82" height="82" rx="14" fill="#0c1130"/><path d="M19 23h13v54H19z" fill="#ffcb3d" stroke="#ffcb3d" stroke-width="3" stroke-linejoin="round"/><path fill-rule="evenodd" d="M42 23h12a27 27 0 0 1 0 54H42zM52 38v24l19-12z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';

const header = (base, chat) => `<header class="bar">
  <a class="brand" href="${base || '#main'}" aria-label="I Developer, home">${LOGO}I Developer</a>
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

// Our own videos. Web copies live in /videos; a click opens Instagram, the button turns the sound on.
const VIDEOS = {
  'no-excuses': { name: 'No Excuses, reel edit', about: 'A reel edited by I Developer with 3D text, a spinning globe, captions and fast cuts.', at: 'ibad.unfiltered', secs: 31, page: 'video-editing', date: '2026-12-27' },
  'degree-skill': { name: 'Degree hai, skill kahan hai? AI video', about: 'An AI-generated video of Ibad Ahmed speaking in several scenes, with captions, made by I Developer.', at: 'ibad_tech.ai', secs: 52, page: 'ai-video', date: '2026-12-27' },
  'papa-ki-daarhi': { name: 'Papa ki daarhi, AI cartoon', about: 'A 15 second AI-generated cartoon about a girl who ties ribbons in her father’s beard, made by I Developer.', at: 'bigpapatinyboss', secs: 15, page: 'ai-video', date: '2026-12-25' },
};
const clip = (base, id) => { const v = VIDEOS[id]; return `<div class="phone"><a href="https://www.instagram.com/${v.at}/" target="_blank" rel="noopener" aria-label="${v.name}. See more on Instagram"><video src="${base}videos/${id}.mp4" poster="${base}videos/${id}.webp" width="540" height="960" muted loop playsinline preload="none"></video><span>@${v.at}</span></a><button type="button" class="snd" aria-pressed="false">Sound on</button></div>`; };

// Small working pictures of each service. Decorative: the text beside them says the same thing.
const visual = (key, base) => `<div class="vis v-${key}"${key === 'editing' || key === 'aivideo' ? '' : ' aria-hidden="true"'}>${{
  web: `<div class="frame"><i></i><i></i><i></i><div class="view"><img class="run" src="${base}images/tall-lumina.webp" width="1000" height="1876" alt="" loading="lazy"></div></div><div class="hand"><img src="${base}images/mob-lumina.webp" width="360" height="780" alt="" loading="lazy"></div>`,
  seo: `<div class="search"><span class="type">clothing shop near me</span></div><ol class="ranks"><li></li><li></li><li></li><li class="you"><b>Your business</b><span>Open today, order online</span></li></ol>`,
  marketing: `<div class="week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => `<div><span>${d}</span>${{ 0: '<b class="p1">Reel</b>', 2: '<b class="p2">Offer</b>', 4: '<b class="p3">Story</b><b class="p1">Reel</b>', 6: '<b class="p2">New stock</b>' }[i] || ''}</div>`).join('')}</div>`,
  business: `<ul class="todo"><li>Change the Eid prices</li><li>Add 3 new products</li><li>Answer 5 customers</li><li>Renew the domain</li></ul>`,
  accounts: `<div class="chat"><p>Yeh suit Large mein hai?</p><p class="me">Ji haan, Large aur XL dono hain.</p><p>Delivery kitne din mein?</p><p class="me">Karachi mein do din. Order laga dein?</p></div>`,
  editing: clip(base, 'no-excuses'),
  aivideo: clip(base, 'degree-skill') + clip(base, 'papa-ki-daarhi'),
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
module.exports = { wa, MARK, header, footer, visual, SERVICES, VIDEOS };
