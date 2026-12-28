/* Charmatic's blind box, rebuilt for the page from the app's own code: the same 14 cameras, odds, timing and colours.
   The boxes are drawn in the page's square pixels. The camera inside is the app's picture of it. */
(() => {
const INK = '#B8C9E2', QUIET = '#545D6A', FILL = '#1F242B', BG = '#0E1116';
const SECRET_ODDS = 48;
// sheet: place in the picture sheet, five across. canvas, ink, soft, accent, on: the app theme's colours
const E = (sheet, series, name, canvas, ink, soft, accent, on, head, secret = false) => ({ sheet, series, name, canvas, ink, soft, accent, on, head, secret });
const EDITIONS = [
  E(0, 0, 'Amber', '#FFFDF7', '#1A1A1A', '#5E5544', '#FFB700', '#1A1A1A', '#FFB700'),
  E(1, 0, 'Crimson', '#FFF9F9', '#1E1213', '#6B4B4D', '#E30613', '#FFFFFF', '#E30613'),
  E(2, 0, 'Midnight', '#0E0E12', '#F5F6FA', '#A6AABF', '#FFB700', '#121216', '#121216'),
  E(3, 0, 'Cobalt', '#F6F9FF', '#111D33', '#46597A', '#1E64C8', '#FFFFFF', '#1E64C8'),
  E(4, 0, 'Silver', '#F7F7F8', '#1A1B1E', '#545763', '#C9185B', '#FFFFFF', '#D9D9D9'),
  E(5, 0, 'Warm Cream', '#FBF8F1', '#1E1B16', '#5E5648', '#1E64C8', '#FFFFFF', '#F5EFE0'),
  E(6, 0, 'Frosted', '#FEF7FF', '#1D1B20', '#49454F', '#6750A4', '#FFFFFF', '#F3EDF7', true),
  E(7, 1, 'Platinum', '#F8F9FB', '#14182B', '#4E5468', '#2340B8', '#FFFFFF', '#D3D8E0'),
  E(8, 1, 'Bubblegum', '#FFF8FB', '#2B101E', '#704459', '#C2256F', '#FFFFFF', '#E6B3D1'),
  E(9, 1, 'Tangerine', '#FFFAF6', '#24140A', '#6A4A37', '#F0702E', '#1F1006', '#F0702E'),
  E(10, 1, 'Lime', '#FBFDF5', '#16200D', '#4C5B39', '#98CF50', '#14200A', '#98CF50'),
  E(11, 1, 'Ocean', '#08182C', '#F2F7FD', '#A8C0DC', '#5CD0E6', '#08182C', '#1D4F8C'),
  E(12, 1, 'Gold', '#0D0B07', '#FAF4E4', '#B9AE94', '#DDB950', '#17130B', '#17130B'),
  E(13, 1, 'Mirror', '#F5F7FA', '#131A24', '#4A5564', '#36475E', '#FFFFFF', '#AEB4BC', true)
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

/* ---------- the game ---------- */
function start(canvas, stage, sheet, onChange) {
  const ctx = canvas.getContext('2d'), low = document.createElement('canvas'), g = low.getContext('2d'), quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const art = [base(0), base(1)], cover = lid();
  let raf = 0, seen = true, dead = false, before = 0, idle = 0, cell = 4, ratio = 1, cx = 0, cy = 0, room = 0, tall = 0;
  let boxes = [fill(0), fill(1)], picked = 0, got = null, phase = 'closed', t = 0, times = null, bits = [], back = 1;
  const tell = (p) => { phase = p; onChange({ phase, edition: p === 'closed' ? null : got }); };

  const fit = () => {
    if (dead || !canvas.clientWidth) return;
    ratio = min(3, devicePixelRatio || 1); cell = round((stage.clientWidth > 640 ? 5 : 2.5) * ratio) / ratio;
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
  const gapWidth = () => min(room / cell / 4, 44);

  function draw() {
    if (!low.width) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.clearRect(0, 0, low.width, low.height);
    const far = hypot(max(cx, low.width - cx), max(cy, low.height - cy)) + 2;
    let camera = null;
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
        const color = got.head === '#121216' || got.head === '#17130B' ? got.accent : got.head;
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
        camera = since;
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(low, 0, 0, low.width * cell * ratio, low.height * cell * ratio);
    if (camera === null) return;
    /* the camera shoots up on its side, tips over, spins and comes to rest */
    const s = camera, u = tall / 7.4, up = outCubic(s / 0.42), down = smooth(0.34, 1.05, s), high = 2.2 * up * (1 - down) - 0.25 * (1 - up) + (quiet.matches ? 0 : sin(idle * 1.5) * 0.06 * smooth(1, 2.2, s));
    const wide = min(room * 0.94, 560, tall * 1.45), size = mix(0.5, 1, outBack((s - 0.08) / 0.72)), spin = cos((1 - outCubic(s / 1.35)) * 3 * PI);
    if (sheet && sheet.complete && sheet.naturalWidth) {
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.scale(ratio, ratio); ctx.translate(cx * cell, cy * cell - high * u);
      ctx.rotate((1 - outBack((s - 0.12) / 0.6)) * PI / 2); ctx.scale(size * max(0.06, abs(spin)), size);
      ctx.drawImage(sheet, (got.sheet % 5) * 560 + 1, floor(got.sheet / 5) * 350 + 1, 558, 348, -wide / 2, -wide * 0.3125, wide, wide * 0.625);
      ctx.restore();
    }
    if (quiet.matches || s > 2.6) return;
    /* one short flash, then confetti in the camera's colours */
    const flash = s < 0.05 ? s / 0.05 : clamp(1 - (s - 0.05) / 0.3);
    if (flash > 0) { ctx.globalAlpha = 0.5 * flash; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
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
  quiet.addEventListener('change', wake); if (sheet) sheet.addEventListener('load', draw);
  fit(); wake();
  return {
    open(i) {
      if (phase !== 'closed') return;
      picked = i; got = boxes[i]; t = 0;
      const shake = got.secret ? 2 : 1.2, burst = shake + 0.14; times = { shake, burst, named: 0.35 + burst + 0.75 };
      const colors = got.secret ? EDITIONS.map((e) => e.accent) : [got.accent, got.accent, got.head, '#FFB700', '#E30613', got.soft];
      bits = Array.from({ length: got.secret ? 150 : 75 }, () => ({ angle: -PI / 2 + (Math.random() - 0.5) * PI * 1.5, speed: 0.45 + Math.random() * 1.5, size: Math.random() < 0.6 ? 2 : 3, flutter: 5 + Math.random() * 9, color: colors[floor(Math.random() * colors.length)] }));
      tell('opening'); wake();
    },
    again() { if (phase !== 'named') return; boxes = [fill(0, got), fill(1, got)]; back = quiet.matches ? 1 : 0; tell('closed'); wake(); draw(); },
    /* for checks: which cameras are waiting, and a way to jump to a moment */
    peek: () => boxes, seek(i, edition, at) { picked = i; got = EDITIONS[edition]; const shake = got.secret ? 2 : 1.2, burst = shake + 0.14; times = { shake, burst, named: 0.35 + burst + 0.75 }; t = at; phase = 'opening'; draw(); },
    stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); quiet.removeEventListener('change', wake); if (sheet) sheet.removeEventListener('load', draw); }
  };
}
window.PunkBlindBox = { start, fill, EDITIONS };
})();
