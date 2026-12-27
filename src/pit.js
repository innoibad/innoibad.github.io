// The falling service names. Loaded only when the visitor gets near them.
import Matter from 'matter-js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quietPage = () => document.documentElement.classList.contains('still');

/* contact: service names fall in and pile up */
const pit = $('.pit');
if (pit) {
  const pills = $$('.pill', pit), send = $('#send');
  const update = () => { const l = pills.filter(p => p.getAttribute('aria-pressed') === 'true').map(p => p.textContent); send.textContent = l.length ? `Ask about ${l.length} ${l.length > 1 ? 'services' : 'service'} on WhatsApp` : 'Message us on WhatsApp'; send.href = 'https://wa.me/923711023020?text=' + encodeURIComponent(l.length ? `Hello I Developer, I need: ${l.join(', ')}.` : 'Hello I Developer, I need help with: '); };
  let bodies = [];
  const { Engine, Bodies, Body, Composite } = Matter;
  pills.forEach((p, i) => { p.onclick = () => { p.setAttribute('aria-pressed', p.getAttribute('aria-pressed') !== 'true'); update(); if (bodies[i] && !quietPage()) { Body.setVelocity(bodies[i], { x: (Math.random() - .5) * 5, y: -9 }); Body.setAngularVelocity(bodies[i], (Math.random() - .5) * .12); } }; });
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
      const dt = Math.min(33, t - last || 16); last = t; if (!quietPage()) Engine.update(engine, dt / 2), Engine.update(engine, dt / 2);
      bodies.forEach((b, i) => { pills[i].style.transform = `translate(${(b.position.x - sizes[i][0] / 2).toFixed(1)}px,${(b.position.y - sizes[i][1] / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`; });
      if (pit.clientWidth !== w0) { pit.classList.remove('live'); bodies = []; pills.forEach(p => { p.style.transform = ''; }); on = false; return; } // new width: fall back to the plain row
      if (on) requestAnimationFrame(tick);
    }
  }
  const io = new IntersectionObserver(l => { if (l[0].isIntersecting) { io.disconnect(); if (!quietPage()) document.fonts.ready.then(drop); } }, { threshold: .25 });
  io.observe(pit);
}
