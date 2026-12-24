// Each festival's artwork, drawn as the app draws it (app/lib/widgets/festival_art.dart) on a 120 × 80 grid.
// Used by card.js; keep the two in step.
const FEST = ['diya', 'fireworks', 'bonfire', 'kite', 'heart', 'lotus', 'colours', 'moon', 'sun', 'star', 'balloons', 'rakhi', 'flag',
  'peacock', 'book', 'modak', 'dandiya', 'bow', 'rangoli', 'tree'];

function festivalArt(art, width, behind) {
  return paint(width, width * 2 / 3, (x, w, h) => {
    if (behind) { x.fillStyle = behind; x.fillRect(0, 0, w, h); }
    x.scale(w / 120, h / 80);
    drawFestival(x, art);
  });
}
// The artwork in the middle of a w × h box filled with [behind] (where a photo or the cake would be).
function festivalBox(art, w, h, behind) {
  return paint(w, h, (x) => {
    x.fillStyle = behind; x.fillRect(0, 0, w, h);
    const k = Math.min((w - 16) / 120, (h - 16) / 80);
    x.translate((w - 120 * k) / 2, (h - 80 * k) / 2); x.scale(k, k);
    drawFestival(x, art);
  });
}

function drawFestival(x, art) {
  const rose = '#D8576F', gold = '#F7C64B', flame = '#FF8A3D', petal = '#F0A3AE', leaf = '#7E9B6E', blue = '#5B6FD6',
    mint = '#3F9E8C', lilac = '#8E7CC3', marigold = '#F2A93B', brown = '#8A5A44';
  const stroke = (c, w = 2) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.stroke(); };
  const line = (x0, y0, x1, y1, c, w) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); stroke(c, w); };
  const poly = (pts, c) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = c; x.fill(); };
  // Petal and flame shapes: start, then quadratic curves [cx, cy, x, y].
  const curve = (sx, sy, ...q) => { x.beginPath(); x.moveTo(sx, sy); for (const [a, b, c, d] of q) x.quadraticCurveTo(a, b, c, d); };
  const fill = (c) => { x.fillStyle = c; x.fill(); };
  const starAt = (cx, cy, r, c) => { star(x, cx, cy, r); fill(c); };
  const heartAt = (cx, cy, s) => {
    x.beginPath(); x.moveTo(cx, cy + s * 0.5);
    x.bezierCurveTo(cx - s * 1.1, cy - s * 0.1, cx - s * 0.45, cy - s * 0.85, cx, cy - s * 0.3);
    x.bezierCurveTo(cx + s * 0.45, cy - s * 0.85, cx + s * 1.1, cy - s * 0.1, cx, cy + s * 0.5);
  };
  const flameAt = (cx, cy, s) => {
    glow(x, cx, cy, s * 1.6, gold, 0.35);
    curve(cx, cy - s * 1.4, [cx + s, cy, cx, cy + s * 0.6], [cx - s, cy, cx, cy - s * 1.4]); fill(gold);
    curve(cx, cy - s * 0.7, [cx + s * 0.5, cy, cx, cy + s * 0.4], [cx - s * 0.5, cy, cx, cy - s * 0.7]); fill(flame);
  };
  const burst = (cx, cy, r, c) => {
    for (let k = 0; k < 12; k++) {
      const a = k * PI / 6, dx = Math.cos(a), dy = Math.sin(a);
      line(cx + dx * r * 0.3, cy + dy * r * 0.3, cx + dx * r, cy + dy * r, c); circle(x, cx + dx * r, cy + dy * r, 1.6, c);
    }
  };
  const turned = (cx, cy, a, draw) => { x.save(); x.translate(cx, cy); x.rotate(a); draw(); x.restore(); };
  switch (art) {
    case 'diya':
      oval(x, 60, 72, 70, 8, rgba('#B8506A', 0.2));
      curve(26, 46, [60, 86, 94, 46]); x.closePath(); fill(rose);
      curve(26, 46, [60, 58, 94, 46]); stroke(blue, 5);
      for (let i = 34; i <= 86; i += 8) circle(x, i, 49, 1.6, '#FFFFFF');
      circle(x, 60, 64, 4, lilac); flameAt(60, 34, 8); break;
    case 'fireworks':
      burst(38, 32, 18, petal); burst(80, 24, 16, gold); burst(64, 56, 14, rose);
      for (const [a, b] of [[18, 60], [100, 54], [56, 10]]) starAt(a, b, 3, gold); break;
    case 'bonfire':
      line(36, 74, 84, 58, brown, 7); line(84, 74, 36, 58, brown, 7);
      flameAt(60, 44, 16); flameAt(46, 52, 9); flameAt(74, 52, 9); break;
    case 'kite':
      poly([[52, 8], [76, 32], [52, 58], [28, 32]], marigold);
      line(52, 8, 52, 58, '#B5603F', 1.5); line(28, 32, 76, 32, '#B5603F', 1.5);
      curve(52, 58, [60, 66, 54, 72], [48, 78, 58, 80]); stroke(rose, 1.5);
      poly([[92, 14], [104, 26], [92, 40], [80, 26]], petal); break;
    case 'heart':
      heartAt(60, 42, 30); fill(rose); heartAt(92, 22, 10); fill(petal); heartAt(26, 24, 8); stroke(rose, 1.6); break;
    case 'lotus':
      for (const [a, c] of [[-0.9, petal], [0.9, petal], [-0.45, rose], [0.45, rose], [0, '#E88FA5']])
        turned(60, 60, a, () => { curve(0, 0, [-12, -24, 0, -42], [12, -24, 0, 0]); fill(c); });
      oval(x, 60, 66, 70, 10, leaf); break;
    case 'colours':
      for (const [a, b, r, c] of [[38, 36, 20, petal], [72, 30, 18, gold], [58, 54, 17, mint], [88, 54, 13, lilac], [24, 58, 9, blue]]) circle(x, a, b, r, rgba(c, 0.85));
      break;
    case 'moon': crescent(x, 56, 40, 28, 12, -8, 24); fill(gold); starAt(86, 50, 7, gold); starAt(96, 22, 4, gold); break;
    case 'sun':
      circle(x, 60, 44, 18, marigold);
      for (let k = 0; k < 12; k++) { const a = k * PI / 6, c = Math.cos(a), s = Math.sin(a); line(60 + c * 24, 44 + s * 24, 60 + c * 32, 44 + s * 32, gold, 3); }
      curve(10, 76, [60, 62, 110, 76]); stroke(blue, 2.5); break;
    case 'balloons':
      for (const [a, b, c] of [[40, 30, petal], [62, 22, gold], [84, 32, mint]]) {
        line(a, b + 16, 62, 76, 'rgba(134,106,106,0.53)', 1); oval(x, a, b, 22, 30, c); oval(x, a - 4, b - 6, 5, 8, 'rgba(255,255,255,0.6)');
      }
      break;
    case 'rakhi':
      line(8, 42, 112, 42, rose, 3);
      for (let k = 0; k < 10; k++) circle(x, 60 + Math.cos(k * PI / 5) * 23, 42 + Math.sin(k * PI / 5) * 23, 4, petal);
      circle(x, 60, 42, 18, marigold); circle(x, 60, 42, 11, rose); circle(x, 60, 42, 4, gold); break;
    case 'flag':
      line(30, 8, 30, 78, brown, 3);
      for (const [b, c] of [[10, '#FF9933'], [26, '#FFFFFF'], [42, '#138808']]) { x.fillStyle = c; x.fillRect(32, b, 60, 16); }
      x.strokeStyle = 'rgba(0,0,0,0.13)'; x.lineWidth = 1; x.strokeRect(32, 10, 60, 48);
      x.beginPath(); x.arc(62, 34, 6, 0, 2 * PI); stroke('#000080', 1.4); break;
    case 'peacock':
      curve(40, 78, [60, 50, 76, 12]); stroke(leaf, 2.5);
      oval(x, 74, 20, 30, 40, mint); oval(x, 74, 22, 18, 24, gold); oval(x, 74, 24, 10, 13, blue); circle(x, 74, 26, 3, '#1F2A5A'); break;
    case 'book':
      x.beginPath(); x.moveTo(60, 22); x.quadraticCurveTo(40, 14, 18, 20); x.lineTo(18, 66); x.quadraticCurveTo(40, 60, 60, 68); x.closePath(); fill('#FFF8F0');
      x.beginPath(); x.moveTo(60, 22); x.quadraticCurveTo(80, 14, 102, 20); x.lineTo(102, 66); x.quadraticCurveTo(80, 60, 60, 68); x.closePath(); fill('#FFF1E4');
      line(60, 22, 60, 68, brown, 1.5);
      for (let b = 30; b < 60; b += 7) { line(26, b, 52, b - 2, petal, 1.2); line(68, b - 2, 94, b, petal, 1.2); }
      circle(x, 98, 12, 6, rose); break;
    case 'modak':
      for (const a of [38, 60, 82]) {
        curve(a, 26, [a + 18, 58, a, 66], [a - 18, 58, a, 26]); fill('#FFF1DC');
        for (let k = -2; k <= 2; k++) line(a, 30, a + k * 5, 64, '#E6C9A8', 1);
      }
      oval(x, 60, 70, 92, 10, marigold); break;
    case 'dandiya':
      for (const [a, b, c, d, col] of [[30, 74, 76, 10, rose], [90, 74, 44, 10, marigold]]) {
        const at = (t) => [a + (c - a) * t, b + (d - b) * t];
        line(a, b, c, d, col, 6); line(...at(0.3), ...at(0.32), gold, 7); line(...at(0.7), ...at(0.72), gold, 7);
      }
      starAt(60, 20, 5, gold); break;
    case 'bow':
      curve(40, 8, [82, 40, 40, 72]); stroke(brown, 4); line(40, 8, 40, 72, '#8A7A6A', 1.2); line(30, 40, 104, 40, rose, 2.5);
      poly([[104, 40], [96, 35], [96, 45]], rose); flameAt(100, 24, 5); break;
    case 'rangoli':
      for (let k = 0; k < 8; k++) turned(60, 40, k * PI / 4, () => { curve(0, 0, [-8, -18, 0, -34], [8, -18, 0, 0]); fill(k % 2 ? marigold : petal); });
      circle(x, 60, 40, 9, rose); circle(x, 60, 40, 4, gold); break;
    case 'tree':
      poly([[60, 8], [86, 64], [34, 64]], mint); x.fillStyle = brown; x.fillRect(55, 64, 10, 10);
      for (const [a, b, c] of [[52, 40, petal], [68, 48, gold], [58, 28, rose], [46, 56, gold], [74, 58, petal]]) circle(x, a, b, 3, c);
      starAt(60, 8, 6, gold); break;
    default: starAt(60, 40, 28, gold); starAt(24, 22, 6, petal); starAt(96, 58, 8, petal);
  }
}

// The part of a circle (cx, cy, r) that a second one (moved by dx, dy; radius s) doesn't cover.
function crescent(x, cx, cy, r, dx, dy, s) {
  const d = Math.hypot(dx, dy), to = Math.atan2(dy, dx);
  const a = Math.acos((d * d + r * r - s * s) / (2 * d * r)), b = Math.acos((d * d + s * s - r * r) / (2 * d * s));
  x.beginPath(); x.arc(cx, cy, r, to + a, to - a + 2 * PI);
  x.arc(cx + dx, cy + dy, s, to + PI + b, to + PI - b, true); x.closePath();
}
