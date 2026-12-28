/* Charmatic's blind box, rebuilt for the page from the app's own code: the same 14 cameras, odds and timing.
   Boxes and cameras are redrawn in the page's square pixels and its one colour. */
(() => {
const INK = '#B8C9E2', QUIET = '#545D6A', FILL = '#1F242B', BG = '#0E1116';
const SECRET_ODDS = 48;
// canvas, ink, soft, accent, on: the page's colours while a camera is shown. Dark cameras get the light page
const DARK = { canvas: FILL, ink: INK, soft: INK, accent: INK, on: BG, bits: [INK, INK, QUIET] }, LIGHT = { canvas: INK, ink: BG, soft: FILL, accent: BG, on: INK, bits: [BG, BG, QUIET] };
const E = (art, series, name, theme, secret = false) => ({ art, series, name, secret, ...theme });
const EDITIONS = [
  E(0, 0, 'Amber', DARK), E(1, 0, 'Crimson', DARK), E(2, 0, 'Midnight', LIGHT), E(3, 0, 'Cobalt', LIGHT), E(4, 0, 'Silver', DARK), E(5, 0, 'Warm Cream', DARK), E(6, 0, 'Frosted', DARK, true),
  E(7, 1, 'Platinum', DARK), E(8, 1, 'Bubblegum', DARK), E(9, 1, 'Tangerine', DARK), E(10, 1, 'Lime', DARK), E(11, 1, 'Ocean', LIGHT), E(12, 1, 'Gold', LIGHT), E(13, 1, 'Mirror', DARK, true)
];
const { floor, round, min, max, sin, cos, abs, exp, hypot, PI } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
const outCubic = (v) => 1 - (1 - clamp(v)) ** 3, outBack = (v) => { const x = clamp(v) - 1; return 1 + 2.70158 * x ** 3 + 1.70158 * x * x; };
const roll = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };

/* The secret camera has the odds of the real boxes, the others are equally likely, and the last camera never comes again */
function fill(series, last) {
  const all = EDITIONS.filter((e) => e.series === series && e !== last), secret = all.find((e) => e.secret), rest = all.filter((e) => !e.secret);
  return secret && roll(SECRET_ODDS) === 0 ? secret : rest[roll(rest.length)];
}

/* ---------- box artwork ---------- */
const FONT = { 1: ['.#..', '##..', '.#..', '.#..', '###.'], 9: ['.##.', '#..#', '.###', '...#', '.##.'], 8: ['.##.', '#..#', '.##.', '#..#', '.##.'], 7: ['####', '...#', '..#.', '.#..', '.#..'],
  B: ['##.', '#.#', '##.', '#.#', '##.'], L: ['#..', '#..', '#..', '#..', '###'], I: ['#', '#', '#', '#', '#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], D: ['##.', '#.#', '#.#', '#.#', '##.'], O: ['###', '#.#', '#.#', '#.#', '###'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], E: ['###', '#..', '##.', '#..', '###'], U: ['#.#', '#.#', '#.#', '#.#', '###'], ' ': ['..', '..', '..', '..', '..'],
  '?': ['.###.', '##.##', '...##', '..##.', '..##.', '.....', '..##.'] };
const W = 46, D = 8, RISE = 5, BASE = 46, LID = 14;
const sheetOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); return [c, (a, b, u, v, k) => { x.fillStyle = k; x.fillRect(a, b, u, v); }]; };
const word = (px, s, x, y, k, size = 1) => { for (const ch of s) { const g = FONT[ch]; g.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') px(x + i * size, y + j * size, size, size, k); }); x += (g[0].length + 1) * size; } };
function shell(px, w, h, face, side) {
  for (let i = 0; i < D; i++) { const up = round(((i + 1) * RISE) / D); px(w + i, RISE - up, 1, h, side); px(w + i, RISE - up, 1, 1, INK); px(w + i, RISE - up + h - 1, 1, 1, INK); }
  px(w + D - 1, 0, 1, h, INK);
  px(0, RISE, w, h, INK); if (face) px(1, RISE + 1, w - 2, h - 2, face);
}
const top = (px, w, k, edge) => { for (let j = 0; j < RISE; j++) { const x = round(((RISE - j) * D) / RISE); px(x, j, w, 1, k); px(x, j, 1, 1, edge); px(x + w - 1, j, 1, 1, edge); } px(D, 0, w, 1, edge); };
function base(series) {
  const [c, px] = sheetOf(W + D, BASE + RISE), y0 = RISE;
  shell(px, W, BASE, BG, FILL); top(px, W, INK, INK);
  if (series === 0) {
    for (let i = 0; i < 5; i++) for (let x = 1; x < W - 1; x++) px(x, y0 + round(mix(33, 17, clamp((x - 9) / 27))) + i * 2, 1, 1, i % 2 ? QUIET : INK);
    word(px, '1987', 4, y0 + 4, INK, 2);
    px(9, y0 + 19, 28, 17, BG); px(10, y0 + 20, 26, 15, INK); word(px, '?', 18, y0 + 21, BG, 2); px(18, y0 + 34, 10, 1, INK);
  } else {
    for (let i = 0; i < 26; i++) px(2 + ((i * 17) % 42), y0 + 2 + ((i * 11) % 27), 1, 1, i % 3 ? QUIET : INK);
    px(1, y0 + 4, W - 2, 9, BG); word(px, 'MILLENNIUM', 3, y0 + 6, INK);
    for (let x = 1; x < W - 1; x++) px(x, y0 + 31, 1, 1, QUIET);
    [33, 36, 40].forEach((y) => px(1, y0 + y, W - 2, 1, QUIET));
    for (let i = -6; i <= 6; i++) for (let y = 31; y < BASE - 1; y++) { const x = round(W / 2 + i * (3 + (y - 31) * 0.55)); if (x > 0 && x < W - 1) px(x, y0 + y, 1, 1, QUIET); }
    px(9, y0 + 16, 28, 19, BG); px(10, y0 + 17, 26, 17, INK); px(11, y0 + 18, 24, 15, BG); word(px, '?', 18, y0 + 19, INK, 2);
  }
  return c;
}
function lid() {
  const [c, px] = sheetOf(W + 2 + D, LID + RISE);
  shell(px, W + 2, LID, INK, QUIET); top(px, W + 2, FILL, INK); word(px, 'BLIND BOX', 8, RISE + 5, BG);
  return c;
}

/* ---------- the 14 cameras, drawn like the boxes ----------
   The same designs as the app's own artwork, on the same body: 104 x 44 cells for the front, 11.15 of the app's drawing units to a cell.
   Tones: 0 background, 1 fill, 2 quiet, 3 ink. Halves are mixed from two tones. */
const WORDS = {"Keychain": ["##..##........................##..............##........", "##..##........................##..............##........", "##..##..#####..##..##..#####..##.###...#####.....##.###.", "##.##..#######.##..##.#######.#######.#######.##.#######", "####...##...##.##..##.##...##.##...##......##.##.##...##", "#####..#######.##..##.##......##...##..######.##.##...##", "##.###.#######.###.##.##......##...##.#######.##.##...##", "##..##.##.......#####.##...##.##...##.##...##.##.##...##", "##..##.#######...###..#######.##...##.#######.##.##...##", "##..##..#####...###....#####..##...##..###.##.##.##...##", "...............###......................................", "...............##......................................."], "Gold": [".#####..........##......##", "#######.........##......##", "###..##..#####..##..######", "##......#######.##.#######", "##.####.##...##.##.##...##", "##.####.##...##.##.##...##", "##...##.##...##.##.##...##", "###..##.##...##.##.##...##", "#######.#######.##.#######", ".#####...#####..##..###.##"], "Mini": ["##.....##.##.........##", "###...###.##.........##", "####.####....##.###....", "#########.##.#######.##", "##.###.##.##.##...##.##", "##..#..##.##.##...##.##", "##.....##.##.##...##.##", "##.....##.##.##...##.##", "##.....##.##.##...##.##", "##.....##.##.##...##.##"], "Cam": [".#####....................", "#######...................", "###..##..#####..##.##..##.", "##......#######.##########", "##...........##.##..##..##", "##.......######.##..##..##", "##......#######.##..##..##", "###..##.##...##.##..##..##", "#######.#######.##..##..##", ".#####...###.##.##..##..##"]};
Object.assign(FONT, { K: ['#.#', '#.#', '##.', '#.#', '#.#'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], C: ['###', '#..', '#..', '#..', '###'], H: ['#.#', '#.#', '###', '#.#', '#.#'], A: ['.#.', '#.#', '###', '#.#', '#.#'], R: ['##.', '#.#', '##.', '#.#', '#.#'], 2: ['###', '..#', '###', '#..', '###'], 0: ['###', '#.#', '#.#', '#.#', '###'] });
const BIG = { C: ['.####.#', '##..###', '##...##', '##.....', '##.....', '##.....', '##...##', '##..###', '.####.#'], A: ['..###..', '..###..', '.##.##.', '.##.##.', '.##.##.', '.#####.', '##...##', '##...##', '###.###'], M: ['##...##', '###.###', '#######', '#######', '##.#.##', '##.#.##', '##...##', '##...##', '###.###'], E: ['#######', '.##..##', '.##...#', '.##.#..', '.####..', '.##.#..', '.##...#', '.##..##', '#######'], R: ['######.', '.##..##', '.##..##', '.##..##', '.#####.', '.##.##.', '.##..##', '.##..##', '###..##'] };
const FW = 104, FH = 44, FT = 6, TONE = [BG, FILL, QUIET, INK], BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const U = 1160 / FW;
/* shell: tone of the plastic, name: tones of the two words, light: shown on a light page, print: what is on the front at a cell */
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const band = (v, list, other) => { for (const [a, b, t] of list) if (v >= a && v < b) return t; return other; };
const PRINT = [
  /* Amber */ { shell: 3, name: [0, 2], print(x, y, X, Y) { const L = [[56, 182], [190, 182], [88, 315], [190, 448], [56, 448]], R = [[254, 182], [1104, 182], [1104, 448], [254, 448], [122, 315]]; if (!inPoly(X, Y, L) && !inPoly(X, Y, R)) return 3; return band(Y, [[276, 310, 1], [310, 344, 1.5], [344, 378, 2], [378, 412, 2.5]], Y > 400 ? 2.75 : 0); }, art(t) { t.word('1987', 70, 18, 3); } },
  /* Crimson */ { shell: 2, name: [3, 3], print(x, y) { return x >= 5 && x < 16 && y >= 16 && y < 39 && (y - 16) % 3 < 2 ? 3 : 2; }, art(t) { t.big('Keychain', 19, 20, 3, 1.45, 1.45); } },
  /* Midnight */ { shell: 0, light: true, halo: 0, name: [3, 3], print(x, y, X, Y) {
    const d = hypot(X - 446, Y - 296); if (d < 128) return clamp(3 - hypot(X - 400, Y - 250) / 62, 0.2, 3);
    if ([[8, 18], [13, 25], [20, 20], [23, 31], [12, 35], [7, 28], [26, 15], [18, 38]].some(([a, b]) => a === x && b === y)) return 3;
    return band(((X - 340) * 740 + (Y - 160) * 310) / (740 * 740 + 310 * 310), [[0.1, 0.2, 0.5], [0.2, 0.3, 1.5], [0.3, 0.42, 2.25], [0.42, 0.54, 3], [0.54, 0.66, 2.5], [0.66, 0.78, 2], [0.78, 0.9, 1.25]], X > 900 ? 0.6 : 0); }, art(t) { t.star(41, 28, 3, 0); t.star(55, 14, 2, 3); } },
  /* Cobalt */ { shell: 1, light: true, name: null, print(x, y) { return y === 17 || y === 38 ? 3 : y > 17 && y < 38 ? 2 : 1; }, art(t) { t.word('CAMERA', 5, 20, 3); t.word('KEYCHAIN', 5, 28, 1); t.rect(5, 35, 31, 1, 1); t.word('1987', 72, 28, 3, 1); t.rect(70, 35, 24, 1, 3); } },
  /* Silver */ { shell: 3, name: [0, 2], print(x, y) { return band(y, [[19, 21, 0], [21, 24, 1], [24, 27, 1.5], [27, 30, 2], [30, 33, 2.5], [33, 35, 0]], 3); } },
  /* Warm Cream */ { shell: 3, name: [0, 2], print() { return 3; }, art(t) {
    t.rect(3, 13, 33, 28, 0); t.rect(4, 14, 15, 14, 2); t.rect(20, 14, 15, 14, 1); t.rect(4, 29, 31, 11, 2.5);
    for (let a = 0; a < 8; a++) for (let r = 2; r < 6; r += 0.5) t.dot(11.5 + cos(a * PI / 4) * r, 21 + sin(a * PI / 4) * r, 3); t.disc(11.5, 21.5, 2.3, 3); t.disc(11.5, 21.5, 0.8, 2);
    t.poly([[402, 232], [482, 232], [442, 142]], 2.5, 0); t.poly([[928, 14], [1150, 14], [1150, 238], [912, 208]], 2.5, 0);
    t.disc(68.5, 33, 7.4, 0); t.disc(68.5, 33, 6.4, 1); t.disc(73.5, 22, 3.6, 0); t.disc(73.5, 22, 2.6, 2.5); t.disc(88, 31, 10.2, 0); t.disc(88, 31, 9.2, 2); t.rect(84, 27, 8, 8, 3); t.disc(88, 31, 2.3, 2); } },
  /* Frosted */ { shell: 0.35, clear: true, name: [3, 2], print(x, y) { return y > 32 ? (y % 2 ? 2 : 1) : x > 5 && x < 98 && y > 3 ? 1 : 0.35; }, art(t) {
    for (const [y, a, b] of [[12, 24, 62], [14, 38, 70], [30, 12, 40], [17, 64, 92]]) { t.rect(a, y, b - a, 1, 2); t.dot(b, y, 3); t.dot(a, y, 3); }
    t.rect(15, 16, 19, 14, 3); t.rect(16, 17, 17, 12, 0); for (let i = 0; i < 6; i++) { t.rect(13, 17 + i * 2, 2, 1, 3); t.rect(34, 17 + i * 2, 2, 1, 3); } 
    t.rect(73, 18, 19, 13, 3); t.rect(74, 19, 17, 11, 2); t.disc(39, 27, 3.2, 3); t.disc(39, 27, 2.2, 1); t.disc(68, 27, 3.2, 3); t.disc(68, 27, 2.2, 1); } },
  /* Platinum */ { shell: 3, silver: true, name: [0, 2], print(x, y) { return band(y, [[16, 17, 2], [17, 23, 0], [24, 28, 1], [29, 32, 1.5], [33, 35, 2], [36, 38, 2.5]], 3); }, art(t) { t.word('MILLENNIUM', 3, 18, 3); t.word('2000', 74, 18, 3); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) if (((i / 2 | 0) + (j / 2 | 0)) % 2 === 0) t.dot(94 + i, 17 + j, 3); } },
  /* Bubblegum */ { shell: 2.5, silver: true, halo: 3, name: [0, 0], print(x, y) { if (x < 3 || x > 100 || y < 16 || y > 40) return 2.5; const r = y - 16; return r < 9 ? (r % 3 ? 3 : 0) : r < 17 ? (r % 2 ? 2 : 0) : r % 3 === 0 ? 1.5 : 0; } },
  /* Tangerine */ { shell: 2, silver: true, name: [0, 0], print(x, y) { return y > 14 && y < 41 && y % 3 === 0 ? 1.5 : 2; }, art(t) { [...'CAMERA'].forEach((c, k) => { for (let j = 0; j < 23; j++) for (let i = 0; i < 14; i++) if (BIG[c][floor(j / 23 * 9)][i >> 1] === '#') t.dot(4 + k * 16 + i, 17 + j, 3); }); } },
  /* Lime */ { shell: 3, silver: true, name: [0, 0], print(x, y) { return y > 14 && y < 41 && x % 3 === 0 ? 2 : 3; }, art(t) { t.rect(4, 25, 18, 15, 0); t.rect(5, 26, 16, 13, 3); t.word('MINI', 6, 27, 0); t.word('CAM', 6, 33, 0); t.rect(80, 28, 20, 9, 0); t.rect(81, 29, 18, 7, 2); t.word('2000', 82, 30, 0); } },
  /* Ocean */ { shell: 1, light: true, silver: true, name: [3, 2], print(x, y) { if (y < 17 || y > 39 || x < 4 || x > 99 || (x < 50 && y > 31) || (x > 82 && y > 25)) return 1; const c = (x - 4) / 3, r = (y - 17) / 3; return c % 1 || r % 1 ? 1 : (c * 73 + r * 151 + c * r * 37) % 97 < 18 ? 2 : 3; }, art(t) { t.word('MILLENNIUM', 4, 34, 3); t.rect(85, 28, 15, 12, 3); t.rect(88, 32, 9, 6, 1); t.rect(89, 31, 3, 1, 1); t.disc(92, 34.5, 1.8, 3); t.dot(92, 34, 1); } },
  /* Gold */ { shell: 0, light: true, silver: true, halo: 0, name: [3, 2], print(x, y) { const d = hypot(x - 53, y - 26); return d > 12 && y < 15 && round(d) % 4 === 0 ? 0.5 : 0; }, art(t) { t.rect(4, 16, 96, 1, 2); t.rect(4, 40, 96, 1, 2); t.rect(4, 17, 1, 23, 2); t.rect(99, 17, 1, 23, 2); for (let i = 0; i <= 9; i++) { t.dot(17 - i * 1.2, 16 + i, 2); t.dot(17 - i * 1.2, 40 - i, 2); } t.rect(7, 25, 93, 1, 2); t.rect(7, 31, 93, 1, 2); t.rect(67, 22, 30, 13, 0); t.big('Gold', 69, 23, 3); } },
  /* Mirror */ { shell: 3, silver: true, name: [0, 0], print(x, y) { return y === 1 || y === 2 ? 2.5 : y < 14 ? 3 : clamp(3 - (y - 14) / 20, 1.6, 3); }, art(t) { t.rect(82, 31, 17, 9, 0); t.word('2000', 83, 33, 3); } }
];
function drawCamera(n) {
  const K = PRINT[n], w = FW + 2, h = FH + FT + 2, [c, px] = sheetOf(w, h), edge = K.light ? 0 : 3;
  const dot = (x, y, t) => { x = floor(x); y = floor(y); if (x < 0 || y < 0 || x >= w || y >= h) return; const lo = floor(t), up = t - lo > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16; px(x, y, 1, 1, TONE[min(3, lo + (up ? 1 : 0))]); };
  const X0 = 1, Y0 = FT + 1, on = (x, y, t) => { x = floor(x); y = floor(y); if (x >= 0 && y >= 0 && x < FW && y < FH) dot(x + X0, y + Y0, t); };
  const T = {
    dot: on, rect(x, y, a, b, t) { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) on(x + i, y + j, t); },
    disc(cx, cy, r, t) { for (let y = floor(cy - r); y <= cy + r; y++) for (let x = floor(cx - r); x <= cx + r; x++) if (hypot(x + 0.5 - cx, y + 0.5 - cy) < r) on(x, y, t); },
    word(s, x, y, t) { for (const q of s) { const g = FONT[q]; if (!g) continue; g.forEach((r, j) => [...r].forEach((v, i) => v === '#' && on(x + i, y + j, t))); x += g[0].length + 1; } return x; },
    big(s, x, y, t, sx = 1, sy = 1) { const g = WORDS[s]; for (let j = 0; j < floor(g.length * sy); j++) for (let i = 0; i < floor(g[0].length * sx); i++) if (g[floor(j / sy)][floor(i / sx)] === '#') on(x + i, y + j, t); },
    poly(p, t, line) { const has = (x, y) => inPoly((x + 0.5) * U, (y + 0.5) * U, p); for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) if (has(x, y)) on(x, y, has(x - 1, y) && has(x + 1, y) && has(x, y - 1) && has(x, y + 1) ? t : line); },
    star(x, y, r, t) { for (let i = -r; i <= r; i++) { on(x + i, y, t); on(x, y + i, t); } on(x, y, t); }
  };
  /* the top of the body, seen from a little above, with its two buttons */
  const topTone = K.shell >= 2.5 ? 2.5 : K.shell >= 2 ? 1.5 : K.shell + 0.5, knob = K.silver ? 3 : edge === 3 && K.shell > 1.5 ? 0 : 1;
  for (let j = 0; j < FT; j++) { const in_ = 7 - round((j + 1) * 7 / FT); for (let x = in_; x < FW - in_; x++) dot(x + 1, j + 1, topTone); dot(in_, j + 1, edge); dot(w - 1 - in_, j + 1, edge); }
  for (let x = 6; x < FW - 6; x++) dot(x + 1, 0, edge);
  for (const [x, a] of [[25, 14], [44, 10]]) { for (let i = 0; i < a; i++) { dot(x + i, 2, i && i < a - 1 ? knob : 0); dot(x + i, 3, 0); } for (let i = 2; i < a - 2; i++) dot(x + i, 1, knob); }
  for (let i = 0; i < 6; i++) dot(86 + i, 3, 0);
  /* the front */
  for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) on(x, y, K.print(x, y, (x + 0.5) * U, (y + 0.5) * U));
  if (K.art) K.art(T);
  if (K.halo !== undefined) T.rect(22, 5, 60, 7, K.halo);
  if (K.name) { const x = T.word('KEYCHAIN', 23, 6, K.name[0]); T.word('CAMERA', x + 1, 6, K.name[1]); }
  /* one line around it, with the corners taken off */
  for (let x = 0; x < w; x++) { dot(x, Y0 - 1, K.shell === 3 ? 2 : edge); dot(x, h - 1, edge); } for (let y = Y0 - 1; y < h; y++) { dot(0, y, edge); dot(w - 1, y, edge); }
  const cut = c.getContext('2d'); for (const [x, y] of K.silver ? [[0, h - 1], [1, h - 1], [0, h - 2], [w - 1, h - 1], [w - 2, h - 1], [w - 1, h - 2]] : [[0, h - 1], [w - 1, h - 1]]) cut.clearRect(x, y, 1, 1);
  if (K.silver) { dot(1, h - 2, edge); dot(w - 2, h - 2, edge); }
  /* flash, viewfinder and lens */
  const rim = K.shell > 1.5 ? 0 : 3;
  T.rect(8, 6, 12, 5, K.silver ? rim : rim === 3 ? 2 : 0); T.rect(9, 7, 10, 3, 0); T.rect(11, 7, 6, 3, 3);
  T.rect(83, 4, 17, 12, rim === 3 ? 2 : 0); T.rect(84, 5, 15, 10, 0); T.rect(86, 7, 11, 6, 1); T.rect(86, 7, 11, 1, 2); T.rect(86, 8, 2, 5, 2);
  T.disc(53.5, 26.5, 11, K.silver && rim === 3 ? 0 : rim); if (K.silver) { T.disc(53.5, 26.5, 10, 3); T.disc(53.5, 26.5, 7.4, 2); T.disc(53.5, 26.5, 6.4, 3); T.disc(53.5, 26.5, 5.2, 0); }
  else { T.disc(53.5, 26.5, 10, 0); T.disc(53.5, 26.5, 8.4, 2); T.disc(53.5, 26.5, 7.4, 0); T.disc(53.5, 26.5, 5.4, 1); T.disc(53.5, 26.5, 4.4, 0); }
  T.disc(53.5, 26.5, 3, 1); T.rect(51, 24, 2, 2, 3);
  return c;
}

