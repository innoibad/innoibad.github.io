// 3D scene: one flock of blocks that rebuilds itself into each service.
// Build: esbuild src/scene.js --bundle --minify --format=iife --outfile=scene.js
import {
  WebGLRenderer, Scene, PerspectiveCamera, InstancedMesh, MeshStandardMaterial, Group, Object3D,
  Color, Vector3, HemisphereLight, DirectionalLight, SRGBColorSpace, PCFShadowMap, DynamicDrawUsage,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ---------- shapes: lists of [x, y, z, colour slot] ---------- */
// colour slots: a = marigold, b = main, c = second
const P = [];
const box = (o, x0, x1, y0, y1, z0, z1, c) => {
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) o.push([x, y, z, c]);
};

function letterI() {
  const o = [];
  box(o, -4, 4, 6, 7, -1, 1, 'a');
  box(o, -4, 4, -7, -6, -1, 1, 'a');
  box(o, -1, 1, -5, 5, -1, 1, 'a');
  return o;
}
function web() {
  const o = [];
  box(o, -8, 8, -6, 4, 0, 0, 'b');
  box(o, -8, 8, 5, 6, 0, 1, 'c');
  [-7, -5, -3].forEach(x => o.push([x, 5.5, 2, 'a']));
  box(o, -7, -1, 1, 3, 1, 1, 'a');
  box(o, -7, -2, -1, -1, 1, 1, 'c');
  box(o, -7, -4, -3, -3, 1, 1, 'c');
  box(o, 2, 7, -4, 3, 1, 2, 'c');
  return o;
}
function seo() {
  const o = [];
  for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) {
    const r = Math.hypot(x + 1.5, y - 1.5);
    if (r > 5.3 && r < 7) for (let z = -1; z <= 1; z++) o.push([x, y, z, 'b']);
  }
  for (let i = 0; i < 5; i++) box(o, 4 + i, 5 + i, -5 - i, -4 - i, -1, 1, 'a');
  box(o, -5, -4, -2, 0, 0, 1, 'c');
  box(o, -2, -1, -2, 2, 0, 1, 'c');
  box(o, 1, 2, -2, 4, 0, 1, 'a');
  return o;
}
function marketing() {
  const o = [];
  for (let x = -5; x <= 3; x++) {
    const R = 1.7 + (x + 5) * 0.52;
    for (let y = -7; y <= 7; y++) for (let z = -7; z <= 7; z++) {
      const r = Math.hypot(y, z);
      if (r <= R && r > R - 1.15) o.push([x, y, z, x > 2 ? 'a' : 'b']);
    }
  }
  box(o, -8, -6, -1, 1, -1, 1, 'c');
  box(o, -5, -4, -6, -2, 0, 1, 'c');
  for (let i = -3; i <= 3; i++) o.push([7 - Math.abs(i) * 0.35, i, 0, 'a']);
  for (let i = -5; i <= 5; i++) o.push([9.4 - Math.abs(i) * 0.4, i, 0, 'a']);
  return o;
}
function business() {
  const o = [];
  for (let x = -8; x <= 8; x++) {
    const c = Math.floor((x + 8) / 2) % 2 ? 'b' : 'a';
    o.push([x, 6, 0, c], [x, 5, 1, c], [x, 4, 2, c], [x, 3, 3, c]);
    if (Math.floor((x + 8) / 2) % 2 === 0) o.push([x, 2, 3, c]);
  }
  for (let x = -7; x <= 7; x++) for (let y = -6; y <= 2; y++) {
    const door = x >= 2 && x <= 5 && y <= 0;
    const glass = x >= -5 && x <= -1 && y >= -3 && y <= 0;
    if (!door && !glass) o.push([x, y, 0, 'b']);
    if (glass) o.push([x, y, -1, 'c']);
    if (door) o.push([x, y, -1, 'a']);
  }
  box(o, -8, 8, -7, -7, -1, 3, 'c');
  return o;
}
function accounts() {
  const o = [];
  for (let x = -8; x <= 4; x++) for (let y = -8; y <= 7; y++) for (let z = -4; z <= 4; z++) {
    const h = Math.hypot(x + 2, y - 2.5, z);
    if (h <= 3.35 && h > 2.2) o.push([x, y, z, 'a']);
    const s = Math.hypot((x + 2) / 6.3, (y + 8) / 7.2, z / 3.2);
    if (s <= 1 && h > 3.35 && (s > 0.6 || Math.abs(z) > 1)) o.push([x, y, z, 'b']);
  }
  box(o, 3, 9, 3, 7, 1, 2, 'c');
  o.push([4, 2, 1, 'c'], [4, 2, 2, 'c'], [4, 1, 1, 'c']);
  [4, 6, 8].forEach(x => o.push([x, 5, 3, 'a']));
  return o;
}
function editing() {
  const o = [];
  const clip = (x0, x1, y, c) => box(o, x0, x1, y, y + 2, 0, 1, c);
  clip(-9, -4, 3, 'b'); clip(-2, 3, 3, 'c'); clip(5, 9, 3, 'b');
  clip(-9, -1, -1, 'c'); clip(1, 9, -1, 'b');
  for (let x = -9; x <= 9; x++) {
    const h = Math.round(1.2 + 1.3 * Math.abs(Math.sin(x * 1.3)));
    box(o, x, x, -4 - h, -4 + h - 1, 0, 0, x % 2 ? 'b' : 'c');
  }
  box(o, 0, 0, -7, 7, 3, 3, 'a');
  box(o, -1, 1, 7, 7, 3, 3, 'a'); box(o, -1, 1, -7, -7, 3, 3, 'a');
  return o;
}
function aivideo() {
  const o = [];
  for (let x = -8; x <= 6; x++) for (let y = -6; y <= 4; y++) {
    const edge = x === -8 || x === 6 || y === -6 || y === 4;
    o.push([x, y, 0, edge ? 'c' : 'b']);
    if (edge) o.push([x, y, 1, 'c']);
  }
  for (let x = -3; x <= 2; x++) for (let y = -4; y <= 2; y++)
    if (Math.abs(y + 1) <= (2 - x) * 0.62 + 0.3) box(o, x, x, y, y, 1, 2, 'a');
  const star = (cx, cy, n) => {
    for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++)
      if (Math.sqrt(Math.abs(x)) + Math.sqrt(Math.abs(y)) <= Math.sqrt(n) + 0.3) box(o, cx + x, cx + x, cy + y, cy + y, 2, 3, 'a');
  };
  star(7, 5, 3); star(3, 8, 1);
  return o;
}

