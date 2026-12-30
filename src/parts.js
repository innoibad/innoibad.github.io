// Pieces shared by the home page and the service pages.
const wa = text => 'https://wa.me/923711023020?text=' + encodeURIComponent(text);
const MARK = '<span class="beam" aria-hidden="true"></span>';
const LOGO = '<svg class="logo" viewBox="9 9 82 82" aria-hidden="true"><rect x="9" y="9" width="82" height="82" rx="14" fill="#0c1130"/><path d="M19 23h13v54H19z" fill="#ffcb3d" stroke="#ffcb3d" stroke-width="3" stroke-linejoin="round"/><path fill-rule="evenodd" d="M42 23h12a27 27 0 0 1 0 54H42zM52 38v24l19-12z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';

const header = (base, chat) => `<header class="bar">
  <a class="brand" href="${base || '#main'}" aria-label="I Developer, home">${LOGO}I Developer</a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main">
    <a href="${base}#services">Services and prices</a>
    <a href="${base}#how">How it works</a>
    <a href="${base}#work">Our work</a>
    <a href="${base}#questions">Questions</a>
    <a class="btn small" href="${chat}" target="_blank" rel="noopener">WhatsApp us</a>
  </nav>
</header>`;

const footer = (base, chat) => `<footer>
  <div class="wrap foot">
    <p>I Developer is run by <a href="https://www.linkedin.com/in/ibad-ahmed-8b2a83366/">Ibad Ahmed</a>. We meet clients in Karachi and work online across Pakistan.${base ? '' : ' The picture of Ibad on this page is made with AI.'}</p>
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
      <li><a href="${base}social-media-management/">Social media</a></li>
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
  'web-developer': { name: 'Ibad Fabric, website reel', about: 'A 36 second reel in which Ibad Ahmed shows the Ibad Fabric online shop, made with AI by I Developer.', secs: 36, page: '', date: '2026-12-30' },
  'dm-me': { name: 'Just DM me, motion graphics reel', about: 'A 10 second motion graphics reel in which Ibad Ahmed introduces himself as a video editor, made with AI and edited by I Developer.', secs: 10, page: '', date: '2026-12-30' },
  'no-excuses': { name: 'No Excuses, reel edit', about: 'A reel edited by I Developer with 3D text, a spinning globe, captions and fast cuts.', at: 'ibad.unfiltered', secs: 31, page: 'video-editing', date: '2026-12-27' },
  'degree-skill': { name: 'Degree hai, skill kahan hai? AI video', about: 'An AI-generated video of Ibad Ahmed speaking in several scenes, with captions, made by I Developer.', at: 'ibad_tech.ai', secs: 52, page: 'ai-video', date: '2026-12-27' },
  'papa-ki-daarhi': { name: 'Papa ki daarhi, AI cartoon', about: 'A 15 second AI-generated cartoon about a girl who ties ribbons in her father’s beard, made by I Developer.', at: 'bigpapatinyboss', secs: 15, page: 'ai-video', date: '2026-12-25' },
};
const clip = (base, id) => { const v = VIDEOS[id], film = `<video src="${base}videos/${id}.mp4" poster="${base}videos/${id}.webp" width="540" height="960" muted loop playsinline preload="none"${v.at ? '' : ` aria-label="${v.name}"`}></video>`; return `<div class="phone">${v.at ? `<a href="https://www.instagram.com/${v.at}/" target="_blank" rel="noopener" aria-label="${v.name}. See more on Instagram">${film}<span>@${v.at}</span></a>` : `<div class="film">${film}</div>`}<button type="button" class="snd" aria-pressed="false">Sound on</button></div>`; };

// Small working pictures for the service pages. Decorative: the text beside them says the same thing.
const visual = (key, base) => `<div class="vis v-${key}"${key === 'web' || key === 'editing' || key === 'aivideo' ? '' : ' aria-hidden="true"'}>${{
  web: `<a class="shop" href="https://54-252-190-54.sslip.io/" target="_blank" rel="noopener" aria-label="Open the Ibad Fabric shop"><div class="frame"><i></i><i></i><i></i><div class="view"><img class="run" src="${base}images/fabric-shop.webp" width="1000" height="832" alt="" loading="lazy"></div></div><div class="hand"><img src="${base}images/fabric-women.webp" width="420" height="909" alt="" loading="lazy"></div><strong>Open the shop</strong></a><p class="fine">Our own project. The products are samples.</p>`,
  seo: `<div class="search"><span class="type">clothing shop near me</span></div><ol class="ranks"><li></li><li></li><li></li><li class="you"><b>Your business</b><span>Open today, order online</span></li></ol>`,
  accounts: `<div class="chat"><p>Is this suit in Large?</p><p class="me">Yes, we have Large and XL.</p><p>How long is delivery?</p><p class="me">Two days in Karachi. Shall I book it?</p></div>`,
  editing: clip(base, 'no-excuses'),
  aivideo: clip(base, 'degree-skill') + clip(base, 'papa-ki-daarhi'),
}[key]}</div>`;

// Name, page, plain explanation, price keys (see build-pages.js), picture.
const SERVICES = [
  ['web', 'Websites', 'website-development/', 'A website for your business that works on every phone. Customers see what you offer and message you or order.', ['website'], ['videos/web-developer.webp', 420, 747, 'videos/web-developer-small.mp4']],
  ['editing', 'Video editing', 'video-editing/', 'Send us your raw video. We cut it, add captions, music and motion graphics, and send it back ready to post.', ['reel'], ['videos/no-excuses.webp', 540, 960]],
  ['aivideo', 'AI video', 'ai-video/', 'A video ad made with AI. You need no camera, model or studio.', ['ai1', 'ai30'], ['videos/degree-skill.webp', 540, 960]],
  ['seo', 'Google ranking (SEO)', 'seo/', 'SEO helps people find you when they search on Google. We fix your pages so Google understands them.', ['seo']],
  ['accounts', 'Social media', 'social-media-management/', 'We run your Instagram, Facebook or TikTok for you: posts, captions and replies.', ['social']],
];
module.exports = { wa, MARK, header, footer, visual, clip, SERVICES, VIDEOS };
