/* Punk Tactics pixel engine. Icons, backgrounds and sounds follow the Hush app's own code. */
(() => {
'use strict';
const ART = {"white": ["........................","......##...##...##......","......##...##...##......","........................","........................","......##...##...##......",".##..####.####.####..##.",".##..####.####.####..##.","......##...##...##......","........................","......##...##...##......",".##..####.####.####..##.",".##..####.####.####..##.","......##...##...##......","........................","......##...##...##......",".##..####.####.####..##.",".##..####.####.####..##.","......##...##...##......","........................","........................","......##...##...##......","......##...##...##......","........................"],"pink": ["........................","........................","........................","........................","........................","........................","..###.....###.....###...",".#####...#####...#####..",".#####...#####...#####..",".##.##...##.##...##.##..",".##.##...##.##...##.##..",".##.###.###.###.###.###.",".##.###.###.###.###.###.",".....##.##...##.##......",".....##.##...##.##......",".....#####...#####......",".....#####...#####......","......###.....###.......","........................","........................","........................","........................","........................","........................"],"brown": ["........................","........................","........................","........................","..#####.........#####...",".#######.......#######..",".###.####.....####.###..",".##...####...####...###.",".##....####.####.....##.","........#######.........",".........#####..........","........................","........................","..#####.........#####...",".#######.......#######..",".###.####.....####.###..",".##...####...####...###.",".##....####.####.....##.","........#######.........",".........#####..........","........................","........................","........................","........................"],"womb": ["........................",".........######.........","......############......",".....####......####.....","....###..........###....","...###............###...","..###..............###..","..##................##..","..##......####......##..",".##.....########.....##.",".##.....##....##.....##.",".##....##......##....##.",".##....##......##....##.",".##....##......##....##.",".##....##......##....##.","..##....##....##....##..","..##....########....##..","..###.....####.....###..","...###............###...","....###..........###....",".....####......####.....","......############......",".........######.........","........................"],"rain": ["........................","........................",".........######.........",".......##########.......","......###......###......",".....###........##......",".....##.........####....","...####..........####...","..####.............###..",".###................###.",".##..................##.",".##..................##.",".##..................##.",".###................###.","..####################..","...##################...","........................","......##....##....##....","......##....##....##....",".....##....##....##.....",".....##....##....##.....","........................","........................","........................"],"fan": ["........................",".......#####............","......#######...........","......##...##...........","......##...##...........","......##...##...........",".......##..##.....####..",".......##.##....#######.","........####..####...##.","........###...##.....##.","..............###....##.","..#####....##..########.",".########..##....#####..",".##....###..............",".##.....##...###........",".##...####..####........",".#######....##.##.......","..####.....##..##.......","...........##...##......","...........##...##......","...........##...##......","...........#######......","............#####.......","........................"],"car": ["........................","........................","........................",".....##############.....","....################....","...###............###...","...##..............##...","..###..............###..","..##................##..","..##................##..",".######################.","########################","##....................##","##.###............###.##","##.###............###.##","##....................##","##....................##","########################","########################","..###..............###..","..###..............###..","........................","........................","........................"],"plane": ["...........##...........","..........####..........","..........####..........",".........##..##.........",".........##..##.........",".........##..##.........",".........##..##.........",".........##..##.........",".......####..####.......",".....####......####.....","...####..........####...",".####..............####.","###......##..##......###","##...######..######...##","#######..##..##..#######",".###.....##..##.....###.",".........##..##.........","........###..###........",".......###....###.......","......###......###......","......##..####..##......","......############......",".......##......##.......","........................"],"play": [".##.......","####......","#####.....","#######...","#########.","#########.","#######...","#####.....","####......",".##......."],"pause": [".##....##.","####..####","####..####","####..####","####..####","####..####","####..####","####..####","####..####",".##....##."]};

ART.moon = [".....##.........", "...###..........", "..###...........", ".####...........", ".####...........", "#####...........", "#####...........", "#####...........", "######..........", "#######........#", "########......##", ".##############.", ".##############.", "..############..", "...##########...", ".....######....."];
ART.camera = [
'........................','........................','........................','....######..............','....######...####.......','.######################.','########################','##....................##','##..####............####','##..####..######....####','##......########......##','##.....###....###.....##','##....###......###....##','##....##...##...##....##','##....##..###...##....##','##....##..##....##....##','##....###......###....##','##.....###....###.....##','##......########......##','##........####........##','########################','.######################.','........................','........................'];
ART.mic = [
'.....##############.....','....################....','....##............##....','....##.##.##.##.#.##....','....##............##....','....##.##.##.##.#.##....','....##............##....','....##.##.##.##.#.##....','....##............##....','....################....','.##.################....','###.##............##....','##..##.##......##.##....','##..##.##......##.##....','##..##............##....','##..##............##....','###.##............##....','.##.##............##....','....################....','.....##############.....','..........####..........','..........####..........','...........####.........','...........####.........'];
const DIG = ['.##.|#..#|#..#|#..#|.##.','..#.|.##.|..#.|..#.|.###','###.|...#|.##.|#...|####','###.|...#|.##.|...#|###.','#..#|#..#|####|...#|...#','####|#...|###.|...#|###.','.##.|#...|###.|#..#|.##.','####|...#|..#.|.#..|.#..','.##.|#..#|.##.|#..#|.##.','.##.|#..#|.###|...#|.##.'];
ART.fish = ["...................#.....#........", "...................##...##........", "..............##...###.#.#...##...", "...............##..#.###.#.###....", "...............#.###.###.###.#....", "..........##..##.###.##.###.#.....", "...........######.##.##.###.#.....", "...........##.###.##.##.##.#......", "...........###.##########.##......", "........##########......####......", ".........##.####...........##.....", "####.....#####....#..........#....", "#..##....###...#.#...#........#...", "##...##...##..#.#...#..#####...#..", ".#.##.##..#.....#..#...#.#.#....#.", ".#...#####.####....#............#.", "..###.##...#...####.....###...#..#", "..#..###...####...#..............#", "..###.##....#..##.#....#......####", ".#...#####..###...#.....#....#...#", ".#.##.##..#..#..#..#.....####...#.", "##...##..###.###...#............#.", "#..##...#..#........#..........#..", "####....#.#.#........##......##...", "........##..#..............##.....", "........#..#.##############.......", "........####....#...#.####........", "................#.#.#.####........", "................##.#...##.........", "...............#..#....#..........", "...............####..............."];
ART.endless = ['.##...##.','#..#.#..#','#...#...#','#..#.#..#','.##...##.'];

const { floor, ceil, sin, cos, hypot, atan2, sqrt, max, min, round, abs, PI, exp } = Math;
const TAU = PI * 2, mod = (a, n) => ((a % n) + n) % n;
const sprites = {};
const sprite = (name) => sprites[name] || (sprites[name] = parse(ART[name]));
function parse(rows) {
  const cells = [], w = max(...rows.map((r) => r.length)), h = rows.length;
  rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === '#') cells.push([x, y]); });
  // unlit cells held inside closed outlines, so a background never shows through an icon
  const shut = new Uint8Array(w * h), open = [];
  cells.forEach(([x, y]) => { shut[y * w + x] = 1; });
  const visit = (x, y) => { if (x >= 0 && y >= 0 && x < w && y < h && !shut[y * w + x]) { shut[y * w + x] = 1; open.push([x, y]); } };
  for (let x = 0; x < w; x++) { visit(x, 0); visit(x, h - 1); }
  for (let y = 0; y < h; y++) { visit(0, y); visit(w - 1, y); }
  while (open.length) { const [x, y] = open.pop(); visit(x - 1, y); visit(x + 1, y); visit(x, y - 1); visit(x, y + 1); }
  const inside = [];
  for (let i = 0; i < w * h; i++) if (!shut[i]) inside.push([i % w, floor(i / w)]);
  return { w, h, cells, inside };
}
const hash = (x, y, z = 0) => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const noise = (x, y) => {
  const xi = floor(x), yi = floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi), b = hash(xi, yi + 1);
  const top = a + (hash(xi + 1, yi) - a) * u, bottom = b + (hash(xi + 1, yi + 1) - b) * u;
  return top + (bottom - top) * v;
};

