// Build: esbuild src/site.js --bundle --minify --format=iife --outfile=site.js
import Matter from 'matter-js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
let still = calm.matches;
root.classList.add('js');

/* menu */
const burger = $('.burger');
burger.onclick = () => { const o = document.body.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; };
$('#menu').onclick = e => { if (e.target.closest('a') && document.body.classList.contains('open')) burger.click(); };

/* motion switch */
const sw = $('#motion');
const setStill = v => { still = v; root.classList.toggle('still', v); sw.textContent = v ? 'Play motion' : 'Pause motion'; $$('.phone video').forEach(x => { if (v) x.pause(); else if (x.closest('.go')) x.play().catch(() => {}); }); if (v) { root.style.setProperty('--rx', 0); root.style.setProperty('--ry', 0); } };
sw.hidden = false; setStill(still); sw.onclick = () => setStill(!still);
calm.addEventListener('change', e => setStill(e.matches));

/* hero: the visitor's own business, drawn as they type */
const hero = $('.hero[data-kind]');
if (hero) {
  const u = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75`;
  const K = {
    food: { name: 'Zaiqa Kitchen', n1: 'Menu', n2: 'Find us', line: 'Hot karahi, made when you order', act: 'Order on WhatsApp', reel: 'Friday special is back', q: 'karahi near me', desc: 'Fresh karahi, tikka and naan. See the menu and order.', pic: ['1585937421612-70a008356fbe', '1565557623262-b51c2513a641'] },
    shop: { name: 'Noor Clothing', n1: 'New in', n2: 'Sizes', line: 'New winter clothes, just in', act: 'Shop the collection', reel: 'Three looks for one coat', q: 'winter clothes karachi', desc: 'Coats, shirts and denim. Order online, pay on delivery.', pic: ['1441986300917-64674bd600d8', '1483985988355-763728e1935b'] },
    clinic: { name: 'Shifa Dental', n1: 'Doctors', n2: 'Timings', line: 'See a dentist this week', act: 'Book a visit', reel: 'Brush like this, not that', q: 'dentist near me', desc: 'Check-ups, fillings and cleaning. Book a time online.', pic: ['1629909613654-28e377c37b09', '1576091160399-112ba8d25d1d'] },
    salon: { name: 'Mahi Salon', n1: 'Services', n2: 'Prices', line: 'Walk in tired, leave with great hair', act: 'Book your chair', reel: 'Hair colour, start to finish', q: 'salon near me', desc: 'Cuts, colour and bridal make-up. See prices and book.', pic: ['1522337360788-8b13dee7a37e', '1487412947147-5cebf100ffc2'] },
    school: { name: 'Roshan Academy', n1: 'Classes', n2: 'Fees', line: 'Small classes where children speak up', act: 'Visit the school', reel: 'A morning in class two', q: 'school admission karachi', desc: 'Admissions open for classes 1 to 8. See fees and timings.', pic: ['1503676260728-1c00da094a0b', '1509062522246-3755977927d7'] },
  };
  const input = $('#biz'), want = $('#want'), keys = Object.keys(K);
  let kind = 'food', touched = false, timer;
  const put = (k, t) => $$(`[data-t=${k}]`, hero).forEach(e => { e.textContent = t; });
  const name = () => input.value.trim() || K[kind].name;
  function link() {
    const n = input.value.trim(), label = $(`[data-k=${kind}]`).textContent.toLowerCase();
    want.href = 'https://wa.me/923711023020?text=' + encodeURIComponent(n ? `Hello I Developer, my business is ${n} (${label}). I want a website like the sample on your site.` : `Hello I Developer, I want a website for my business (${label}).`);
  }
  function show(k) {
    kind = k; hero.dataset.kind = k; const d = K[k];
    for (const f of ['n1', 'n2', 'line', 'act', 'reel', 'q', 'desc']) put(f, d[f]);
    put('name', name()); input.placeholder = d.name;
    $$('[data-pic]', hero).forEach(i => { const s = u(d.pic[i.dataset.pic], i.dataset.pic === '0' ? 900 : 500, i.dataset.pic === '0' ? 620 : 900), pre = new Image(); pre.onload = () => { if (kind === k) i.src = s; }; pre.src = s; });
    $$('[data-k]', hero).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); link();
  }
  const mine = () => { touched = true; clearInterval(timer); };
  input.oninput = () => { mine(); put('name', name()); link(); };
  input.onfocus = mine;
  $$('[data-k]', hero).forEach(b => { b.onclick = () => { mine(); show(b.dataset.k); }; });
  $('#try').onsubmit = e => { e.preventDefault(); mine(); $('.stage').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); };
  // one tour of the samples, then it rests
  let i = 0; timer = setInterval(() => { if (still || document.hidden || touched) return; show(keys[++i % keys.length]); if (i === keys.length) clearInterval(timer); }, 4200);
  if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => { if (still) return; root.style.setProperty('--ry', ((e.clientX / innerWidth - .5) * 14).toFixed(2)); root.style.setProperty('--rx', ((.5 - e.clientY / innerHeight) * 10).toFixed(2)); }, { passive: true });
}

/* our videos: silent until asked, one sound at a time */
const quiet = v => { v.muted = true; const b = v.closest('.phone').querySelector('.snd'); b.textContent = 'Sound on'; b.setAttribute('aria-pressed', 'false'); };
$$('.snd').forEach(b => { b.onclick = () => { const v = $('video', b.parentElement), on = v.muted || v.paused; $$('.phone video').forEach(quiet); if (!on) return; v.muted = false; v.currentTime = 0; v.play().catch(() => quiet(v)); b.textContent = 'Sound off'; b.setAttribute('aria-pressed', 'true'); }; });

/* little pictures only run while they are on screen */
const seen = new IntersectionObserver(l => l.forEach(e => {
  e.target.classList.toggle('go', e.isIntersecting);
  $$('video', e.target).forEach(v => { if (!e.isIntersecting) { v.pause(); quiet(v); } else if (!still) v.play().catch(() => {}); });
}), { threshold: .35 });
$$('.vis').forEach(v => seen.observe(v));

/* scroll: the deck sinks back, the project pages scroll inside their frames */
const cards = $$('.deck .card'), shows = $$('.show').map(el => ({ el, img: $('.pan', el), view: $('.view', el), tilt: $('.frame', el) }));
let queued = false;
function paint() {
  queued = false; const H = innerHeight;
  if (!still) cards.forEach((c, i) => { const n = cards[i + 1]; if (!n || getComputedStyle(c).position !== 'sticky') { c.style.scale = ''; return; } const p = Math.min(1, Math.max(0, 1 - (n.getBoundingClientRect().top - c.offsetHeight * .15) / H)); c.style.scale = (1 - p * .06).toFixed(4); });
  for (const s of shows) {
    const r = s.view.getBoundingClientRect(); if (r.bottom < -100 || r.top > H + 100) continue;
    const p = Math.min(1, Math.max(0, (H * .75 - r.top) / (H * .75 + r.height * .4))), room = Math.max(0, s.img.offsetHeight - r.height);
    s.img.style.translate = still ? '' : `0 ${(-room * p).toFixed(1)}px`;
    const up = Math.min(1, Math.max(0, (H - r.top) / (H * .55)));
    s.tilt.style.transform = still ? '' : `rotateX(${((1 - up) * 32).toFixed(2)}deg) scale(${(.88 + up * .12).toFixed(3)})`;
  }
}
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); ask();

/* the floating button steps aside where a WhatsApp button is already in view */
const float = $('.float'), busy = new Set();
const aside = new IntersectionObserver(l => { l.forEach(e => busy[e.isIntersecting ? 'add' : 'delete'](e.target)); float.classList.toggle('away', busy.size > 0); });
$$('.hero, #contact, footer').forEach(e => aside.observe(e));

/* contact: service names fall in and pile up */
const pit = $('.pit');
if (pit) {
  const pills = $$('.pill', pit), send = $('#send');
  const update = () => { const l = pills.filter(p => p.getAttribute('aria-pressed') === 'true').map(p => p.textContent); send.textContent = l.length ? `Ask about ${l.length} ${l.length > 1 ? 'services' : 'service'} on WhatsApp` : 'Message us on WhatsApp'; send.href = 'https://wa.me/923711023020?text=' + encodeURIComponent(l.length ? `Hello I Developer, I need: ${l.join(', ')}.` : 'Hello I Developer, I need help with: '); };
  let bodies = [];
  const { Engine, Bodies, Body, Composite } = Matter;
  pills.forEach((p, i) => { p.onclick = () => { p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); update(); if (bodies[i] && !still) { Body.setVelocity(bodies[i], { x: (Math.random() - .5) * 5, y: -9 }); Body.setAngularVelocity(bodies[i], (Math.random() - .5) * .12); } }; });
  function drop() {
    const sizes = pills.map(p => [p.offsetWidth, p.offsetHeight]);
    pit.classList.add('live');
    const W = pit.clientWidth, H = pit.clientHeight;
    const engine = Engine.create(), wall = { isStatic: true, friction: .6 };
    Composite.add(engine.world, [Bodies.rectangle(W / 2, H + 50, W * 2, 100, wall), Bodies.rectangle(-50, 0, 100, H * 6, wall), Bodies.rectangle(W + 50, 0, 100, H * 6, wall)]);
    bodies = pills.map((p, i) => { const [w, h] = sizes[i]; return Bodies.rectangle(Math.min(W - w / 2 - 8, Math.max(w / 2 + 8, W * ((i * .37 + .15) % 1))), -80 - i * 85, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: .35, friction: .4, angle: (i % 2 ? 1 : -1) * .25 }); });
    Composite.add(engine.world, bodies);
    if (matchMedia('(hover:hover)').matches) pit.addEventListener('pointermove', e => { const r = pit.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (const b of bodies) { const dx = b.position.x - x, dy = b.position.y - y, d = Math.hypot(dx, dy); if (d > 60 && d < 150 && Math.abs(e.movementX) > 6) Body.applyForce(b, b.position, { x: Math.sign(dx) * .012 * b.mass / 6, y: -.01 * b.mass / 6 }); } }, { passive: true });
    let on = true, w0 = W, last = 0; new IntersectionObserver(l => { on = l[0].isIntersecting; if (on) requestAnimationFrame(tick); }).observe(pit);
    function tick(t) {
      const dt = Math.min(33, t - last || 16); last = t; if (!still) Engine.update(engine, dt / 2), Engine.update(engine, dt / 2);
      bodies.forEach((b, i) => { pills[i].style.transform = `translate(${(b.position.x - sizes[i][0] / 2).toFixed(1)}px,${(b.position.y - sizes[i][1] / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`; });
      if (pit.clientWidth !== w0) { pit.classList.remove('live'); bodies = []; pills.forEach(p => { p.style.transform = ''; }); on = false; return; } // new width: fall back to the plain row
      if (on) requestAnimationFrame(tick);
    }
  }
  const io = new IntersectionObserver(l => { if (l[0].isIntersecting) { io.disconnect(); if (!still) document.fonts.ready.then(drop); } }, { threshold: .25 });
  io.observe(pit);
}