const SHAPES = { i: letterI(), web: web(), seo: seo(), marketing: marketing(), business: business(), accounts: accounts(), editing: editing(), aivideo: aivideo() };
const N = Math.max(...Object.values(SHAPES).map(s => s.length));

// On blue the main blocks are white; on white they are blue.
const PALETTES = {
  blue: { a: new Color('#ffc21f'), b: new Color('#ffffff'), c: new Color('#86a4ff') },
  white: { a: new Color('#ffbd14'), b: new Color('#1b3fd6'), c: new Color('#7f9dfa') },
};

/* ---------- scene ---------- */
const calmQuery = matchMedia('(prefers-reduced-motion: reduce)');
let paused = calmQuery.matches;

function start() {
  const canvas = document.createElement('canvas');
  canvas.id = 'scene';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch { return; } // no WebGL: the page stays readable without the scene
  document.body.prepend(canvas);
  document.documentElement.classList.add('has-3d');

  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const FOV = 28;
  const camera = new PerspectiveCamera(FOV, 1, 10, 10000);
  scene.add(new HemisphereLight('#ffffff', '#a9b8f5', 2.1));
  const sun = new DirectionalLight('#ffffff', 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 1.2;
  scene.add(sun, sun.target);

  const group = new Group();
  scene.add(group);
  const mesh = new InstancedMesh(new RoundedBoxGeometry(0.94, 0.94, 0.94, 2, 0.13), new MeshStandardMaterial({ roughness: 0.42 }), N);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  group.add(mesh);

  const blocks = Array.from({ length: N }, () => {
    const a = Math.random() * Math.PI * 2, r = 14 + Math.random() * 16;
    const p = new Vector3(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 24);
    return {
      now: p.clone(), from: p.clone(), to: p.clone(), s: 0, s0: 0, s1: 0, delay: 0,
      col: new Color('#ffffff'), c0: new Color('#ffffff'), c1: new Color('#ffffff'),
      spin: new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(7),
      arc: new Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, 3 + Math.random() * 9),
    };
  });

  let shapeName = '', paletteName = '', t0 = 0;
  const DUR = 0.95, SPREAD = 0.45;
  function morph(name, palette, now) {
    if (name === shapeName && palette === paletteName) return;
    shapeName = name; paletteName = palette;
    const pts = SHAPES[name], pal = PALETTES[palette];
    // spread the used points over the whole flock so that every part of it moves
    const step = N / pts.length;
    const used = new Map();
    pts.forEach((p, k) => used.set(Math.floor(k * step), p));
    t0 = now;
    blocks.forEach((b, i) => {
      const p = used.get(i), spare = pts[i % pts.length], q = p || spare;
      b.from.copy(b.now); b.s0 = b.s; b.c0.copy(b.col);
      b.to.set(q[0], q[1], q[2]); b.s1 = p ? 1 : 0; b.c1.copy(pal[q[3]]);
      b.delay = ((q[0] + 9) / 18 * 0.7 + Math.random() * 0.3) * SPREAD;
    });
  }

  /* ---------- where the object sits: it follows empty "stage" boxes in the page ---------- */
  const stages = [...document.querySelectorAll('.stage')];
  let stage = null, W = 0, H = 0, maxRatio = 1.75;
  const pos = new Vector3(), off = new Vector3(), goal = new Vector3();
  let scale = 1, scaleOff = 0, sized = false;

  function resize() {
    W = document.documentElement.clientWidth; H = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, maxRatio));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.position.z = H / 2 / Math.tan(FOV * Math.PI / 360); // 1 unit = 1 CSS pixel
    camera.far = camera.position.z * 3;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', () => { resize(); wake(); });
  resize();

  const visible = r => Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) / r.height;
  function place(dt) {
    let best = stage, bestV = stage ? visible(stage.getBoundingClientRect()) + 0.15 : 0;
    for (const s of stages) { const v = visible(s.getBoundingClientRect()); if (v > bestV) { best = s; bestV = v; } }
    if (!best) return false;
    const r = best.getBoundingClientRect();
    goal.set(r.left + r.width / 2 - W / 2, H / 2 - (r.top + r.height / 2), 0);
    const size = Math.min(r.width / 21, r.height / 21);
    if (best !== stage) {
      if (sized && !paused) { off.copy(pos).sub(goal); scaleOff = scale - size; }
      stage = best; sized = true;
    }
    const k = paused ? 0 : Math.exp(-dt * 4.5);
    off.multiplyScalar(k); scaleOff *= k;
    pos.copy(goal).add(off); scale = size + scaleOff;
    return visible(r) > 0 || off.length() > 2;
  }

  /* ---------- pointer ---------- */
  const mouse = { x: 0, y: 0, nx: 0, ny: 0, heat: 0 };
  const local = new Vector3();
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => {
    mouse.x = e.clientX - W / 2; mouse.y = H / 2 - e.clientY; mouse.heat = 1;
  }, { passive: true });

  /* ---------- which shape to show ---------- */
  // a service page names its own shape on the hero stage
  const firstShape = document.querySelector('.stage[data-stage=hero]')?.dataset.shape || 'web';
  let heroShape = 'i', serviceShape = 'web';
  const articles = [...document.querySelectorAll('.services [data-shape]')];
  function pickService() {
    const line = innerWidth > 800 ? H * 0.5 : H * 0.62;
    if (!articles.length) return;
    let best = articles[0], d = Infinity;
    for (const a of articles) {
      const r = a.getBoundingClientRect(), m = Math.abs((r.top + r.bottom) / 2 - line);
      if (m < d) { d = m; best = a; }
    }
    if (best.classList.contains('on')) return;
    articles.forEach(a => a.classList.toggle('on', a === best));
    serviceShape = best.dataset.shape;
  }
  addEventListener('hero-shape', e => { heroShape = e.detail; wake(); });

  /* ---------- project screens lean back and stand up as they arrive ---------- */
  const screens = [...document.querySelectorAll('.screen')].map(el => ({ el, x: 0, y: 0, tx: 0, ty: 0 }));
  screens.forEach(s => {
    s.el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = s.el.getBoundingClientRect();
      s.tx = ((e.clientX - r.left) / r.width - 0.5) * 14; s.ty = ((e.clientY - r.top) / r.height - 0.5) * -10;
    });
    s.el.addEventListener('pointerleave', () => { s.tx = s.ty = 0; });
  });
  function leanScreens(dt) {
    const k = 1 - Math.exp(-dt * 8);
    for (const s of screens) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) continue;
      const p = Math.min(1, Math.max(0, (H * 1.02 - r.top) / (H * 0.6)));
      const e = paused ? 1 : 1 - (1 - p) ** 2;
      s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k;
      const side = Number(s.el.dataset.side || 0);
      s.el.firstElementChild.style.transform = paused ? 'none' :
        `rotateX(${((1 - e) * 48 + s.y).toFixed(2)}deg) rotateY(${((1 - e) * side + s.x).toFixed(2)}deg) translateZ(${((1 - e) * -160).toFixed(1)}px)`;
    }
  }

  /* ---------- frame ---------- */
  const dummy = new Object3D();
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  let last = 0, clock = 0, raf = 0, drawn = true;
  function frame(ms) {
    raf = 0;
    const dt = Math.min(0.1, (ms - last) / 1000 || 0.016); last = ms; clock += dt;
    if (heroShape === 'i' && clock > 2.3) heroShape = firstShape;
    pickService();
    leanScreens(dt);
    const show = place(dt);
    if (stage) {
      const kind = stage.dataset.stage;
      morph(kind === 'hero' ? heroShape : kind === 'services' ? serviceShape : 'i', stage.dataset.on, clock);
    }
    if (show) { draw(dt); drawn = true; watchSpeed(ms); }
    else if (drawn) { renderer.clear(); drawn = false; }
    if (!paused && !document.hidden) raf = requestAnimationFrame(frame);
  }

  // Slower devices: lower the resolution first, then drop the shadows.
  let level = 0, count = 0, since = 0;
  function watchSpeed(ms) {
    if (paused || document.hidden || level === 2) return;
    if (!count++) { since = ms; return; }
    if (count < 60) return;
    const avg = (ms - since) / (count - 1);
    count = 0;
    if (avg < 26 || avg > 400) return; // over 400 ms the browser itself is holding frames back
    level++;
    if (level === 1) { maxRatio = 1; resize(); }
    else { renderer.shadowMap.enabled = false; mesh.material.needsUpdate = true; }
  }

  function draw(dt) {
    const k = 1 - Math.exp(-dt * 5);
    mouse.nx += (mouse.x / W - mouse.nx) * k; mouse.ny += (mouse.y / H - mouse.ny) * k;
    group.position.copy(pos); group.scale.setScalar(scale);
    group.rotation.y = paused ? -0.45 : -0.32 + Math.sin(clock * 0.55) * 0.3 + mouse.nx * 0.7;
    group.rotation.x = paused ? 0.22 : 0.18 + Math.sin(clock * 0.4) * 0.06 - mouse.ny * 0.45;
    group.updateMatrixWorld();
    const R = scale * 16;
    sun.position.set(pos.x - R * 0.7, pos.y + R * 1.1, R * 1.5); sun.target.position.copy(pos);
    Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 5 });
    sun.shadow.camera.updateProjectionMatrix();

    mouse.heat *= Math.exp(-dt * 0.9);
    group.worldToLocal(local.set(mouse.x, mouse.y, 0));

    for (let i = 0; i < N; i++) {
      const b = blocks[i];
      const raw = paused ? 1 : Math.min(1, Math.max(0, (clock - t0 - b.delay) / DUR));
      const t = ease(raw), hump = Math.sin(Math.PI * t);
      b.now.lerpVectors(b.from, b.to, t);
      b.s = b.s0 + (b.s1 - b.s0) * t;
      b.col.lerpColors(b.c0, b.c1, t);
      dummy.position.copy(b.now).addScaledVector(b.arc, hump);
      dummy.rotation.set(b.spin.x * hump, b.spin.y * hump, b.spin.z * hump);
      if (mouse.heat > 0.02 && !paused) {
        const dx = b.now.x - local.x, dy = b.now.y - local.y, d = Math.hypot(dx, dy);
        if (d < 4.2) {
          const f = (1 - d / 4.2) ** 2 * mouse.heat;
          dummy.position.x += dx * f * 0.6; dummy.position.y += dy * f * 0.6; dummy.position.z += f * 4.5;
          dummy.rotation.x += f * b.spin.x * 0.25; dummy.rotation.y += f * b.spin.y * 0.25;
        }
      }
      dummy.scale.setScalar(Math.max(b.s, 0.0001));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, b.col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange', wake);
  addEventListener('scroll', wake, { passive: true });

  const toggle = document.getElementById('motion');
  const label = () => { toggle.textContent = paused ? 'Play motion' : 'Pause motion'; };
  toggle.hidden = false; label();
  toggle.addEventListener('click', () => { paused = !paused; label(); wake(); });
  calmQuery.addEventListener('change', e => { paused = e.matches; label(); wake(); });

  // Opening: the blocks gather into the letter I, then the I builds the first service.
  if (paused) heroShape = firstShape;
  wake();
}
start();