/* ---------- morph: every cell travels to a place in the next icon, shortest total distance ---------- */
const morphs = {};
function morph(a, b) {
  const key = a + '>' + b;
  if (morphs[key]) return morphs[key];
  const A = sprite(a), B = sprite(b), n = max(A.cells.length, B.cells.length);
  const dax = floor((24 - A.w) / 2), day = floor((24 - A.h) / 2), dbx = floor((24 - B.w) / 2), dby = floor((24 - B.h) / 2);
  const f = Array.from({ length: n }, (_, i) => { const c = A.cells[i % A.cells.length]; return [c[0] + dax, c[1] + day]; });
  const g = Array.from({ length: n }, (_, i) => { const c = B.cells[i % B.cells.length]; return [c[0] + dbx, c[1] + dby]; });
  const cost = (i, j) => (f[i][0] - g[j][0]) ** 2 + (f[i][1] - g[j][1]) ** 2 - (A.cells.length !== B.cells.length && (A.cells.length < B.cells.length ? i < A.cells.length : j < B.cells.length) ? 1e6 : 0);
  const rp = new Float64Array(n + 1), cp = new Float64Array(n + 1), row = new Int32Array(n + 1), prev = new Int32Array(n + 1);
  for (let r = 1; r <= n; r++) {
    row[0] = r; let col = 0; const slack = new Float64Array(n + 1).fill(Infinity), used = new Uint8Array(n + 1);
    do {
      used[col] = 1; const q = row[col]; let d = Infinity, nx = 0;
      for (let c = 1; c <= n; c++) { if (used[c]) continue; const v = cost(q - 1, c - 1) - rp[q] - cp[c]; if (v < slack[c]) { slack[c] = v; prev[c] = col; } if (slack[c] < d) { d = slack[c]; nx = c; } }
      for (let c = 0; c <= n; c++) if (used[c]) { rp[row[c]] += d; cp[c] -= d; } else slack[c] -= d;
      col = nx;
    } while (row[col]);
    do { const p = prev[col]; row[col] = row[p]; col = p; } while (col);
  }
  const out = []; for (let c = 1; c <= n; c++) out.push([...f[row[c] - 1], ...g[c - 1]]);
  return (morphs[key] = out);
}
function eachMorph(a, b, p, plot) {
  for (const [ax, ay, bx, by] of morph(a, b)) {
    const u = min(1, max(0, (p - ((24 - ax) / 24) * 0.25) / 0.75)), t = u * u * (3 - 2 * u);
    plot(round(ax + (bx - ax) * t), round(ay + (by - ay) * t));
  }
}