/* ---------- the game ---------- */
function start(canvas, stage, onChange) {
  const ctx = canvas.getContext('2d'), low = document.createElement('canvas'), g = low.getContext('2d'), quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const art = [base(0), base(1)], cover = lid(), cameras = EDITIONS.map((e) => drawCamera(e.art));
  let raf = 0, seen = true, dead = false, before = 0, idle = 0, cell = 4, ratio = 1, cx = 0, cy = 0, room = 0, tall = 0;
  let boxes = [fill(0), fill(1)], picked = 0, got = null, phase = 'closed', t = 0, times = null, bits = [], back = 1;
  const tell = (p) => { phase = p; onChange({ phase, edition: p === 'closed' ? null : got }); };

  const fit = () => {
    if (dead || !canvas.clientWidth) return;
    ratio = min(3, devicePixelRatio || 1); cell = max(1, min(round((stage.clientWidth > 640 ? 5 : 2.5) * ratio), floor(stage.clientWidth * ratio / 110))) / ratio; // a camera is 106 cells wide
    canvas.width = round(canvas.clientWidth * ratio); canvas.height = round(canvas.clientHeight * ratio);
    low.width = Math.ceil(canvas.clientWidth / cell); low.height = Math.ceil(canvas.clientHeight / cell);
    // measured in the page's own pixels, whatever zoom the page is shown at
    const a = canvas.getBoundingClientRect(), b = stage.getBoundingClientRect(), k = canvas.clientWidth / (a.width || 1);
    cx = (b.left - a.left + b.width / 2) * k / cell; cy = (b.top - a.top + b.height / 2) * k / cell; room = b.width * k; tall = b.height * k;
    draw();
  };
  const disc = (r, color, alpha) => { g.globalAlpha = alpha; g.fillStyle = color; g.beginPath(); g.arc(round(cx), round(cy), max(0, r), 0, 2 * PI); g.fill(); g.globalAlpha = 1; };

  /* one box: x and y in cells from the middle of the stage, gap is how far the lid has lifted */
  function box(series, x, y, { gap = 0, turn = 0, press = 0, light = 0, color = INK, noLid = false, noBase = false, lidAt = null } = {}) {
    g.save(); g.translate(round(cx + x), round(cy + y + (BASE + LID) / 2)); g.rotate(turn); g.scale(1 + press * 0.45, 1 - press);
    const left = -round((W + D) / 2);
    if (!noBase) { g.drawImage(art[series], left, -BASE - RISE); }
    if (light > 0) { g.globalAlpha = light; g.fillStyle = color; g.fillRect(left + 1, -BASE - gap - 1, W + D - 3, gap + 3); g.globalAlpha = 1; }
    if (!noLid) g.drawImage(cover, left - 1, -BASE - LID - RISE + 3 - gap);
    g.restore();
    if (lidAt) { g.save(); g.translate(round(cx + lidAt.x), round(cy + lidAt.y)); g.rotate(lidAt.turn); g.drawImage(cover, -round(cover.width / 2), -round(cover.height / 2)); g.restore(); }
  }
  /* the camera shoots up on its side, tips over, spins and comes to rest */
  function camera(s) {
    const c = cameras[EDITIONS.indexOf(got)], u = tall / cell / 7.4, up = outCubic(s / 0.42), down = smooth(0.34, 1.05, s), high = 2.2 * up * (1 - down) - 0.25 * (1 - up);
    const float = quiet.matches ? 0 : round(sin(idle * 1.5) * 1.4 * smooth(1, 2.2, s)), size = mix(0.5, 1, outBack((s - 0.08) / 0.72)), spin = cos((1 - outCubic(s / 1.35)) * 3 * PI), tip = (1 - outBack((s - 0.12) / 0.6)) * PI / 2;
    g.save(); g.translate(round(cx), round(cy - high * u) - float);
    if (s < 1.35) { g.rotate(tip); g.scale(size * max(0.06, abs(spin)), size); } // at rest every cell sits on the grid
    g.drawImage(c, -round(c.width / 2), -round(c.height / 2)); g.restore();
  }
  const gapWidth = () => min(room / cell / 4, 44);

  function draw() {
    if (!low.width) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.clearRect(0, 0, low.width, low.height);
    const far = hypot(max(cx, low.width - cx), max(cy, low.height - cy)) + 2;
    if (phase === 'closed') {
      if (back < 1 && got) disc(far * (1 - outCubic(back)), got.canvas, 1);
      const inward = outBack(back);
      for (const i of [0, 1]) box(i, (i ? 1 : -1) * mix(low.width * 0.75, gapWidth(), inward), quiet.matches ? 0 : round(sin(idle * 1.7 + i * 1.9) * 1.5));
    } else {
      const { shake, burst } = times, open = t - 0.35, since = open - burst;
      if (open < 0) {
        const p = outCubic(t / 0.35);
        for (const i of [0, 1]) box(i, (i ? 1 : -1) * (i === picked ? mix(gapWidth(), 0, p) : mix(gapWidth(), low.width * 0.75, p)), 0);
      } else if (since < 0) {
        const k = clamp(open / shake), still = smooth(shake - 0.05, shake + 0.03, open), force = (0.12 + 0.88 * k ** 1.6) * (1 - still), bright = k * k * (0.8 + 0.2 * abs(sin(open * 21)));
        const color = INK;
        for (let i = 0; i < 4; i++) disc((26 + 16 * bright) * (1.9 - i * 0.35), color, 0.2 * bright);
        const gap = round(((0.2 * k * k + abs(sin(open * 21)) * 0.16 * k) * (1 - still) + 0.1 * still) * 14);
        box(picked, round(sin(open * 49) * 2.6 * force), 0, { gap, turn: sin(open * 41) * 0.1 * force, press: 0.09 * sin(PI * clamp(open / 0.18)) + 0.12 * still, light: clamp(gap / 3), color });
      } else {
        disc(far * outCubic(since / 0.45), got.canvas, 1);
        const rays = 1 - clamp((since - 1.2) / 1.2);
        if (rays > 0 && !quiet.matches) {
          g.save(); g.translate(cx, cy); g.rotate(since * 0.28); g.globalAlpha = 0.28 * rays * outCubic(since / 0.45); g.fillStyle = got.accent; g.beginPath();
          const reach = far;
          for (let i = 0; i < 14; i++) { const a = (i * 2 * PI) / 14, h = PI / 28; g.moveTo(0, 0); g.lineTo(cos(a - h) * reach, sin(a - h) * reach); g.lineTo(cos(a + h) * reach, sin(a + h) * reach); g.closePath(); }
          g.fill(); g.restore();
        }
        if (since < 1 && !quiet.matches) {
          const fall = max(since - 0.16, 0), kick = 0.16 * exp(-since * 9) * cos(since * 26);
          box(picked, 0, fall * fall * 300, { press: kick, noLid: true, lidAt: { x: since * 60, y: -30 - since * 190, turn: -since * 2.6 } });
        }
        camera(since);
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(low, 0, 0, low.width * cell * ratio, low.height * cell * ratio);
    const s = phase === 'closed' ? -1 : t - 0.35 - times.burst;
    if (s < 0) return;
    if (quiet.matches || s > 2.6) return;
    /* one short flash, then confetti in the camera's colours */
    const flash = s < 0.05 ? s / 0.05 : clamp(1 - (s - 0.05) / 0.3);
    if (flash > 0) { ctx.globalAlpha = 0.5 * flash; ctx.fillStyle = INK; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.globalAlpha = 1 - clamp((s - 1.7) / 0.8);
    const q = cell * ratio, travelled = (1 - exp(-s * 3.4)) / 3.4;
    for (const b of bits) {
      const reach = b.speed * low.height * travelled, x = floor(cx + cos(b.angle) * reach + sin(s * b.flutter) * 1.5), y = floor(cy + sin(b.angle) * reach + 0.5 * (260 / cell) * s * s);
      ctx.fillStyle = b.color; ctx.fillRect(x * q, y * q, b.size * q, (abs(cos(s * b.flutter)) > 0.4 ? b.size : 1) * q);
    }
    ctx.globalAlpha = 1;
  }

  const tick = (now) => {
    raf = 0; if (dead) return; const dt = min(0.05, (now - before) / 1000); before = now; idle += dt;
    if (phase === 'closed') back = min(1, back + dt / 0.45);
    else { t += dt; if (phase === 'opening' && t >= times.named) tell('named'); }
    draw(); go();
  };
  const go = () => { if (!raf && !dead && seen && !quiet.matches) raf = requestAnimationFrame(tick); };
  const wake = () => { before = performance.now(); if (quiet.matches) { cancelAnimationFrame(raf); raf = 0; back = 1; if (phase !== 'closed') { t = 99; if (phase === 'opening') tell('named'); } draw(); } else go(); };
  const ro = new ResizeObserver(fit); ro.observe(canvas); ro.observe(stage);
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); }); io.observe(canvas);
  quiet.addEventListener('change', wake);
  fit(); wake();
  return {
    open(i) {
      if (phase !== 'closed') return;
      picked = i; got = boxes[i]; t = 0;
      const shake = got.secret ? 2 : 1.2, burst = shake + 0.14; times = { shake, burst, named: 0.35 + burst + 0.75 };
      const colors = got.bits;
      bits = Array.from({ length: got.secret ? 150 : 75 }, () => ({ angle: -PI / 2 + (Math.random() - 0.5) * PI * 1.5, speed: 0.45 + Math.random() * 1.5, size: Math.random() < 0.6 ? 2 : 3, flutter: 5 + Math.random() * 9, color: colors[floor(Math.random() * colors.length)] }));
      tell('opening'); wake();
    },
    again() { if (phase !== 'named') return; boxes = [fill(0, got), fill(1, got)]; back = quiet.matches ? 1 : 0; tell('closed'); wake(); draw(); },
    /* for checks: which cameras are waiting, and a way to jump to a moment */
    peek: () => boxes, seek(i, edition, at) { picked = i; got = EDITIONS[edition]; const shake = got.secret ? 2 : 1.2, burst = shake + 0.14; times = { shake, burst, named: 0.35 + burst + 0.75 }; t = at; phase = 'opening'; draw(); },
    stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); quiet.removeEventListener('change', wake); }
  };
}
window.PunkBlindBox = { start, fill, EDITIONS, drawCamera, light: (n) => !!PRINT[n].light };
})();
