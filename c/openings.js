// A festival card's opening: a full-screen scene that plays once on a tap (light the diyas, throw colours…),
// then the card. The tap is what lets the tune play: browsers block sound before one. The app draws the same scenes in
// app/lib/widgets/card_opening.dart (keep the two in step), but there they play by themselves.

const OPENINGS = {
  diyas: 'Tap to light the diyas', colours: 'Tap to throw colours', fireworks: 'Tap to light the fireworks',
  snow: 'Tap to light the tree', kites: 'Tap to fly the kites', lanterns: 'Tap to light the lanterns',
};
const PLAY_MS = 3000, IDLE_MS = 12000;
const C = { berry: '#B54B6A', rose: '#D9809A', blush: '#F5C8D4', orange: '#EF8A4E', cream: '#FFE9D6', mint: '#6DBFAE', lilac: '#A493D6', blue: '#7FA6E0', peach: '#F6B48A' };
const BRIGHT = [C.rose, C.mint, C.lilac, C.peach, C.blue, C.berry];
const sceneIsDark = (scene) => scene !== 'colours' && scene !== 'kites';

// Draws scene 360 wide on x (w × h CSS pixels): t goes round 0–1 while waiting, p goes 0–1 after the tap.
function drawOpening(x, w, height, scene, t, p) {
  const k = Math.min(w / 360, height / 560), h = height / k;
  const { sin, cos, max, min } = Math, TAU = 2 * PI;
  const r = (i) => { const v = sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const clamp = (v) => max(0, min(1, v));
  const part = (from, len) => clamp((p - from) / len);
  const ease = (v) => 1 - (1 - v) ** 3;
  const dot = (cx, cy, rad, c, a = 1) => { if (rad > 0 && a > 0) circle(x, cx, cy, rad, rgba(c, clamp(a))); };
  const egg = (cx, cy, ew, eh, c, a = 1) => oval(x, cx, cy, ew, eh, rgba(c, clamp(a)));
  const stroke = (c, lw, a = 1) => { x.strokeStyle = rgba(c, clamp(a)); x.lineWidth = lw; x.lineCap = 'round'; x.stroke(); };
  const line = (x0, y0, x1, y1, c, lw, a) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); stroke(c, lw, a); };
  const fill = (c, a = 1) => { x.fillStyle = c[0] === '#' ? rgba(c, clamp(a)) : c; x.fill(); };
  const shape = (draw) => { x.beginPath(); draw(); x.closePath(); };
  const halo = (cx, cy, rad, c, a) => {
    if (rad <= 0) return;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, rgba(c, clamp(a))); g.addColorStop(1, rgba(c, 0));
    circle(x, cx, cy, rad, g);
  };
  const sky = (top, bottom) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); x.fillStyle = g; x.fillRect(-2000, 0, 4360, h); };
  const stars = () => { for (let i = 0; i < 34; i++) dot(r(i) * 360, r(i + 50) * h * 0.8, 0.8 + r(i + 90) * 1.4, C.blush, 0.35 + 0.35 * sin(TAU * (t * 3 + r(i + 7)))); };

  function diya(cx, cy, s, lit, i) {
    if (lit > 0) halo(cx, cy - 30 * s, 78 * s * lit, C.peach, 0.55);
    x.save(); x.translate(cx, cy); x.scale(s, s);
    if (lit < 1) line(0, -15, 0, -23, C.cream, 2.5, 1 - lit);
    if (lit > 0) {
      x.save(); x.translate(0, -14); x.scale(lit * (1 + 0.05 * sin(TAU * (t * 13 + i / 5))), lit * (1 + 0.07 * sin(TAU * (t * 11 + i / 3))));
      shape(() => { x.moveTo(0, -42); x.bezierCurveTo(14, -23, 14, -7, 0, 0); x.bezierCurveTo(-14, -7, -14, -23, 0, -42); }); fill(C.orange);
      shape(() => { x.moveTo(0, -27); x.bezierCurveTo(7, -17, 7, -8, 0, -3); x.bezierCurveTo(-7, -8, -7, -17, 0, -27); }); fill(C.cream);
      x.restore();
    }
    shape(() => { x.moveTo(-46, -14); x.bezierCurveTo(-40, 21, 40, 21, 46, -14); x.bezierCurveTo(24, -6, -24, -6, -46, -14); }); fill(C.berry);
    shape(() => { x.moveTo(-46, -14); x.bezierCurveTo(-24, -6, 24, -6, 46, -14); x.bezierCurveTo(24, -21, -24, -21, -46, -14); }); fill(C.rose);
    for (const [a, b] of [[-20, 0], [0, 4], [20, 0]]) dot(a, b, 3, C.blush);
    x.restore();
  }

  const scenes = {
    diyas() {
      sky('#2A1730', '#4A2036'); stars();
      for (let i = 0; i < 15; i++) { const cx = i * 360 / 14, cy = 14 + 16 * sin(PI * (i % 7) / 7); dot(cx, cy, 10, i % 2 ? C.peach : C.blush); dot(cx, cy, 4.5, i % 2 ? C.orange : C.rose); }
      halo(180, h * 0.6, 300, C.peach, 0.4 * part(0.2, 0.6));
      diya(180, h * 0.56, 1.7, 1, 0);
      [[56, 0.70], [304, 0.70], [118, 0.76], [242, 0.76], [180, 0.80], [40, 0.83], [320, 0.83], [106, 0.88], [254, 0.88]].forEach(([cx, cy], i) => {
        // The hint sits among the lower ones until the tap: they come up with their light.
        const show = cy > 0.78 ? part(0.02, 0.1) : 1;
        if (show > 0) diya(cx, h * cy, 0.62 * show, ease(part(0.08 + i * 0.065, 0.12)), i + 1);
      });
    },
    colours() {
      sky('#FFFBF7', '#FCEDE6');
      for (let i = 0; i < 5; i++) {
        const cx = 180 + (i - 2) * 66, cy = h * (0.58 + (i % 2 ? 0.045 : 0)), up = 4 * sin(TAU * (t * 3 + i / 5));
        egg(cx, cy + 6, 66, 13, '#E9D5CC');
        shape(() => { x.moveTo(cx - 27, cy + 4); x.quadraticCurveTo(cx - 10, cy - 34 - up, cx, cy - 36 - up); x.quadraticCurveTo(cx + 10, cy - 34 - up, cx + 27, cy + 4); x.quadraticCurveTo(cx, cy + 10, cx - 27, cy + 4); });
        fill(BRIGHT[i]);
      }
      for (let i = 0; i < 18; i++) {
        const g = ease(part(i * 0.032, 0.3)); if (!g) continue;
        const cx = 20 + r(i + 3) * 320, cy = h * (0.08 + r(i + 21) * 0.84), size = (46 + r(i + 40) * 62) * g, c = BRIGHT[i % 6];
        for (let n = 0; n < 6; n++) { const a = n * PI / 3 + r(i + n) * 2; halo(cx + cos(a) * size * 0.45, cy + sin(a) * size * 0.45, size * (0.95 + r(i * 7 + n) * 0.35), c, 0.6); }
        for (let n = 0; n < 14; n++) { const a = r(i * 31 + n) * TAU, d = size * (0.9 + r(i * 17 + n) * 0.8); dot(cx + cos(a) * d, cy + sin(a) * d, 1.5 + r(n + i) * 3, c, 0.8); }
      }
    },
    fireworks() {
      sky('#241A2E', '#4A2036'); stars();
      [[180, 0.36], [86, 0.24], [276, 0.27], [120, 0.50], [252, 0.47], [180, 0.18], [60, 0.42], [306, 0.40]].forEach(([tx, ty], i) => {
        const from = 0.02 + i * 0.075, up = part(from, 0.16), x0 = 180 + (i - 3.5) * 26, ground = h * 0.68;
        if (up < 1 && i < 5) {
          const sx = 180 + (i - 2) * 42, cx = sx + (tx - sx) * ease(up), cy = ground + (h * ty - ground) * ease(up);
          if (up > 0) for (let n = 1; n < 7; n++) dot(cx, cy + 26 + n * 9, 3.4 - n * 0.4, C.peach, 1 - n / 7);
          line(cx, cy, cx, cy + 46, C.cream, 2, 0.8);
          x.beginPath(); x.roundRect(cx - 7.5, cy - 17, 15, 34, 3); fill(BRIGHT[i]);
          shape(() => { x.moveTo(cx - 10, cy - 16); x.lineTo(cx, cy - 33); x.lineTo(cx + 10, cy - 16); }); fill(C.blush);
          if (!up) dot(cx, cy + 48, 2.5 + 1.5 * sin(TAU * (t * 12 + i / 3)), C.orange);
        } else if (up > 0 && up < 1) {
          const cx = x0 + (tx - x0) * ease(up), cy = h + (h * ty - h) * ease(up); line(cx, cy, cx, cy + 24, C.peach, 3, 0.9);
        }
        const g = part(from + 0.16, 0.34);
        if (g > 0 && g < 1) {
          const cy = h * ty, size = 74 + r(i) * 40, c = BRIGHT[(i * 5 + 3) % 6], e = ease(g), a = 1 - g * g;
          halo(tx, cy, size * 1.1, c, 0.35 * a);
          for (let n = 0; n < 18; n++) {
            const dx = cos(n * PI / 9) * size * e, dy = sin(n * PI / 9) * size * e;
            line(tx + dx * 0.55, cy + dy * 0.55 + 14 * g * g, tx + dx, cy + dy + 22 * g * g, c, 2.4, a);
            dot(tx + dx, cy + dy + 22 * g * g, 2.8, C.cream, a);
            if (n % 2 === 0) dot(tx + dx * 0.42, cy + dy * 0.42, 2, C.blush, a);
          }
        }
      });
    },
    snow() {
      sky('#241A2E', '#4C4468'); stars();
      const base = h * 0.74, all = ease(part(0.55, 0.25));
      egg(180, h * 0.84, 900, h * 0.24, '#F3ECF2');
      x.fillRect(-2000, h * 0.86, 4360, h * 0.14);
      halo(180, base - 130, 240, C.peach, 0.45 * all);
      x.fillStyle = '#8A5A44'; x.fillRect(169, base - 9, 22, 34);
      [[0, 172, 92], [-58, 138, 84], [-112, 100, 78]].forEach(([y, tw, tall], i) => {
        shape(() => { x.moveTo(180, base + y - tall); x.lineTo(180 + tw / 2, base + y); x.quadraticCurveTo(180, base + y + 14, 180 - tw / 2, base + y); });
        fill(mix('#2F7566', '#4A9A88', i / 2));
      });
      [[-58, -8], [-18, 2], [26, -4], [62, -10], [-40, -52], [2, -44], [40, -56], [-24, -98], [18, -92], [0, -134]].forEach(([bx, by], i) => {
        const on = ease(part(0.05 + i * 0.05, 0.08)), cx = 180 + bx, cy = base + by;
        if (on > 0) halo(cx, cy, 24 * on, BRIGHT[i % 6], 0.8 * (0.8 + 0.2 * sin(TAU * (t * 9 + i / 4))));
        circle(x, cx, cy, 6, mix('#5C6B6E', BRIGHT[i % 6], on));
        if (on > 0) dot(cx - 1.8, cy - 1.8, 1.8, C.cream, on);
      });
      const sy = base - 194;
      if (all > 0) halo(180, sy, 62 * all, C.cream, 0.8);
      shape(() => { for (let n = 0; n < 10; n++) { const a = -PI / 2 + n * PI / 5, d = n % 2 ? 7.5 : 17; x.lineTo(180 + cos(a) * d, sy + sin(a) * d); } });
      fill(mix('#8C7F8E', C.peach, all));
      for (let i = 0; i < 60; i++) {
        const a = i < 26 ? 0.85 : 0.85 * part(0.1, 0.4); if (!a) continue;
        dot(r(i + 70) * 360 + 10 * sin(TAU * (t * 2 + r(i))), ((r(i) + t * (1 + i % 3)) % 1) * h, 1.4 + r(i + 30) * 2.4, '#FFFFFF', a);
      }
    },
    kites() {
      sky('#CFE4F2', '#FCEDE6');
      [[70, 0.40], [290, 0.34], [190, 0.12]].forEach(([cx, cy], i) => {
        const at = cx + 12 * sin(TAU * (t + i / 3));
        for (const [dx, cw] of [[-24, 44], [0, 60], [26, 42]]) egg(at + dx, h * cy, cw, cw * 0.5, '#FFFFFF', 0.75);
      });
      [[180, 0.42, 1.25], [84, 0.30, 0.9], [282, 0.24, 1.0], [60, 0.56, 0.75], [306, 0.52, 0.85], [140, 0.16, 0.7], [232, 0.66, 0.7]].forEach(([tx, ty, s], i) => {
        // The first is already up, low; the rest climb in from below.
        const g = ease(part(i * 0.06, 0.45)), from = i ? h + 90 : h * 0.56;
        const cx = tx + 9 * sin(TAU * (t * 2 + i / 7)) + (i ? (1 - g) * (i % 2 ? -60 : 60) : 0), cy = from + (h * ty - from) * g + 6 * sin(TAU * (t * 3 + i / 5));
        x.beginPath(); x.moveTo(cx, cy + 10); x.quadraticCurveTo(cx + (180 - cx) * 0.2, cy + (h - cy) * 0.6, 180, h + 20); stroke('#7A5560', 1, 0.45);
        x.save(); x.translate(cx, cy); x.rotate(0.18 * sin(TAU * (t * 2 + i / 4)) + (i % 2 ? -0.12 : 0.12)); x.scale(s, s);
        const a = BRIGHT[i % 6], b = BRIGHT[(i + 2) % 6];
        shape(() => { x.moveTo(0, -46); x.lineTo(38, 0); x.lineTo(0, 46); x.lineTo(-38, 0); }); fill(a);
        shape(() => { x.moveTo(0, -46); x.lineTo(38, 0); x.lineTo(0, 0); }); fill(b);
        shape(() => { x.moveTo(0, 46); x.lineTo(-38, 0); x.lineTo(0, 0); }); fill(b);
        x.beginPath(); x.moveTo(0, -46); x.lineTo(0, 46); x.moveTo(-38, 0); x.quadraticCurveTo(0, -14, 38, 0); stroke(C.cream, 1.6);
        const sway = 8 * sin(TAU * (t * 4 + i / 3));
        x.beginPath(); x.moveTo(0, 46); x.bezierCurveTo(sway, 60, -sway, 74, sway, 90); stroke(a, 2);
        for (const y of [62, 78]) { shape(() => { x.moveTo(-7, y - 4); x.lineTo(7, y + 4); x.lineTo(7, y - 4); x.lineTo(-7, y + 4); }); fill(b); }
        x.restore();
      });
    },
    lanterns() {
      sky('#241A2E', '#3F2A50'); stars();
      const all = part(0.1, 0.6), my = h * 0.41, rope = (v) => h * 0.53 + 26 * sin(PI * v / 360);
      halo(180, my, 130, C.cream, 0.25 + 0.35 * all);
      crescent(x, 180, my, 56, 24, -14, 47); fill(C.cream);
      x.beginPath(); for (let v = 0; v <= 360; v += 12) x.lineTo(v, rope(v)); stroke(C.blush, 1.6, 0.7);
      for (let i = 0; i < 7; i++) {
        const cx = 30 + i * 50, lit = ease(part(0.06 + i * 0.085, 0.14)), c = BRIGHT[i % 6], drop = i % 2 ? 34 : 14;
        x.save(); x.translate(cx, rope(cx)); x.rotate(0.08 * sin(TAU * (t * 3 + i / 7)));
        line(0, 0, 0, drop, C.blush, 1.4, 0.8);
        if (lit > 0) halo(0, drop + 26, 56 * lit, c, 0.75);
        shape(() => { x.moveTo(-9, drop + 8); x.quadraticCurveTo(-24, drop + 27, -9, drop + 46); x.lineTo(9, drop + 46); x.quadraticCurveTo(24, drop + 27, 9, drop + 8); });
        fill(mix('#5B4A66', c, lit));
        egg(0, drop + 28, 13, 24, C.cream, 0.12 + 0.8 * lit);
        x.beginPath(); x.roundRect(-10, drop + 3, 20, 6, 2); fill(C.peach);
        x.beginPath(); x.roundRect(-8, drop + 45, 16, 5, 2); fill(C.peach);
        line(0, drop + 50, 0, drop + 60, C.peach, 2);
        x.restore();
      }
    },
  };
  x.save(); x.translate((w - 360 * k) / 2, 0); x.scale(k, k); scenes[scene](); x.restore();
}