/* ---------- fields: one rule each, cells on or off ---------- */
const FIELD = {
  white(g, t) { for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (hash(x, y, floor(t * 0.9 + hash(x, y, 7) * 64)) < 0.065) g.on(x, y); },
  pink(g, t) {
    for (const s of [1, 2, 4, 8]) { const dot = max(1, floor((s * 3) / 4)); for (let y = 0; y <= g.h / s; y++) for (let x = 0; x <= g.w / s; x++) if (hash(x, y, floor((t * 0.8) / s + hash(x, y, s) * 64) + s * 1000) < 0.021) for (let j = 0; j < dot; j++) for (let i = 0; i < dot; i++) g.on(x * s + i, y * s + j); }
  },
  brown(g, t) {
    const n = max(4, floor(g.h / 20));
    for (let k = 0; k < n; k++) { let last = null; for (let x = 0; x < g.w; x++) { const u = x / 47 + t * 0.05, y = round(((k + 0.5) / n) * g.h + (noise(u + k * 9.1, k * 3.3 + t * 0.05) - 0.5) * 30 + (noise(u * 2.3 + k * 5, k + 40) - 0.5) * 11 + (noise(u * 7 + k * 3, k + 80) - 0.5) * 3); for (let q = min(last ?? y, y); q <= max(last ?? y, y); q++) g.on(x, q); last = y; } }
  },
  womb(g, t) {
    const reach = max(g.w, g.h) * 0.6, beat = 60 / 66;
    for (const b of [0, 1]) { const ph = t - b * 0.25, k = b ? 0.45 : 1; for (let n = floor(ph / beat); ; n--) { const r = g.r + (ph - n * beat) * 26; if (r > reach * 1.15) break; ring(g, g.cx, g.cy, r, k * (1.15 - r / reach), n * 2 + b); } }
  },
  rain(g, t) {
    const count = min(420, max(60, floor((g.w * g.h) / 153)));
    for (let i = 0; i < count; i++) {
      const z = i % 3, sp = [62, 92, 130][z], ground = g.h * ([0.72, 0.85, 0.97][z] - hash(i, 3) * 0.1), T = (ground + 30) / sp + 0.9 + hash(i, 1) * 1.4, l = t + hash(i, 2) * T, n = floor(l / T), age = l - n * T, x = hash(i, n, 5) * g.w, y = age * sp - 20;
      if (y < ground) for (let k = 0; k < [3, 5, 8][z]; k++) g.on(round(x), round(y - k));
      else { const s = age - (ground + 20) / sp; if (s < 0.4) { const r = 1 + s * [6, 10, 15][z]; for (let q = 0; q < 10; q++) g.on(round(x + cos((q / 10) * TAU) * r), round(ground + sin((q / 10) * TAU) * r * 0.3)); } }
    }
  },
  fan(g, t) {
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const dx = x - g.cx, dy = y - g.cy, d = hypot(dx, dy); if (d < g.r || mod(d, 5) >= 1) continue; const a = mod(atan2(dy, dx) - t * 0.9 + d * 0.011, PI / 2) / (PI / 2); if (a < 0.2 || (a < 0.42 && !((x + y) & 1))) g.on(x, y); }
  },
  car(g, t) {
    const u = g.r / 38, cx = g.cx, wheels = g.cy - max(g.r - 27, -6), drop = min(2 * g.r, wheels - 4), hz = wheels - drop, tr = t * 0.6;
    const bend = (d) => { const a = d - 1, q = tr * 0.8; return ((20 * u) / d) * (sin(q + a * 0.8) - sin(q) - a * 0.8 * cos(q)); };
    const sq = (x, y, s) => { const l = round(x - s / 2), m = round(y - s / 2); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) g.on(l + i, m + j); };
    for (let x = 0; x < g.w; x++) if (hash(x, 1) < 0.34) sq(x + 0.5, hz + 0.5, 1);
    for (let y = floor(hz + 5) + 1; y < g.h; y++) { const d = drop / (y - hz), m = cx + bend(d); for (const s of [-1, 1]) if (hash(y, s + 5) < 0.8) sq(m + (s * 17 * u) / d, y, 1); if (d < 6 && mod(tr + d, 0.6) < 0.22) sq(m, y, d < 0.6 ? 2 : 1); }
    const first = floor((tr - 0.7) / 1.3) + 1;
    for (let k = first; k < first + 6; k++) { const d = k * 1.3 - tr + 1, m = cx + bend(d); for (const s of [-1, 1]) for (let q = 0; q < 5; q++) if (hash(k, q, 17) <= 6 - d) sq(m + (s * 30 * u) / d, hz + (drop - 36 * u) / d + (q * 9 * u) / d, q ? 1 : max(1, round((1.6 * u) / d))); }
  },
  plane(g, t) {
    const flown = round(t * 15), H = (x, v) => noise(x / 46, v / 46 + 500) * 0.72 + noise(x / 15 + 90, v / 15) * 0.28, rows = g.rows || (g.rows = new Map());
    for (let y = 0; y < g.h; y++) {
      const v = flown - y; let r = rows.get(v);
      if (!r) { r = []; for (let x = 0; x < g.w; x++) { const h = H(x, v); if (ground(x, v, h, H(x + 1, v), H(x, v - 1))) r.push(x); } rows.set(v, r); if (rows.size > g.h * 2) for (const k of rows.keys()) if (k < flown - g.h) rows.delete(k); }
      for (const x of r) g.on(x, y);
    }
  },
  /* a voice goes into the mic on the left and comes out changed on the right */
  voice(g, t) {
    const amp = min(g.h * 0.2, 46);
    const say = (s) => { const syl = max(0, noise(s * 1.1, 3) - 0.3) * 1.6; return syl * (0.35 + 0.65 * noise(s * 9, 11)); };
    for (let x = 0; x < g.w; x++) {
      const d = abs(x - g.cx), s = t * 0.55 - (x - g.cx) / 95;
      if (x < g.cx) { if (x % 3) continue; const a = round(say(s) * amp); for (let y = -a; y <= a; y++) g.on(x, g.cy + y); if (!a) g.on(x, g.cy); }
      else for (let e = 0; e < 4; e++) { if ((x + e) % 4) continue; const k = 1 - e * 0.2, a = floor((say(s - e * 0.42) * amp * k) / 3) * 3, oy = e * (e & 1 ? 1 : -1) * min(18, g.h / 24) * min(1, d / 90); for (let y = -a; y <= a; y++) if (hash(x, y, e) < (e ? 0.75 - e * 0.18 : 1)) g.on(x, round(g.cy + oy + y)); }
    }
  },
  /* a contact sheet, winding past */
  film(g, t) {
    const fw = 34, fh = 26, off = floor(t * 6), cols = ceil(g.w / fw) + 1, x0 = floor((g.w - cols * fw) / 2);
    for (let c = 0; c < cols; c++) {
      const up = c & 1 ? -1 : 1, shift = off * up + c * 9;
      for (let r = floor(shift / fh) - 1; r <= floor((shift + g.h) / fh) + 1; r++) {
        const X = x0 + c * fw, Y = r * fh - shift; if (Y > g.h || Y < -fh) continue;
        if (hash(c, r, 4) < 0.45) continue;
        for (let i = 0; i <= 26; i++) { g.on(X + i, Y); g.on(X + i, Y + 19); }
        for (let j = 0; j <= 19; j++) { g.on(X, Y + j); g.on(X + 26, Y + j); }
        const sx = X + 6 + floor(hash(c, r, 6) * 14), sy = Y + 5 + floor(hash(c, r, 7) * 3);
        for (const [a, b] of [[-1, -2], [0, -2], [1, -2], [-2, -1], [2, -1], [-2, 0], [2, 0], [-2, 1], [2, 1], [-1, 2], [0, 2], [1, 2]]) g.on(sx + a, sy + b); let last = null; for (let i = 1; i < 26; i++) { const y = Y + 13 - round((noise(i / 7 + c * 13, r * 7.7) - 0.5) * 9); for (let q = min(last ?? y, y); q <= max(last ?? y, y); q++) g.on(X + i, q); last = y; }
      }
    }
  }
};
function ring(g, cx, cy, r, density, seed) {
  for (let y = max(0, floor(cy - r) - 1); y <= min(g.h - 1, cy + r + 1); y++) { const dy = y - cy, o = r * r - dy * dy; if (o < 0) continue; const i = (r - 1.15) ** 2 - dy * dy, to = floor(sqrt(o)), from = i > 0 ? floor(sqrt(i)) + 1 : 0; for (let d = from; d <= to; d++) { if (hash(cx + d, y, seed) < density) g.on(cx + d, y); if (hash(cx - d, y, seed) < density) g.on(cx - d, y); } }
}
function ground(x, v, here, right, below) {
  const C = 0.5, crosses = (l) => here > l !== right > l || here > l !== below > l;
  if (crosses(C)) return true;
  if (here < C) { if (here > C - 0.07) return crosses(C - 0.045) && hash(floor(x / 3), Math.trunc(v / 3), 41) < 0.5; const w = hash(floor(x / 12), floor(v / 7), 42); return w < 0.22 && mod(v, 7) === floor(w * 30) && mod(x, 12) >= 2 && mod(x, 12) <= 4; }
  if (here < C + 0.05) return false;
  const p = hash(floor(x / 22), floor(v / 16), 43);
  if (p < 0.3) { const fx = mod(x, 22), fy = mod(v, 16); if (fx < 2 || fy < 2) return false; return p < 0.15 ? fx % 4 === 2 && fy % 2 === 0 : fy % 4 === 2 && fx % 2 === 0; }
  const tx = floor(x / 5), tv = floor(v / 5); if (noise(tx / 5 + 30, tv / 5) < 0.5 || hash(tx, tv, 44) > 0.55) return false;
  const dx = mod(x, 5), dy = mod(v, 5); return ((dx === 1 && dy !== 1) || (dy === 1 && dx !== 1)) && dx < 3 && dy < 3;
}

