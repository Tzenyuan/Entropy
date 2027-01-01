// Draws the two banners: a wide one for the top of the README, and a 3:2 one
// for project pages. They arrange pictures the game already has, then light
// them with the same sums as render/lit.fp, bright.fp and finish.fp.
// Run from the project folder, after make.mjs: node tools/art/banner.mjs
import { clamp, hex, random } from "./canvas.mjs";
import { sky } from "./city.mjs";
import { Card, read } from "./card.mjs";

const AMBIENT = [0.27, 0.24, 0.46];                       // the same as the main menu
const CYAN = hex("5ef0ff");
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const art = (name) => read(`assets/art/${name}.png`);

class Scene {
  constructor(w, h, lights) { this.w = w; this.h = h; this.lights = lights; this.out = new Float32Array(w * h * 3); }
  // How much light falls on one pixel. n is its light map: which way it faces, and its own glow.
  lit(x, y, n) {
    const tx = n[0] / 127.5 - 1, ty = n[1] / 127.5 - 1, tz = Math.sqrt(Math.max(0, 1 - tx * tx - ty * ty)), sum = [...AMBIENT];
    for (const l of this.lights) {
      const dx = l.x - x, dy = y - l.y, far = (dx * dx + dy * dy) / (l.radius * l.radius);
      if (far >= 1) continue;
      const hit = Math.max(0, (tx * dx + ty * dy + tz * l.high) / Math.hypot(dx, dy, l.high));
      l.c.forEach((v, k) => { sum[k] += v * (1 - far) ** 2 * (0.3 + 0.9 * hit); });
    }
    return sum.map((v) => v + n[2] / 255 * 1.5);
  }
  // Puts a picture down with its top left corner at x, y. o.turn is in degrees,
  // o.flip mirrors it, o.light uses its light map, o.keep picks which pixels stay.
  put(name, x, y, o = {}) {
    const { w: W, h: H, out } = this, s = typeof name === "string" ? art(name) : name, map = o.light && read(`assets/normal/${name}.png`);
    const a = (o.turn || 0) * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), pad = a ? Math.ceil(Math.hypot(s.w, s.h) / 2 - Math.min(s.w, s.h) / 2) + 1 : 0;
    for (let j = -pad; j < s.h + pad; j++) for (let i = -pad; i < s.w + pad; i++) {
      const X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      const u = i + 0.5 - s.w / 2, v = j + 0.5 - s.h / 2, m = Math.floor(u * cos + v * sin + s.w / 2), p = o.flip ? s.w - 1 - m : m, q = Math.floor(v * cos - u * sin + s.h / 2);
      if (p < 0 || q < 0 || p >= s.w || q >= s.h || (o.keep && !o.keep(p, q))) continue;
      const k = (q * s.w + p) * 4, alpha = s.px[k + 3] / 255; if (!alpha) continue;
      const light = map ? this.lit(X, Y, map.px.subarray(k, k + 3)) : [1, 1, 1], t = (Y * W + X) * 3;
      for (let c = 0; c < 3; c++) out[t + c] += (s.px[k + c] / 255 * light[c] - out[t + c]) * alpha;
    }
  }
  doubled() {                                              // the same scene, with every pixel twice as big
    const to = new Scene(this.w * 2, this.h * 2, this.lights);
    for (let y = 0; y < to.h; y++) for (let x = 0; x < to.w; x++) for (let k = 0; k < 3; k++) to.out[(y * to.w + x) * 3 + k] = this.out[((y >> 1) * this.w + (x >> 1)) * 3 + k];
    return to;
  }
  shards(count, seed, place) { const q = random(seed); for (let k = 0; k < count; k++) { const far = q() ** 1.6, [x, y] = place(far, q); this.put("shard" + (far > 0.5 ? 1 : 1 + Math.floor(q(3))), Math.round(x), Math.round(y), { turn: q(360) }); } }
  // Glow: keep the brightest parts, blur them, and add them back. Then soften,
  // add contrast and darken the corners. "zoom" makes each art pixel bigger.
  finish(zoom = 1) {
    const { w: W, h: H, out } = this, bright = new Float32Array(out.length);
    for (let i = 0; i < out.length; i += 3) { const k = step(0.62, 1, Math.max(out[i], out[i + 1], out[i + 2])); for (let c = 0; c < 3; c++) bright[i + c] = out[i + c] * k; }
    const soft = (r) => blur(blur(bright, W, H, r), W, H, r), near = soft(Math.round(5 / zoom)), far = soft(Math.round(24 / zoom)), card = new Card(W * zoom, H * zoom);
    for (let y = 0; y < card.h; y++) for (let x = 0; x < card.w; x++) {
      const i = (Math.floor(y / zoom) * W + Math.floor(x / zoom)) * 3, dark = 1 - step(0.36, 0.95, Math.hypot(x / card.w - 0.5, (y / card.h - 0.5) * 0.85)) * 0.75;
      for (let k = 0; k < 3; k++) {
        let v = out[i + k] + near[i + k] * 0.22 + far[i + k] * 0.45;
        v /= 1 + Math.max(0, v - 0.8) * 0.5; v = Math.min(v, 1); v += (v * v * (3 - 2 * v) - v) * 0.35;
        card.px[(y * card.w + x) * 3 + k] = (v * dark + [0.012, 0.008, 0.03][k]) * 255;
      }
    }
    return card;
  }
}
function blur(src, W, H, r) {
  for (const [n, m, across, down] of [[H, W, 1, W], [W, H, W, 1]]) {
    const to = new Float32Array(src.length);
    for (let j = 0; j < n; j++) for (let c = 0; c < 3; c++) {
      let sum = 0; const at = (i) => src[(j * down + clamp(i, 0, m - 1) * across) * 3 + c];
      for (let i = -r; i <= r; i++) sum += at(i);
      for (let i = 0; i < m; i++) { to[(j * down + i * across) * 3 + c] = sum / (2 * r + 1); sum += at(i + r + 1) - at(i - r); }
    }
    src = to;
  }
  return src;
}