// Shows the scene over the page. onPlay runs inside the tap (so the tune may play); the scene removes itself at the end.
function playOpening(scene, title, note, onPlay) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const env = document.createElement('div'), cv = document.createElement('canvas');
  env.className = 'scene ' + scene + (sceneIsDark(scene) ? ' dark' : ''); // on the snow the words need dark letters
  env.tabIndex = 0; env.setAttribute('role', 'button');
  const add = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; env.append(e); return e; };
  env.append(cv);
  const words = [add('p', 'title', title), add('small', 'hint', OPENINGS[scene])];
  if (note) words.push(add('small', 'seen', note));
  document.body.append(env);
  document.body.style.overflow = 'hidden';
  const x = cv.getContext('2d'), begun = performance.now();
  let played = 0, done = false;
  function end() { if (done) return; done = true; env.remove(); document.body.style.overflow = ''; }
  function frame(now) {
    if (done) return;
    const w = env.clientWidth, h = env.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const p = played ? Math.min(1, Math.max(0, (now - played) / PLAY_MS)) : 0;
    x.setTransform(d, 0, 0, d, 0, 0);
    drawOpening(x, w, h, scene, still ? 0 : ((now - begun) / IDLE_MS) % 1, p);
    for (const e of words) e.style.opacity = Math.max(0, 1 - p * 5);
    env.style.opacity = Math.min(1, (1 - p) / 0.12);
    if (p >= 1) return end();
    if (!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (still) addEventListener('resize', () => requestAnimationFrame(frame));
  function start() {
    if (played) return;
    played = performance.now(); onPlay();
    if (still) return end();
    // Even if the browser stops drawing (a hidden tab), the card shows.
    setTimeout(end, PLAY_MS + 1500);
  }
  env.addEventListener('click', start);
  env.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); } });
}