/* ---------- a grid of cells on a canvas ---------- */
const INK = [184, 201, 226], QUIET = [84, 93, 106], FILL = [31, 36, 43];
class Grid {
  constructor(canvas, cell) { this.c = canvas; this.cell = cell; this.ctx = canvas.getContext('2d'); }
  fit() {
    const dpr = window.devicePixelRatio || 1, W = this.c.clientWidth, H = this.c.clientHeight;
    this.px = max(1, round(this.cell * dpr)); this.size = this.px / dpr;
    const w = max(1, ceil(W / this.size)), h = max(1, ceil(H / this.size));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.rows = null; this.a = new Uint8Array(w * h);
    this.c.width = w; this.c.height = h; this.img = this.ctx.createImageData(w, h);
    // stretch so that one cell is always a whole number of screen pixels
  }
  on(x, y, v = 1) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.a[y * this.w + x] = v; }
  clear() { this.a.fill(0); }
  /* icon with the app's two dark cells around each lit one */
  icon(cells, inside, x0, y0, s = 1, ink = 2) {
    const pad = 2;
    for (const [x, y] of cells) for (let j = -pad; j < s + pad; j++) for (let i = -pad; i < s + pad; i++) this.on(x0 + x * s + i, y0 + y * s + j, 0);
    for (const [x, y] of inside) for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) this.on(x0 + x * s + i, y0 + y * s + j, 0);
    for (const [x, y] of cells) for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) this.on(x0 + x * s + i, y0 + y * s + j, ink);
  }
  paint() {
    const d = this.img.data;
    for (let i = 0; i < this.a.length; i++) { const v = this.a[i], q = i * 4, c = v === 1 ? QUIET : v === 2 ? INK : FILL; d[q] = c[0]; d[q + 1] = c[1]; d[q + 2] = c[2]; d[q + 3] = v ? 255 : 0; }
    this.ctx.putImageData(this.img, 0, 0);
  }
}

