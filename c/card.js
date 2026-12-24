// The card drawn the way the app draws it (WishCardArt in app/lib/widgets/card_art.dart, 360 × 450):
// layout, palette, decoration, each text's font / size / colour, the sender's own words and where they put
// the photo when the sender sent it along; without one the 3D cake (or rings) is where the photo is, as the app does
// for someone without a photo; the drawn ones below are for a picture that doesn't load. Keep this in step with card_art.dart and floral.dart.

const CARD_W = 360, CARD_H = 450;
const PALETTES = [ // bg, ink, accent, soft, gold (same order as the app's cardPalettes)
  ['#FCEDE6', '#5A2333', '#B8506A', '#F6D3D9', '#D8A64A'], ['#F7ECE2', '#4A2A1E', '#B5603F', '#F1D6C6', '#E9C27A'],
  ['#FAF4EA', '#3E2E1F', '#A67C3D', '#F1E3C6', '#C9A24E'], ['#F5ECEE', '#4A2638', '#8E4B6B', '#EBD3DD', '#D8B585'],
  ['#5B1A1F', '#F8E1C6', '#F2A93B', '#7A2A30', '#F2C46B'], ['#F6EEE6', '#3F2A20', '#8A5A44', '#EBDACB', '#E3BE8A'],
  ['#EAF5F0', '#1F4A3F', '#3F9E8C', '#CDEBE1', '#D8A64A'], ['#241A2E', '#F3E6F5', '#E07A93', '#3A2A48', '#F2C46B'],
];
const LAYOUTS = ['polaroid', 'wreath', 'marigold', 'minimal', 'balloons', 'letter', 'milestone', 'rings', 'shayari', 'postcard', 'classic', 'framed', 'banner'];
const DECORS = ['flowers', 'hearts', 'sparkles', 'confetti', 'balloons', 'marigolds', 'stars', 'leaves', 'dots', 'ribbons', 'petals', 'none'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SCRIPT = "'Dancing Script',cursive", SERIF = "'Playfair Display',serif";
const PETAL = '#F0A3AE', LEAF = '#7E9B6E', CREAM = '#F7D9A8', LINE = '#F1E6E1';
const PI = Math.PI;

function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; }
function mix(a, b, t) {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const ch = (s) => Math.round((x >> s & 255) + ((y >> s & 255) - (x >> s & 255)) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hash(s) { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; }

function paint(w, h, draw) {
  const cv = document.createElement('canvas'), r = Math.max(2, Math.ceil(window.devicePixelRatio || 1));
  cv.width = Math.round(w * r); cv.height = Math.round(h * r);
  cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.style.display = 'block';
  const x = cv.getContext('2d'); x.scale(r, r); draw(x, w, h);
  return cv;
}
function circle(x, cx, cy, r, fill) { x.beginPath(); x.arc(cx, cy, r, 0, 2 * PI); x.fillStyle = fill; x.fill(); }
function oval(x, cx, cy, w, h, fill) { x.beginPath(); x.ellipse(cx, cy, w / 2, h / 2, 0, 0, 2 * PI); x.fillStyle = fill; x.fill(); }
// A soft glow (the app blurs a circle; a fading gradient looks the same and works everywhere).
function glow(x, cx, cy, r, colour, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r * 1.3);
  g.addColorStop(0, rgba(colour, a)); g.addColorStop(0.65, rgba(colour, a * 0.8)); g.addColorStop(1, rgba(colour, 0));
  circle(x, cx, cy, r * 1.3, g);
}

// The warm artwork: a frosted cake with candles, or two gold rings with petals (floral.dart _ArtPainter).
function drawArt(x, w, h, anniversary) {
  const g = x.createRadialGradient(w / 2, h * 0.35, 0, w / 2, h * 0.35, 1.1 * Math.min(w, h));
  g.addColorStop(0, '#F4CFA0'); g.addColorStop(0.55, '#C98E74'); g.addColorStop(1, '#6E3B35');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const rnd = seeded(anniversary ? 7 : 3);
  for (let i = 0; i < 22; i++) {
    const cx = rnd() * w, cy = rnd() * h * 0.62, r = w * (0.025 + rnd() * 0.065);
    glow(x, cx, cy, r, '#FFDDA0', 0.22 + rnd() * 0.35);
  }
  anniversary ? rings(x, w, h) : cake(x, w, h);
}
function cake(x, w, h) {
  oval(x, w / 2, h * 0.86, w * 0.86, h * 0.12, '#FDF3EA');
  x.strokeStyle = '#D9B9A5'; x.lineWidth = 1; x.stroke();
  const L = w * 0.18, T = h * 0.5, W = w * 0.64, H = h * 0.34;
  const lg = x.createLinearGradient(L, 0, L + W, 0);
  lg.addColorStop(0, '#F1E4D8'); lg.addColorStop(0.45, '#FFFCF7'); lg.addColorStop(1, '#E6D3C3');
  x.beginPath(); x.roundRect(L, T, W, H, w * 0.04); x.fillStyle = lg; x.fill();
  oval(x, w / 2, h * 0.5, w * 0.64, h * 0.1, '#FFF4EA');
  x.beginPath(); x.moveTo(L, h * 0.5);
  for (let i = 0; i < 7; i++) {
    const x0 = L + W * i / 7, x1 = L + W * (i + 1) / 7, d = h * (i % 2 === 0 ? 0.1 : 0.06);
    x.lineTo(x0, h * 0.52);
    x.quadraticCurveTo(x0, h * 0.5 + d, (x0 + x1) / 2, h * 0.5 + d);
    x.quadraticCurveTo(x1, h * 0.5 + d, x1, h * 0.52);
  }
  x.lineTo(L + W, h * 0.47); x.lineTo(L, h * 0.47); x.closePath(); x.fillStyle = '#FFFDF8'; x.fill();
  oval(x, w / 2, h * 0.49, w * 0.64, h * 0.09, '#FFFDF8');
  const rnd = seeded(11), sprinkles = ['#F1A7B5', '#F7C46B', '#B8E0D2', '#D9C8F0', '#F08A5D'];
  for (let i = 0; i < 16; i++) circle(x, L + 6 + rnd() * (W - 12), h * 0.62 + rnd() * h * 0.12, w * 0.009, sprinkles[i % 5]);
  for (let i = 0; i < 18; i++) circle(x, L + 3 + i * (W - 6) / 17, T + H - h * 0.015, w * 0.016, sprinkles[i % 5]);
  for (let i = 0; i < 5; i++) {
    const cx = w * (0.3 + i * 0.1), top = h * (0.27 + (i % 2 ? 0.03 : 0)), cl = cx - w * 0.016, cw = w * 0.032, ch = h * 0.49 - top;
    x.beginPath(); x.roundRect(cl, top, cw, ch, 2); x.fillStyle = '#FFFBF6'; x.fill();
    x.strokeStyle = '#E88A9C'; x.lineWidth = 1.6;
    for (let s = 0; s < 4; s++) { const y = top + s * (ch / 4) + 2; x.beginPath(); x.moveTo(cl, y + 4); x.lineTo(cl + cw, y); x.stroke(); }
    const fx = cx, fy = top - h * 0.04;
    glow(x, fx, fy, w * 0.06, '#FFD27A', 0.35);
    x.beginPath(); x.moveTo(fx, fy - h * 0.04);
    x.quadraticCurveTo(fx + w * 0.025, fy, fx, fy + h * 0.025);
    x.quadraticCurveTo(fx - w * 0.025, fy, fx, fy - h * 0.04);
    x.fillStyle = '#FFB347'; x.fill();
    circle(x, fx, fy + h * 0.008, w * 0.008, '#FFF3C4');
  }
}
function rings(x, w, h) {
  const rnd = seeded(5);
  for (let i = 0; i < 9; i++) {
    const cx = w * (0.1 + rnd() * 0.8), cy = h * (0.68 + rnd() * 0.25), a = rnd() * PI;
    x.save(); x.translate(cx, cy); x.rotate(a); oval(x, 0, 0, w * 0.09, w * 0.055, mix('#D8576F', '#F1A7B5', rnd())); x.restore();
  }
  for (const cx of [w * 0.4, w * 0.6]) {
    const cy = h * 0.5, r = w * 0.17;
    let s = '#D8A64A';
    if (x.createConicGradient) {
      s = x.createConicGradient(0, cx, cy);
      [['#F6DB94', 0], ['#C9963E', 0.25], ['#FFF0C2', 0.5], ['#B98228', 0.75], ['#F6DB94', 1]].forEach(([c, t]) => s.addColorStop(t, c));
    }
    x.beginPath(); x.arc(cx, cy, r, 0, 2 * PI); x.strokeStyle = s; x.lineWidth = w * 0.045; x.stroke();
  }
  const dx = w * 0.6, dy = h * 0.5 - w * 0.2;
  x.beginPath(); x.moveTo(dx, dy - w * 0.04); x.lineTo(dx + w * 0.035, dy); x.lineTo(dx, dy + w * 0.03); x.lineTo(dx - w * 0.035, dy); x.closePath();
  x.fillStyle = '#FFFFFF'; x.fill();
  x.strokeStyle = '#FFF6D6'; x.lineWidth = 1.4; x.lineCap = 'round';
  for (const [px, py] of [[0.2, 0.25], [0.82, 0.3], [0.7, 0.18]]) {
    const cx = w * px, cy = h * py, s = w * 0.035;
    x.beginPath(); x.moveTo(cx - s, cy); x.lineTo(cx + s, cy); x.moveTo(cx, cy - s); x.lineTo(cx, cy + s); x.stroke();
  }
}
function art(w, h, anniversary) { return paint(w, h, (x) => drawArt(x, w, h, anniversary)); }

// Decoration scattered along the edges (card_art.dart _DecorPainter).
function heart(x, cx, cy, s) {
  x.beginPath(); x.moveTo(cx, cy + s * 0.45);
  x.bezierCurveTo(cx - s, cy - s * 0.1, cx - s * 0.4, cy - s * 0.75, cx, cy - s * 0.25);
  x.bezierCurveTo(cx + s * 0.4, cy - s * 0.75, cx + s, cy - s * 0.1, cx, cy + s * 0.45);
}
function sparkle(x, cx, cy, s) {
  x.beginPath(); x.moveTo(cx, cy - s);
  x.quadraticCurveTo(cx, cy, cx + s, cy); x.quadraticCurveTo(cx, cy, cx, cy + s);
  x.quadraticCurveTo(cx, cy, cx - s, cy); x.quadraticCurveTo(cx, cy, cx, cy - s);
}
function star(x, cx, cy, s) {
  x.beginPath();
  for (let k = 0; k < 10; k++) { const r = k % 2 ? s * 0.45 : s, a = -PI / 2 + k * PI / 5; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  x.closePath();
}
function drawDecor(x, w, h, decor, p, seed) {
  if (decor === 'none') return;
  const [, ink, accent, , gold] = p;
  const rnd = seeded(seed ^ DECORS.indexOf(decor));
  const spots = [];
  for (let i = 0; i < 18; i++) {
    const q = i % 4;
    spots.push(q === 0 ? [rnd() * w, 8 + rnd() * 34] : q === 1 ? [rnd() * w, h - 8 - rnd() * 34]
      : q === 2 ? [6 + rnd() * 26, rnd() * h] : [w - 6 - rnd() * 26, rnd() * h]);
  }
  spots.forEach(([px, py], i) => {
    const s = 5 + rnd() * 7;
    switch (decor) {
      case 'flowers':
        for (let k = 0; k < 5; k++) { const a = k * 2 * PI / 5; circle(x, px + Math.cos(a) * s * 0.7, py + Math.sin(a) * s * 0.7, s * 0.55, rgba(PETAL, 0.8)); }
        circle(x, px, py, s * 0.35, CREAM); break;
      case 'hearts':
        heart(x, px, py, s * 1.4); x.strokeStyle = rgba(accent, 0.7); x.lineWidth = 1.6; x.stroke(); break;
      case 'sparkles': sparkle(x, px, py, s); x.fillStyle = rgba(gold, 0.8); x.fill(); break;
      case 'confetti': {
        const a = rnd() * PI; x.save(); x.translate(px, py); x.rotate(a);
        x.fillStyle = ['#B54B6A', '#E2B44F', '#3F9E8C', '#8E7CC3', '#6F86D6'][i % 5]; x.fillRect(-s / 2, -s * 0.225, s, s * 0.45); x.restore(); break;
      }
      case 'balloons':
        if (i % 2 === 0) {
          x.beginPath(); x.moveTo(px, py + s * 1.6); x.lineTo(px + 2, py + s * 4); x.strokeStyle = rgba(ink, 0.3); x.lineWidth = 1; x.stroke();
          oval(x, px, py, s * 2.2, s * 3, rgba([PETAL, '#E2B44F', '#3F9E8C', '#8E7CC3'][i % 4], 0.85));
        }
        break;
      case 'marigolds':
        for (let k = 0; k < 8; k++) { const a = k * 2 * PI / 8; circle(x, px + Math.cos(a) * s * 0.55, py + Math.sin(a) * s * 0.55, s * 0.45, k % 2 ? '#E86A2E' : '#F2A93B'); }
        circle(x, px, py, s * 0.4, '#E8862E'); break;
      case 'stars': star(x, px, py, s); x.fillStyle = rgba(gold, 0.8); x.fill(); break;
      case 'leaves': {
        const a = rnd() * PI; x.save(); x.translate(px, py); x.rotate(a);
        x.beginPath(); x.moveTo(-s, 0); x.quadraticCurveTo(0, -s * 0.8, s, 0); x.quadraticCurveTo(0, s * 0.8, -s, 0);
        x.fillStyle = rgba(LEAF, 0.75); x.fill(); x.restore(); break;
      }
      case 'dots': circle(x, px, py, s * 0.45, i % 2 ? rgba(gold, 0.8) : rgba(accent, 0.55)); break;
      case 'ribbons':
        x.beginPath(); x.moveTo(px - s * 1.5, py); x.bezierCurveTo(px - s * 0.5, py - s, px + s * 0.5, py + s, px + s * 1.5, py);
        x.strokeStyle = rgba(i % 2 ? gold : accent, 0.7); x.lineWidth = 2.2; x.lineCap = 'round'; x.stroke(); break;
      case 'petals': {
        const a = rnd() * PI; x.save(); x.translate(px, py); x.rotate(a); oval(x, 0, 0, s * 1.6, s, rgba('#D8576F', 0.7)); x.restore(); break;
      }
    }
  });
}

// The 3D pictures (3d/<name>.webp, the same files as the app's assets/pictures). fp picks one for a festival with
// two or three; without it (or an unknown one) it's the artwork's own.
const PICTURES = [...FEST, 'cake', 'rings', 'bouquet', 'letter', 'bears', 'dhol', 'wheat', 'giftbears', 'minime', 'chai'];
function picture(name, w, h, drawn) {
  const i = new Image();
  i.alt = ''; i.draggable = false; i.dataset.picture = name;
  i.style.cssText = `width:${w}px;height:${h}px;object-fit:contain;display:block;flex:none`;
  i.onerror = () => i.replaceWith(drawn());
  i.src = `3d/${name}.webp`;
  return i;
}
// In place of a photo: the picture on the card's soft colour, lighter in the middle (_framedArt in card_art.dart).
function framedPicture(name, w, h, soft, round, drawn) {
  const n = parseInt(soft.slice(1), 16), dark = ((n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11) < 120, k = round ? 0.8 : 0.9;
  const e = box(`width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none;background:radial-gradient(circle ${Math.min(w, h) * 0.75}px at 50% 50%,${mix(soft, '#FFFFFF', dark ? 0.14 : 0.6)},${soft})`);
  e.append(picture(name, w * k, h * k, () => { const d = drawn(); d.style.flex = 'none'; return d; }));
  return e;
}
/// Once the card is opened, its picture starts to turn: the turning version (0.4–1.3 MB) is downloaded then. It begins
/// at exactly the still picture. Stays still with animations off, on data saver, or if it can't be downloaded.
async function turnPictures() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
  for (const name of new Set([...document.querySelectorAll('img[data-picture]')].map((i) => i.dataset.picture))) {
    try {
      const r = await fetch(`3d/turn/${name}.webp`);
      if (!r.ok) continue;
      const url = URL.createObjectURL(await r.blob());
      for (const i of document.querySelectorAll(`img[data-picture="${name}"]`)) { i.onerror = null; i.src = url; }
    } catch {}
  }
}

// Little pieces of the layouts.
function box(css, ...kids) { const e = document.createElement('div'); e.style.cssText = 'box-sizing:border-box;' + (css || ''); e.append(...kids.filter(Boolean)); return e; }
function txt(text, font, weight, size, colour, lh, extra = '') {
  const e = box(`font-family:${font};font-weight:${weight};font-size:${size}px;color:${colour};line-height:${lh};white-space:pre-line;overflow-wrap:anywhere;${extra}`);
  e.textContent = text;
  return e;
}
const one = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;';

/// Builds the card: c is the unpacked card link, looks/own come from the page (its x and xt), photo is where its photo
/// is, or ''.
function drawCard(c, lk, own, photoUrl = '') {
  // A festival's card: its artwork (fa, unknown ones a star) instead of the cake, and its own look (fs).
  const fest = c.o === 'O' && typeof c.fa === 'string' ? (FEST.includes(c.fa) ? c.fa : 'star') : '';
  const spec = String((fest ? c.fs : c.s) || '').split('.');
  const layout = LAYOUTS.includes(spec[0]) ? spec[0] : 'polaroid';
  const p = PALETTES[Number(spec[1])] || PALETTES[0];
  const decor = DECORS.includes(spec[2]) ? spec[2] : 'none';
  const [bg, ink, accent, soft, gold] = p;
  const anniversary = c.o === 'A';
  const cut = (s, n) => (typeof s === 'string' ? s.trim().slice(0, n) : '');
  const name = cut(c.t, 40) || 'You', wish = cut(c.w, 600), from = cut(c.f, 40);
  const hindi = /[\u0900-\u097F]/.test(wish);
  const headline = fest ? own('h') || `Happy ${cut(c.l, 40)}` : hindi ? (anniversary ? 'सालगिरह मुबारक' : 'जन्मदिन मुबारक') : (anniversary ? 'Happy Anniversary' : 'Happy Birthday');
  const turning = Number.isInteger(c.n) && c.n > 0 && c.n < 150 ? c.n : null;
  const date = /^\d{4}-(\d{2})-(\d{2})$/.exec(String(c.d || ''));
  const place = Array.isArray(c.pp) && c.pp.length === 3 && c.pp.every(Number.isFinite)
    ? [Math.max(-180, Math.min(180, c.pp[0])), Math.max(-225, Math.min(225, c.pp[1])), Math.max(50, Math.min(200, c.pp[2])) / 100] : null;
  const fits = []; // wish boxes to shrink once the fonts are in

  // A greeting / name line: the sender's own words and look, else the layout's.
  function t(role, text, font, weight, size, colour, lh, extra = '') {
    const l = lk[role] || {};
    return txt(own(role) || text, l.font ? l.font[0] : font, l.font ? l.font[1] : weight, Math.round(size * (l.scale || 1) * 10) / 10, l.color || colour, lh, extra);
  }
  function wishText(size, lines, align = 'center', font = 'inherit', weight = 400, lh = 1.4, colour = ink) {
    const e = t('w', wish, font, weight, size, colour, lh, `text-align:${align};`);
    e.textContent = wish; // the wish is never replaced, only styled
    const holder = box('flex:1;min-height:0;width:100%;overflow:hidden', e);
    fits.push([holder, e, lines]);
    return holder;
  }
  const shown = fest ? (PICTURES.includes(c.fp) ? c.fp : fest) : anniversary ? 'rings' : 'cake';
  const art3d = (w, h, round) => framedPicture(shown, w, h, soft, round, () => (fest ? festivalBox(fest, w, h, soft) : art(w, h, anniversary)));
  // The sender's photo, cropped as in the app (PhotoOrArt); the picture above if it doesn't load.
  const pic = (w, h, round) => {
    if (!photoUrl) return art3d(w, h, round);
    const i = document.createElement('img');
    i.src = photoUrl; i.alt = ''; i.draggable = false;
    i.style.cssText = `display:block;flex:none;box-sizing:border-box;width:${w}px;height:${h}px;object-fit:cover;object-position:50% 30%;background:${soft}`;
    i.onerror = () => { const a = art3d(w, h, round); a.style.borderRadius = i.style.borderRadius; i.replaceWith(a); };
    return i;
  };
  // The festival layouts: the picture on its own (or the photo or cake in a circle).
  const hero = (w) => (fest && !photoUrl ? placed(box('flex:none', picture(shown, w, w * 0.76, () => festivalArt(fest, w)))) : photo(w * 0.62, soft));
  // The sign-off: the sender's own words, else "Love, Riya" on the letter and "Warm regards, Riya" on the festival layouts.
  const signOff = !['letter', 'classic', 'framed', 'banner'].includes(layout) ? '' : own('s') || (from && (layout === 'letter' ? `Love, ${from}` : `${hindi ? 'शुभकामनाओं सहित' : 'Warm regards'}, ${from}`));
  const sign = (size = 22, align = 'center') => signOff && t('s', signOff, SCRIPT, 700, size, accent, 1.1, `text-align:${align};flex:none;max-width:100%;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden`);
  const placed = (e) => { if (place) { e.style.transform = `translate(${place[0]}px,${place[1]}px) scale(${place[2]})`; } return e; };
  function photo(d, ring) {
    const a = pic(d, d, true); a.style.borderRadius = '50%';
    return placed(box(`padding:${ring ? 4 : 0}px;background:${ring || 'transparent'};border-radius:50%;flex:none`, a));
  }
  function stamp() {
    return box('width:62px;height:74px;padding:2px;background:#fff;border:2px solid ' + accent + ';transform:rotate(0.08rad);flex:none', pic(54, 66));
  }

  const L = box(`position:absolute;left:0;top:0;width:${CARD_W}px;display:flex;flex-direction:column;align-items:center;text-align:center;font-family:'DM Sans',sans-serif`);
  switch (layout) {
    case 'polaroid': {
      L.style.padding = '30px 28px 24px';
      const pol = box(`width:190px;padding:7px 7px 38px;background:#fff;border:1px solid ${LINE};box-shadow:0 4px 10px ${rgba(ink, 0.12)};transform:rotate(-0.06rad)`, pic(174, 174));
      const tape = box(`position:absolute;top:-10px;left:50%;width:80px;height:22px;margin-left:-40px;background:${rgba(soft, 0.95)};transform:rotate(0.05rad)`);
      L.append(placed(box('position:relative;flex:none', pol, tape)), box('height:14px;flex:none'),
        t('h', headline, SCRIPT, 700, 34, accent, 1.1), t('n', name, SERIF, 600, 22, ink, 1.15, one), box('height:8px;flex:none'), wishText(13, 4));
      break;
    }
    case 'wreath': {
      L.style.padding = '34px 28px 24px';
      const ring = paint(200, 200, (x) => {
        for (let k = 0; k < 20; k++) {
          const a = k * 2 * PI / 20, px = 100 + Math.cos(a) * 86, py = 100 + Math.sin(a) * 86;
          if (k % 2) { x.save(); x.translate(px, py); x.rotate(a + PI / 2); oval(x, 0, 0, 18, 8, LEAF); x.restore(); }
          else { circle(x, px, py, 9, PETAL); circle(x, px, py, 3, CREAM); }
        }
      });
      ring.style.cssText += 'position:absolute;left:0;top:0';
      const ph = photo(150); ph.style.cssText += 'position:absolute;left:25px;top:25px';
      L.append(box('position:relative;width:200px;height:200px;flex:none', ph, ring), box('height:12px;flex:none'),
        t('h', headline, SERIF, 600, 24, ink, 1.15), t('n', name, SCRIPT, 700, 32, accent, 1.1, one), box('height:6px;flex:none'), wishText(13, 3));
      break;
    }
    case 'marigold': {
      const garland = paint(CARD_W, 48, (x, w, h) => {
        x.beginPath(); x.moveTo(0, 6); x.quadraticCurveTo(w / 2, h * 1.4, w, 6); x.strokeStyle = '#6F8B4E'; x.lineWidth = 2; x.stroke();
        for (let k = 0; k <= 14; k++) { const q = k / 14; circle(x, q * w, 6 + (1 - (2 * q - 1) ** 2) * h * 0.68, 9, k % 2 ? '#E86A2E' : '#F2A93B'); }
      });
      L.append(box('flex:none', garland), box('height:18px;flex:none'), photo(120, gold), box('height:14px;flex:none'),
        t('h', headline, SERIF, 600, 24, gold, 1.15), t('n', name, SERIF, 700, 26, ink, 1.15, one), box('height:10px;flex:none'),
        box('flex:1;min-height:0;width:100%;padding:0 30px;display:flex;flex-direction:column', wishText(13.5, 4)));
      break;
    }
    case 'minimal': {
      L.style.padding = '44px 36px 30px';
      const day = date ? `${Number(date[2])} · ${MONTHS[Number(date[1]) - 1].toUpperCase()}` : '';
      const big = anniversary ? (hindi ? 'सालगिरह\nमुबारक' : 'Happy\nAnniversary') : (hindi ? 'जन्मदिन\nमुबारक' : 'Happy\nBirthday');
      L.append(txt(day, 'inherit', 400, 12, accent, 1.4, 'letter-spacing:4px'), box('height:14px;flex:none'),
        t('h', big, SERIF, 700, 40, ink, 1.15), box(`width:70px;height:1.5px;background:${gold};margin:18px 0;flex:none`),
        photo(74), box('height:10px;flex:none'), t('n', name, SERIF, 600, 18, ink, 1.15), box('height:10px;flex:none'), wishText(12.5, 3));
      break;
    }
    case 'balloons': {
      L.style.cssText += 'height:100%;padding:40px 28px;justify-content:center';
      const w = wishText(13, 4); w.style.flex = '0 1 auto';
      L.append(photo(110, '#FFFFFF'), box('height:12px;flex:none'), t('n', `Yay, ${name}!`, SERIF, 700, 24, ink, 1.15, one),
        t('h', headline, SCRIPT, 700, 30, accent, 1.1), box('height:8px;flex:none'), w);
      break;
    }
    case 'letter': {
      L.style.cssText += 'padding:34px 26px 26px 30px;align-items:stretch;text-align:left';
      const st = placed(box('position:absolute;right:26px;top:34px', stamp()));
      const w = wishText(22, 8, 'left', SCRIPT, 600, 1.36);
      L.append(box('height:26px;flex:none'), t('n', `Dear ${name},`, SCRIPT, 700, 28, ink, 1.1), box('height:12px;flex:none'), w);
      if (signOff) L.append(sign(26, 'right'));
      L.append(st);
      break;
    }
    case 'milestone': {
      L.style.padding = '30px 28px 26px';
      const first = (cut(c.t, 40).split(' ')[0] || name).toUpperCase();
      L.append(txt(turning ? String(turning) : '🎉', SERIF, 700, 140, gold, 1), box('height:12px;flex:none'),
        txt(anniversary ? 'YEARS TOGETHER' : `YEARS OF ${first}`, 'inherit', 400, 12, accent, 1.4, 'letter-spacing:4px'), box('height:10px;flex:none'),
        t('h', headline, SCRIPT, 700, 34, accent, 1.1), t('n', name, SERIF, 600, 20, ink, 1.15, one), box('height:8px;flex:none'), wishText(12.5, 3));
      break;
    }
    case 'rings': {
      L.style.padding = '44px 28px 24px';
      const r = paint(90, 46, (x, w, h) => {
        [[w * 0.38, '#D8A64A'], [w * 0.62, '#E9C46A']].forEach(([cx, col]) => { x.beginPath(); x.arc(cx, h / 2, h * 0.38, 0, 2 * PI); x.strokeStyle = col; x.lineWidth = 4; x.stroke(); });
      });
      const head = turning ? (hindi ? `${turning} साल का साथ` : `${turning} years of love`) : headline;
      // The picture is the rings already, so an anniversary doesn't need the small drawn pair.
      if (anniversary && !photoUrl) L.append(photo(172, '#FFFFFF'), box('height:16px;flex:none'));
      else L.append(photo(130, '#FFFFFF'), box('height:10px;flex:none'), box('flex:none', r), box('height:6px;flex:none'));
      L.append(t('n', name, SERIF, 600, 22, ink, 1.15, 'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden'),
        t('h', head, SCRIPT, 700, 30, accent, 1.1), box('height:8px;flex:none'), wishText(13, 3));
      break;
    }
    case 'shayari': {
      L.style.cssText += 'height:100%;padding:16px';
      const inner = box(`flex:1;min-height:0;width:100%;border:0.6px solid ${gold};border-radius:5px;padding:26px 20px 20px;display:flex;flex-direction:column;align-items:center`);
      const w = wishText(17, fest ? 6 : 9, 'center', SERIF, 600, 1.6); w.style.cssText += 'display:flex;flex-direction:column;justify-content:center';
      if (fest) inner.append(hero(130), box('height:12px;flex:none'));
      inner.append(t('n', fest ? name : `❦  ${name.toUpperCase()}  ❦`, 'inherit', 400, 13, accent, 1.4, 'letter-spacing:2px;' + one + 'white-space:pre'),
        box('height:18px;flex:none'), w, box('height:10px;flex:none'), t('h', headline, SCRIPT, 700, 26, accent, 1.1));
      L.append(box(`flex:1;min-height:0;width:100%;border:1.6px solid ${gold};border-radius:8px;padding:5px;display:flex`, inner));
      break;
    }
    case 'postcard': {
      L.style.cssText += 'height:100%;padding:18px';
      const card = box(`flex:1;min-height:0;width:100%;background:${bg};border:1.5px solid ${accent};border-radius:6px;padding:18px 16px 16px;display:flex;flex-direction:column;align-items:stretch;text-align:left`);
      const words = box('flex:1;min-width:0');
      if (!own('h') && !fest) words.append(txt('GREETINGS ON YOUR', 'inherit', 400, 10, accent, 1.4, 'letter-spacing:3px'));
      words.append(t('h', fest ? headline : anniversary ? 'Anniversary' : 'Birthday', SERIF, 700, fest ? 26 : 30, ink, 1.15));
      const a = art3d(288, 150); a.style.cssText += 'width:100%;border-radius:4px';
      card.append(box('display:flex;align-items:flex-start;flex:none', words, placed(box('flex:none', stamp()))), box('height:12px;flex:none'),
        box('flex:none;height:150px;overflow:hidden;border-radius:4px', a), box('height:12px;flex:none'),
        t('n', name, SCRIPT, 700, 28, accent, 1.1, one), box('height:4px;flex:none'), wishText(12.5, 4, 'left'));
      L.append(card);
      break;
    }
    case 'classic': {
      L.style.padding = '32px 28px 44px';
      L.append(hero(210), box('height:8px;flex:none'), t('h', headline, SCRIPT, 700, 38, accent, 1.1), box('height:2px;flex:none'),
        t('n', name, SERIF, 600, 17, ink, 1.15, one), box('height:10px;flex:none'), wishText(15, 5), sign() || '');
      break;
    }
    case 'framed': {
      L.style.cssText += 'height:100%;padding:16px';
      const inner = box(`flex:1;min-height:0;width:100%;border:0.7px solid ${gold};border-radius:5px;padding:20px 18px 16px;display:flex;flex-direction:column;align-items:center`);
      inner.append(hero(160), box('height:8px;flex:none'), t('h', headline, SERIF, 600, 29, ink, 1.15), box('height:2px;flex:none'),
        t('n', name, SCRIPT, 700, 23, accent, 1.1, one), box(`width:60px;height:1.5px;background:${gold};margin:10px 0;flex:none`), wishText(14, 5), sign() || '');
      L.append(box(`flex:1;min-height:0;width:100%;border:1.8px solid ${gold};border-radius:8px;padding:5px;display:flex`, inner));
      break;
    }
    case 'banner': {
      L.append(box(`flex:none;width:100%;height:165px;background:${soft};display:flex;align-items:center;justify-content:center`, hero(200)),
        box('flex:1;min-height:0;width:100%;padding:14px 28px 44px;display:flex;flex-direction:column;align-items:center',
          t('h', headline, SERIF, 600, 29, ink, 1.15), box('height:2px;flex:none'), t('n', name, SCRIPT, 700, 23, accent, 1.1, one),
          box('height:8px;flex:none'), wishText(15, 5), sign()));
      break;
    }
  }

  // Bigger greeting or name: lay the layout out taller and scale it down to fit, as the app does.
  let extra = 0;
  for (const [r, grow] of [['h', 140], ['n', 90], ['s', signOff ? 50 : 0]]) { const s = (lk[r] || {}).scale || 1; if (s > 1) extra += (s - 1) * grow; }
  L.style.height = CARD_H + extra + 'px';
  if (extra) { const k = CARD_H / (CARD_H + extra); L.style.transform = `scale(${k})`; L.style.transformOrigin = 'top center'; L.style.left = '0'; }

  const deco = paint(CARD_W, CARD_H, (x, w, h) => drawDecor(x, w, h, decor, p, hash(name)));
  deco.style.cssText += 'position:absolute;left:0;top:0';
  if (layout === 'letter') {
    // Ruled note-paper lines.
    const lines = paint(CARD_W, CARD_H, (x, w, h) => { x.strokeStyle = soft; x.lineWidth = 1; for (let y = 92; y < h - 16; y += 30) { x.beginPath(); x.moveTo(22, y); x.lineTo(w - 22, y); x.stroke(); } });
    lines.style.cssText += 'position:absolute;left:0;top:0';
    L.prepend(box('position:absolute;inset:0;pointer-events:none', lines));
  }
  const inner = box(`position:absolute;left:0;top:0;width:${CARD_W}px;height:${CARD_H}px;background:${bg};color:${ink};overflow:hidden;transform-origin:0 0`, deco, L);
  const outer = box('');
  outer.className = 'card';
  outer.append(inner);

  // Fit to the page width, and shrink each wish until it fits its space (FitText).
  function fit() {
    inner.style.transform = `scale(${outer.clientWidth / CARD_W})`;
    for (const [holder, e, lines] of fits) {
      const lh = parseFloat(e.style.lineHeight);
      let size = parseFloat(e.style.fontSize);
      e.style.fontSize = size + 'px';
      const ok = () => e.scrollHeight <= holder.clientHeight + 1 && e.scrollHeight <= size * lh * lines + 1;
      while (size > 9 && !ok()) { size -= 0.5; e.style.fontSize = size + 'px'; }
    }
  }
  return { el: outer, fit };
}