// ---------------------------------------------------- the wide one, 1500 x 600
function wideBanner() {
  const s = new Scene(1500, 600, [{ x: 1030, y: 270, high: 180, radius: 760, c: [0.62, 0.92, 1.12] }, { x: 380, y: 420, high: 160, radius: 560, c: [0.85, 0.42, 1.1] }]);
  s.put("sky", -1420, -40, { flip: true }); s.put("sky", 80, -40);       // the sky moves right, and its mirror image fills the gap
  s.put("skyline", -330, 262); s.put("tower4", 830, 176, { turn: -3 });
  s.put("rock1", 925, 150); s.put("rock2", 1385, 90, { turn: 20 });
  s.put("tower2", 1168, 318, { turn: 4 }); s.put("tower1", 1336, 200, { turn: -4 });
  s.put("rock3", 1000, 400, { turn: 30 }); s.put("rock1", 1180, 190, { turn: 50 });
  for (const [x, y, n] of [[1265, 120, 1], [1300, 134, 3], [1232, 142, 5], [1330, 108, 2]]) s.put("bird0" + n, x, y);
  s.put("ledge", -40, -40, { light: true, keep: (x) => x < 970 }); s.put("stare01", 480, 302, { light: true });
  s.put("crate", 790, 462, { light: true, turn: 14 }); s.put("book", 776, 404, { light: true, turn: -24 }); s.put("paper", 772, 330, { light: true, turn: 18 });
  s.put("title", 66, 62);                                                // pieces break off its end and drift towards the beam
  s.shards(24, 21, (far, q) => [752 + far * 260, 108 + q(-62, 62) * (0.7 + far * 0.6)]);
  const card = s.finish(); card.text("THE FALLING CITY", 82, 236, 4, CYAN); card.save("docs/banner.png");
}

// ------------------------------- the 3:2 one: 750 x 500, then doubled in size
function poster() {
  const s = new Scene(750, 500, [{ x: 500, y: 250, high: 150, radius: 560, c: [0.72, 1, 1.2] }, { x: 250, y: 420, high: 100, radius: 380, c: [0.85, 0.42, 1.1] }]);
  const c = sky(1010, 430, 212); s.put({ w: c.w, h: c.h, px: Uint8Array.from({ length: c.w * c.h * 4 }, (_, i) => (i % 4 === 3 ? 255 : c.rgb[(i >> 2) * 3 + i % 4])) }, -494, -160);
  s.put("skyline", -520, 190); s.put("rock2", 372, 232, { turn: 10 }); s.put("rock1", 690, 178); s.put("tower4", 640, 226, { turn: 4 });
  for (const [x, y, n] of [[590, 196, 1], [612, 206, 3], [574, 210, 5]]) s.put("bird0" + n, x, y);
  s.put("ledge", -250, -148, { light: true, keep: (x, y) => x < 970 && y > 597 }); s.put("stare01", 316, 194, { light: true });
  s.put("crate", 588, 384, { light: true, turn: 14 }); s.put("book", 590, 300, { light: true, turn: -24 }); s.put("paper", 434, 300, { light: true, turn: 18 });
  for (let y = 0; y < 170; y++) for (let x = 0; x < 750; x++) {             // dim the beam behind the title, or it reads as another letter
    const i = (y * 750 + x) * 3, t = 0.86 * (1 - step(112, 170, y)); [0.045, 0.04, 0.13].forEach((v, k) => { s.out[i + k] += (v - s.out[i + k]) * t; });
  }
  s.shards(13, 8, (far, q) => [556 + far * 130, 60 + far * 70 + q(-28, 28)]);
  const big = s.doubled(); big.put(larger(art("title")), 46, 48);
  const card = big.finish();
  card.shade([10, 9, 34], (x, y) => 0.6 * (1 - step(0.3, 0.5, x)) * step(0.24, 0.32, y) * (1 - step(0.62, 0.78, y)));
  card.text("THE FALLING CITY", 68, 292, 4, CYAN);
  card.text("The laws of\nphysics broke.\nLearn them.\nSave the city.", 68, 372, 6, [255, 255, 255], { leading: 11 });
  let x = 68; for (const [words, col] of [["3 chapters", CYAN], ["17 physics puzzles", hex("ffd27a")], ["2 endings", hex("f07bcb")]]) x = card.pill(words, x, 925, col, { size: 3, round: 12 });
  card.save("docs/banner-3x2.png");
}
// One and a half times the size. Each new pixel is the average of what it covers.
function larger(s) {
  const w = s.w * 3 >> 1, h = s.h * 3 >> 1, px = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sum = [0, 0, 0, 0]; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const k = (Math.floor((y * 2 + j) / 3) * s.w + Math.floor((x * 2 + i) / 3)) * 4, a = s.px[k + 3]; for (let c = 0; c < 3; c++) sum[c] += s.px[k + c] * a; sum[3] += a; }
    for (let c = 0; c < 3; c++) px[(y * w + x) * 4 + c] = sum[3] ? sum[c] / sum[3] : 0; px[(y * w + x) * 4 + 3] = sum[3] / 4;
  }
  return { w, h, px };
}
wideBanner(); poster();