/* ---------- scenes ---------- */
const SCENES = {
  /* one icon in the middle of its own field */
  app(g, t, o) {
    g.cx = floor(g.w * (o.x ?? 0.5)); g.cy = floor(g.h * (o.y ?? 0.4)); const s = o.scale || 1; g.r = 20 * s;
    FIELD[o.field](g, t);
    const S = sprite(o.icon); g.icon(S.cells, S.inside, g.cx - floor((S.w * s) / 2), g.cy - floor((S.h * s) / 2), s);
  },
  icon(g, t, o) { const S = sprite(o.icon), s = o.scale || 1; g.icon(S.cells, S.inside, floor((g.w - S.w * s) / 2), floor((g.h - S.h * s) / 2), s); },
  /* "Throw it in the water": each app drops in, floats, and lets go */
  water(g, t) {
    const wide = g.w > 200, s = wide ? 3 : 2, cx = floor(g.w * (wide ? 0.74 : 0.5)), hz = floor(g.h * (wide ? 0.42 : 0.64)), float = floor(g.h * (wide ? 0.72 : 0.86));
    for (let y = hz; y < g.h; y++) {
      const near = (y - hz) / (g.h - hz), gap = 2 + floor(near * 5); if ((y - hz) % gap && y !== hz) continue;
      const len = 3 + floor(near * 9), span = len * 3 + 6, row = floor((y - hz) / gap), drift = t * (1 + near * 3) * (row & 1 ? 1 : -1);
      for (let x = 0; x < g.w; x++) { const u = x + drift + row * 17, k = floor(u / span); if (y === hz ? hash(x, 1) < 0.4 : hash(k, row, 9) < 0.42 && mod(u, span) < len * (0.5 + hash(k, row, 8))) g.on(x, y); }
    }
    const T = 6.4, n = floor(t / T), u = t - n * T, name = ['moon', 'mic', 'camera'][mod(n, 3)], S = sprite(name), h = S.h * s, w = S.w * s, x0 = cx - floor(w / 2), sink = floor(h * 0.24);
    // rings, from every touch
    const wave = (age, seed) => { if (age < 0 || age > 4.4) return; const r = 6 + age * 26, den = 0.95 * (1 - age / 4.4); for (let q = 0; q < r * 7; q++) { const a = (q / (r * 7)) * TAU, y = round(float + sin(a) * r * 0.26); if (y > hz && hash(q >> 2, seed, 21) < den) g.on(round(cx + cos(a) * r), y); } };
    const hit = 0.75; for (const [i, d] of [0, 0.45, 1.0, 5.0, 5.35].entries()) { wave(u - hit - d, n * 9 + i); wave(u + T - hit - d, n * 9 - 9 + i); }
    let y0, melt = 0;
    if (u < hit) { const k = (u / hit) ** 2; y0 = round(-h + (float - h + sink + h) * k); }
    else if (u < 5) y0 = round(float - h + sink + sin((u - hit) * 5) * 5 * exp(-(u - hit) * 1.4) + sin(u * 1.9) * 1.2);
    else { melt = (u - 5) / 1.1; y0 = round(float - h + sink + melt * melt * h * 0.9); }
    if (melt < 1.2) {
      const dry = (c) => y0 + c[1] * s < float;
      g.icon(S.cells.filter(dry), S.inside.filter(dry), x0, y0, s);
      // what is under the surface is only a broken reflection
      for (const [x, y] of S.cells) if (y0 + y * s >= float || y > S.h * 0.55) for (let i = 0; i < s; i++) { const ry = y0 + y * s >= float ? y0 + y * s : float + (float - (y0 + y * s)) / 2; if (hash(x * s + i, y, floor(t * 5)) < 0.4) g.on(x0 + x * s + i + round(sin(ry * 0.9 + t * 4)), round(ry)); }
    }
    // splash
    for (const [at, power] of [[hit, 1], [5.2, 0.45]]) { const a = u - at; if (a > 0 && a < 1.3) for (let i = 0; i < 46 * power; i++) { const vx = (hash(i, n, 31) - 0.5) * 90, vy = -(30 + hash(i, n, 32) * 62) * sqrt(power), y = float + vy * a + 62 * a * a; if (y < float + 4) g.on(round(cx + sign(vx) * w * 0.3 + vx * a), round(y), 2); } }
  },
  /* the Punk Tactics fish, swimming back. It moves in whole cells, so its lines never break */
  fish(g, t, o) {
    for (let y = 2; y < g.h; y += 5) { const v = 5 + hash(y, 3) * 7, off = floor(t * v), first = floor(off / 22); for (let k = first; k * 22 - off < g.w; k++) if (hash(k, y, 51) < 0.2) { const n = 3 + floor(hash(k, y, 52) * 6); for (let i = 0; i < n; i++) g.on(k * 22 - off + i, y); } }
    const S = sprite('fish'), s = g.w > 190 ? 3 : 2, x0 = round(g.w * o.x - (S.w * s) / 2 + sin(t * 0.5) * 6), y0 = round(g.h * o.y - (S.h * s) / 2 + sin(t * 0.8) * 4);
    const sway = (x) => round(sin(t * 3 + x / 5) * 1.3 * max(0, 1 - x / 10));
    const big = (cells) => { const out = []; for (const [x, y] of cells) for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) out.push([x * s + i, (y + sway(x)) * s + j]); return out; };
    g.icon(big(S.cells), big(S.inside), x0, y0);
  },
  /* the date the camera writes, and the date Charmatic saves */
  date(g, t, o) {
    const text = o.text, bad = o.bad; let w = -2; for (const c of text) w += (c === ':' ? 1 : c === ' ' ? 1 : 4) + 2;
    let x = floor((g.w - w) / 2); if (o.left) x = 0; const y = floor((g.h - 5) / 2);
    [...text].forEach((c, i) => {
      if (c === ':') { if (i !== bad || o.still || t % 1.2 < 0.75) { g.on(x, y + 1, 2); g.on(x, y + 3, 2); } x += 3; }
      else if (c === ' ') x += 3;
      else { DIG[+c].split('|').forEach((r, j) => [...r].forEach((q, k) => q === '#' && g.on(x + k, y + j, 2))); x += 6; }
    });
  },
  /* a strip of video. .avi keeps every picture whole, .mp4 one whole picture and then only the cells that changed */
  video(g, t, o) {
    const W = 28, H = 21, step = W + 4, off = floor(t * 5), y0 = floor((g.h - H) / 2);
    const shot = (n) => { const a = new Uint8Array(W * H), k = mod(n, 16), sx = 3 + k * 1.5, sy = 11 - sin((k / 15) * PI) * 6; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const hill = 15 - round(2.5 * sin(x / 4 + 1) + 1.5 * sin(x / 2.2)); if (y === hill || (y > hill && (x + y) % 3 === 0) || (y < hill && hypot(x - sx, y - sy) < 3.2)) a[y * W + x] = 1; } return a; };
    for (let n = floor(off / step); n * step - off < g.w; n++) {
      const x0 = n * step - off, whole = !o.changes || mod(n, 6) === 0, now = shot(n), was = whole ? null : shot(n - 1);
      for (let x = 0; x < W; x++) { g.on(x0 + x, y0, whole ? 2 : 1); g.on(x0 + x, y0 + H - 1, whole ? 2 : 1); }
      for (let y = 0; y < H; y++) { g.on(x0, y0 + y, whole ? 2 : 1); g.on(x0 + W - 1, y0 + y, whole ? 2 : 1); }
      for (let i = 0; i < now.length; i++) if (whole ? now[i] : now[i] !== was[i]) g.on(x0 + (i % W), y0 + floor(i / W), 2);
    }
  },
  /* the Hush screen */
  hush(g, t, o) {
    g.cx = floor(g.w / 2); g.r = 38; g.cy = floor(g.h * 0.42);
    const p = min(1, (t - o.changed) / 0.55), draw = o.fields;
    if (p < 1 && o.from !== o.sound) {
      FIELD[o.from](g, t); const keep = g.a.slice(); g.clear(); FIELD[o.sound](g, t);
      for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const q = y * g.w + x, s = o.dir > 0 ? 1 - x / g.w : x / g.w; if (p * 1.5 - 0.25 <= s * 0.9 + (hash(x, y, 3) - 0.5) * 0.35 + 0.05) g.a[q] = keep[q]; }
    } else FIELD[o.sound](g, t);
    const x0 = g.cx - 12, y0 = g.cy - 31;
    if (p < 1 && o.from !== o.sound) { const cells = []; eachMorph(o.from, o.sound, p, (x, y) => cells.push([x, y])); g.icon(cells, [], x0, y0); }
    else { const S = sprite(o.sound); g.icon(S.cells, S.inside, x0, y0); }
    const E = sprite('endless'); g.icon(E.cells, [], g.cx - 4, y0 + 48);
    for (let y = -4; y < 14; y++) for (let x = -24; x < 24; x++) g.on(g.cx + x, y0 + 29 + y, 0); // the name, set in Jersey 10 above
    for (const s of [-1, 1]) { const c = []; for (let y = 0; y < 6; y++) { const i = min(y, 5 - y); c.push([s * i, y], [s * (i + 1), y]); } g.icon(c, [], g.cx + s * 29 - (s < 0 ? 1 : 0), y0 + 31); }
    const by = g.cy + 60; for (let y = -14; y < 14; y++) for (let x = -14; x < 14; x++) if (hypot(x + 0.5, y + 0.5) < 14) g.on(g.cx + x, by + y, 3);
    const P = sprite(o.playing ? 'pause' : 'play'); for (const [x, y] of P.cells) g.on(g.cx - 5 + x + (o.playing ? 0 : 1), by - 5 + y, 2);
  }
};
const sign = (v) => (v < 0 ? -1 : 1);

/* Runs a scene on a canvas. Text marked data-clear inside `root` keeps the background away from it. */
function run(canvas, scene, o = {}, root = null) {
  const g = new Grid(canvas, o.cell || 4), quiet = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, last = 0, seen = true, dead = false, t = o.start ?? 3, before = 0, holes = [];
  const measure = () => {
    holes = []; if (!root) return; const b = canvas.getBoundingClientRect(); if (!b.width) return; const k = canvas.clientWidth / b.width / g.size;
    root.querySelectorAll('[data-clear]').forEach((e) => { const r = document.createRange(); r.selectNodeContents(e); for (const q of e.dataset.clear === 'box' ? [e.getBoundingClientRect()] : r.getClientRects()) holes.push([floor((q.left - b.left) * k) - 3, floor((q.top - b.top) * k) - 1, ceil((q.right - b.left) * k) + 3, ceil((q.bottom - b.top) * k) + 1]); });
  };
  const draw = () => {
    g.clear(); SCENES[scene](g, t, o);
    for (const [x1, y1, x2, y2] of holes) for (let y = max(0, y1); y < min(g.h, y2); y++) for (let x = max(0, x1); x < min(g.w, x2); x++) if (g.a[y * g.w + x] === 1) g.a[y * g.w + x] = 0;
    g.paint();
  };
  const fit = () => { if (dead || !canvas.clientWidth) return; g.fit(); canvas.style.imageRendering = 'pixelated'; measure(); draw(); };
  const tick = (now) => {
    raf = 0; if (dead) return; const dt = min(0.1, (now - before) / 1000); before = now; t += dt; api.t = t;
    if (now - last > (o.changed !== undefined && t - o.changed < 0.6 ? 15 : 48)) { last = now; if (g.w) draw(); }
    go();
  };
  const go = () => { if (!raf && !dead && seen && !quiet.matches) raf = requestAnimationFrame(tick); };
  const wake = () => { before = performance.now(); if (quiet.matches) { cancelAnimationFrame(raf); raf = 0; draw(); } else go(); };
  const ro = new ResizeObserver(fit); ro.observe(canvas);
  const io = new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) wake(); }, { rootMargin: '80px' }); io.observe(canvas);
  quiet.addEventListener('change', wake); if (document.fonts) document.fonts.ready.then(fit);
  const api = { t, o, draw() { if (quiet.matches && o.changed !== undefined) o.changed = -9; if (g.w) draw(); }, stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); quiet.removeEventListener('change', wake); } };
  fit(); wake();
  return api;
}

/* ---------- sounds: Hush's generators, written out for the browser ---------- */
function filters(sr) {
  const c = (f) => min(max(f, 10), sr * 0.45);
  const biquad = (b0, b1, b2, a0, a1, a2) => { let z1 = 0, z2 = 0; b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0; return (x) => { const y = b0 * x + z1; z1 = b1 * x - a1 * y + z2; z2 = b2 * x - a2 * y; return y; }; };
  const w = (f, q) => { const w0 = (TAU * c(f)) / sr; return [cos(w0), sin(w0) / (2 * q)]; };
  return {
    lp1(f) { const a = 1 - exp((-TAU * c(f)) / sr); let y = 0; return (x) => (y += a * (x - y)); },
    hp1(f) { const r = exp((-TAU * c(f)) / sr); let px = 0, y = 0; return (x) => { y = r * (y + x - px); px = x; return y; }; },
    lp(f, q) { const [k, a] = w(f, q); return biquad((1 - k) / 2, 1 - k, (1 - k) / 2, 1 + a, -2 * k, 1 - a); },
    hp(f, q) { const [k, a] = w(f, q); return biquad((1 + k) / 2, -(1 + k), (1 + k) / 2, 1 + a, -2 * k, 1 - a); },
    bp(f, q) { const [k, a] = w(f, q); return biquad(a, 0, -a, 1 + a, -2 * k, 1 - a); },
    pink() { let a = 0, b = 0, c1 = 0, d = 0, e = 0, f = 0, g = 0; return (x) => { a = 0.99886 * a + x * 0.0555179; b = 0.99332 * b + x * 0.0750759; c1 = 0.969 * c1 + x * 0.153852; d = 0.8665 * d + x * 0.3104856; e = 0.55 * e + x * 0.5329522; f = -0.7616 * f - x * 0.016898; const p = (a + b + c1 + d + e + f + g + x * 0.5362) * 0.11; g = x * 0.115926; return p; }; }
  };
}
const rnd = () => Math.random() * 2 - 1;
const SOUND = {
  white(sr, F) { const l = F.lp1(1e4), d = F.hp1(40); return () => d(l(rnd())) * 0.13; },
  pink(sr, F) { const p = F.pink(), l = F.lp1(7500), d = F.hp1(35); return () => d(l(p(rnd()))) * 0.475; },
  brown(sr, F) { const p = F.pink(), leak = exp((-TAU * 18) / sr), st = (44100 / sr) * 0.052, d = F.hp1(38), l = F.lp1(1050), b = F.bp(190, 0.72); let y = 0; return () => { const w = rnd(); y = min(2, max(-2, (y + w * st) * leak)); return (l(d(y)) * 0.78 + b(p(w)) * 0.48) * 0.95; }; },
  womb(sr, F) {
    const p = F.pink(), f1 = F.lp(340, 0.7), f2 = F.lp1(280), ar = F.bp(260, 0.72), o = F.lp1(420), d = F.hp1(48), cyc = round((sr * 60) / 66); let i = 0, ph = 0, br = 0; const bump = (u) => 0.5 * (1 - cos(TAU * u));
    return () => { const x = p(rnd()), base = f2(f1(x)), art = ar(x), s = i / sr; if (++i >= cyc) { i = 0; ph = 0; } let e = 0, f = 52, w = 0; if (s < 0.11) { e = bump(s / 0.11) * 0.24; f = 82 - (26 * s) / 0.11; } else if (s >= 0.25 && s <= 0.34) { e = bump((s - 0.25) / 0.09) * 0.17; f = 92 - (28 * (s - 0.25)) / 0.09; } if (s >= 0.03 && s <= 0.24) w = bump((s - 0.03) / 0.21) * 0.52; else if (s >= 0.27 && s <= 0.44) w = bump((s - 0.27) / 0.17) * 0.3; let th = 0; if (e > 1e-4) { ph += (TAU * f) / sr; th = (sin(ph) * 0.58 + sin(ph * 2) * 0.42) * e; } else ph = 0; const b = 1 + sin(br) * 0.08; br += (TAU * 0.22) / sr; return d(o(base * (1 + w * 0.6) * b * 0.85 + art * (0.68 + w * 1.45) + th * 1.05)) * 2.55; };
  },
  rain(sr, F) {
    const p = F.pink(), wl = F.lp1(420), h = F.hp(520, 0.65), l = F.lp(4600, 0.65), fb = F.bp(2600, 0.95), hb = F.bp(1100, 0.85), o = F.lp1(6400), d = F.hp1(35), at = 1 - exp(-1 / (0.0015 * sr)); let g1 = Math.random() * TAU, g2 = Math.random() * TAU, fe = 0, fd = exp(-1 / (0.004 * sr)), he = 0, hs = 0, hd = exp(-1 / (0.011 * sr));
    return () => { const x = p(rnd()), w = rnd(), gu = 1 + sin(g1) * 0.045 + sin(g2) * 0.035; g1 += (TAU * 0.11) / sr; g2 += (TAU * 0.067) / sr; if (Math.random() < 55 / sr) { fe = max(fe, 0.25 + Math.random() * 0.55); fd = exp(-1 / ((0.0022 + Math.random() * 0.0045) * sr)); } fe *= fd; if (Math.random() < 14 / sr) { he = max(he, 0.3 + Math.random() * 0.65); hd = exp(-1 / ((0.007 + Math.random() * 0.011) * sr)); } he *= hd; hs += at * (he - hs); return d(o(wl(x) * 0.56 + l(h(x)) * 0.64 * gu + fb(w * fe) * 0.34 + hb(w * hs) * 0.42)) * 0.84; };
  },
  fan(sr, F) { const p = F.pink(), l = F.lp(620, 0.65), a = F.bp(320, 0.8), d = F.hp1(35); let i = 0; return () => { const x = p(rnd()), h = (TAU * 114 * i) / sr, m = 1 + sin((TAU * 0.19 * i) / sr) * 0.055; i++; return d((l(x) * 0.85 + a(x) * 0.35 + sin(h) * 0.022 + sin(h * 2) * 0.008) * m) * 1.18; }; },
  car(sr, F) { const p = F.pink(), l = F.lp(440, 0.65), b = F.bp(185, 0.72), w = F.bp(780, 0.75), o = F.lp1(1350), d = F.hp1(38); let i = 0, e = 0; return () => { const x = p(rnd()), s = i++ / sr, m = 1 + sin(TAU * 0.13 * s) * 0.035 + sin(TAU * 0.21 * s) * 0.025; e += (TAU * (76 + sin(TAU * 0.08 * s) * 1.1)) / sr; return d(o((l(x) * 0.8 + b(x) * 0.62) * m + w(x) * 0.24 + sin(e) * 0.026 + sin(e * 2) * 0.015 + sin(e * 3) * 0.006)) * 1.42; }; },
  plane(sr, F) { const p = F.pink(), f = F.lp1(190), s = F.lp(1650, 0.62), v = F.bp(950, 0.68), tb = F.bp(240, 1.35), o = F.lp1(3400), d = F.hp1(38); let i = 0; return () => { const x = p(rnd()), q = i++ / sr, m = 1 + sin(TAU * 0.055 * q) * 0.022 + sin(TAU * 0.089 * q) * 0.014, a = TAU * 92 * q; return d(o(f(x) * 0.52 + (s(x) * 0.64 + v(x) * 0.34) * m + tb(x) * 0.36 + (sin(a) + sin(TAU * 92.35 * q)) * 0.012 + sin(a * 2) * 0.008)) * 0.76; }; }
};
function player() {
  let ctx = null, voice = null; const made = {};
  const buffer = (name) => {
    if (made[name]) return made[name];
    const sr = ctx.sampleRate, n = round((sr * 60) / 66) * 13, f = floor(sr * 0.5), next = SOUND[name](sr, filters(sr)), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), x = new Float32Array(n + f);
    for (let i = 0; i < sr; i++) if (name !== 'womb') next(); // let the filters settle
    for (let i = 0; i < n + f; i++) x[i] = Math.tanh(next());
    for (let i = 0; i < n; i++) d[i] = i < f ? x[i] * sqrt(i / f) + x[n + i] * sqrt(1 - i / f) : x[i];
    return (made[name] = b);
  };
  const stop = () => { if (!voice) return; const v = voice; voice = null; v.g.gain.cancelScheduledValues(ctx.currentTime); v.g.gain.setTargetAtTime(0, ctx.currentTime, 0.12); v.s.stop(ctx.currentTime + 0.9); };
  return {
    play(name) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ctx = ctx || new A(); ctx.resume(); stop(); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffer(name); s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(0.8, ctx.currentTime, 0.25); s.connect(g); g.connect(ctx.destination); s.start(); voice = { s, g }; return true; },
    stop, close() { if (ctx) ctx.close(); ctx = null; voice = null; }
  };
}
window.PunkPixels = { run, player };
})();
