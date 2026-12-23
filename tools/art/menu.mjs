// The main menu's picture: the hero at the edge of a broken floor, looking out
// at the falling city, under a title that is coming apart.
import { Canvas, hex, mix, noise, smooth, tone, clamp, ramp, random } from "./canvas.mjs";
import { R, INK, tiles, stains, gloom, floor, lampBar } from "./parts.mjs";
import { LETTERS } from "./letters.mjs";

const HAIR = ramp("3f4677", "6a76ad", "9ba8d8", "cdd8f7", "f4f8ff"), COAT = ramp("10142f", "1a2148", "273163", "384682", "5265ab", "7f95dc");
const DARK = ramp("0a0c1e", "12152e", "1c2142", "2b315c", "414a80"), SCARF = ramp("5c1c5e", "8f2f86", "c74bb0", "f07bcb", "ffb0e0");
const GLOVE = ramp("0c3a55", "13698a", "25b4cf", "5ef0ff", "d8ffff"), METAL = ramp("30365e", "56609a", "8f9cd2", "d3dcfb"), LINING = ramp("2a1238", "4a1d58", "6d2f7c");
export const FLOOR = 600;                                                   // height of the floor, from the top

// The hero from behind, twice his usual size. p goes round once per loop.
export function heroBack(p) {
  const c = new Canvas(330, 270), X = 200, FOOT = 258, neck = 86, wave = (k, d = 0) => Math.sin(p - k + d);
  const breathe = Math.round(Math.sin(p) * 0.8);
  // scarf tails stream out to the left
  for (const [y0, len, base, d] of [[4, 118, 1, 0.9], [-2, 138, 2, 0]]) for (let k = 0; k < len; k++) {
    const t = k / len, x = X - 14 - k, y = neck + y0 + breathe + t * 20 + wave(k * 0.055, d) * 13 * t, r = 8 - t * 3.4;
    c.tube(x, y, x, y + 0.1, r, r, SCARF, base + (Math.cos(p - k * 0.055 + d) > 0.45 ? 1 : 0), { z: 2 });
    if (k > len - 9 && k % 3 === 0) c.line(x - 4, y - 3, x - 9, y - 3 + wave(k) * 2, SCARF[3], 2);
  }
  for (const s of [-1, 1]) {                                                // legs and boots
    c.tube(X + s * 13, 188, X + s * 16, 226, 11, 9, DARK, 2.6, { z: 3 }); c.tube(X + s * 16, 214, X + s * 17, 250, 11, 10, DARK, 1.8, { z: 5 });
    c.rect(X + s * 17 - 13, 248, 26, 9, (i, j) => tone(DARK, 2.4 - j * 0.3), { z: 6, bevel: 3, round: 4 }); c.rect(X + s * 17 - 13, 255, 26, 3, METAL[0], { z: 7 });
    c.rect(X + s * 16 - 11, 220, 22, 3, GLOVE[2], { z: 9, glow: 0.35 });
  }
  // the long coat, open at the back below the belt
  const coat = (y0, y1, left, right, base, r, z) => {
    for (let y = y0; y < y1; y++) {
      const t = (y - 92) / 122, low = clamp((y - 146) / 68), push = low ** 1.5 * (16 + wave(low * 3) * 7);
      const half = y < 100 ? 25 + (y - 90) * 0.9 : 34 - clamp((y - 100) / 44) * 8 + low * 15, a = X + left(half, low) - push * (left(1, 0) < 0 ? 1.25 : 1), b = X + right(half, low) - push;
      for (let x = Math.round(a); x < b; x++) {
        const u = (x - a) / Math.max(1, b - a), crease = Math.sin(u * 8 + low * 2.4 + wave(low * 2) * 0.7 * low + (r === COAT ? 0 : 2));
        const v = base + (crease > 0.7 ? 1 : crease < -0.72 ? -1 : 0) + (u > 0.93 ? 2 : u > 0.84 ? 1 : u < 0.06 ? -1 : 0) - low * 0.5 + (y < 98 ? 1 : 0);
        c.dot(x, y + (y < 146 ? breathe : 0), tone(r, v), z + Math.sin(clamp(u) * Math.PI) * 9 + crease * 1.6);
      }
    }
  };
  coat(150, 204, (h) => -h * 0.6, (h) => h * 0.7, 1, LINING, 6);
  coat(92, 152, (h) => -h, (h) => h, 3, COAT, 10);
  coat(146, 214, (h) => -h, (h, low) => -1 - low * 7, 3, COAT, 10); coat(146, 211, (h, low) => 1 + low * 7, (h) => h, 3, COAT, 10);
  for (let y = 98; y < 144; y++) c.dot(X, y + breathe, COAT[1], 14);
  c.rect(X - 26, 139 + breathe, 52, 7, (i, j) => tone(DARK, j < 2 ? 4 : 2), { z: 20 }); for (const s of [-13, 9]) c.rect(X + s, 138 + breathe, 5, 9, (i, j) => METAL[j < 3 ? 3 : 1], { z: 23 });
  for (const s of [-1, 1]) c.line(X + s * 21, 101 + breathe, X + s * 8, 116 + breathe, COAT[1], 1.5, { z: 17 });
  // arms, the right one wearing the glove
  const y = breathe, arm = (s) => c.tube(X + s * 30, 102 + y, X + s * 37, 134 + y, 11, 9.4, COAT, s > 0 ? 3.6 : 2.6, { z: 12, fold: (t) => (t > 0.75 && t < 0.88 ? -1 : 0) });
  arm(-1); c.tube(X - 37, 134 + y, X - 38, 160 + y, 9, 8, COAT, 2.4, { z: 12 }); c.ball(X - 38, 168 + y, 6.4, ramp("6b3a4a", "9a5a5c", "c98472"), 1, { z: 12 });
  arm(1); c.tube(X + 37, 134 + y, X + 39, 162 + y, 9.4, 8.4, DARK, 3, { z: 13 }); for (const t of [141, 153]) c.tube(X + 38, t + y, X + 38.4, t + 1 + y, 9.8, 9.6, METAL, 1.6, { z: 14 });
  c.line(X + 41, 139 + y, X + 42, 160 + y, GLOVE[3], 3, { z: 25, glow: 0.8 }); c.ball(X + 39, 169 + y, 8.6, GLOVE, 1.8, { z: 15 }); c.ball(X + 40, 168 + y, 4.4, GLOVE, 3.6, { z: 20, glow: 0.75 + Math.sin(p) * 0.2 }); c.tube(X + 37, 174 + y, X + 36, 183 + y, 4, 2.6, GLOVE, 1.6, { z: 15 });
  // scarf round the neck, collar, and hair blown to the left
  c.tube(X - 15, 84 + y, X + 15, 85 + y, 10, 9.4, SCARF, 2.2, { z: 20, fold: (t) => (Math.abs(t - 0.36) < 0.05 || Math.abs(t - 0.7) < 0.04 ? -1 : 0) });
  c.poly([[X - 26, 98 + y], [X - 20, 86 + y], [X - 6, 95 + y], [X + 8, 95 + y], [X + 21, 86 + y], [X + 27, 98 + y]], (i, j) => tone(COAT, j < 92 + y ? 5 : 4), { z: 24 });
  c.ball(X + 20, 60 + y, 5, ramp("9a5a5c", "c98472", "efb08d"), 1, { z: 14 }); c.rect(X + 20, 55 + y, 6, 7, METAL[2], { z: 18 }); c.rect(X + 22, 57 + y, 3, 3, GLOVE[4], { z: 19, glow: 1 });
  c.tube(X - 1, 50 + y, X, 62 + y, 23, 19, HAIR, 1.8, { z: 16, contrast: 1.5 });
  const lock = (x, yy, a, len, w, b) => {
    const g = a + Math.sin(p * 1 + x * 0.3) * 0.07, l = len + Math.sin(p + yy) * 2, ex = X + x - Math.cos(g) * l, ey = yy + y - Math.sin(g) * l, nx = Math.sin(g) * w, ny = Math.cos(g) * w;
    c.poly([[X + x + nx, yy + y - ny], [X + x - Math.cos(g) * l * 0.5 + nx * 0.9, yy + y - Math.sin(g) * l * 0.5 - ny * 0.9 - 1], [ex, ey], [X + x - nx, yy + y + ny]], (i, j, u) => tone(HAIR, b + (u > 0.8 ? 1 : u < 0.3 ? -0.6 : 0)), { z: 22 + b });
  };
  for (const v of [[-4, 76, -0.62, 22, 6, 0], [8, 78, -0.95, 17, 6, 0], [16, 72, -1.2, 15, 5, 1], [-8, 68, -0.3, 28, 7, 1], [6, 70, -0.6, 25, 7, 1], [-8, 57, -0.06, 33, 8, 1], [8, 60, -0.25, 31, 8, 2], [-6, 46, 0.2, 36, 9, 2], [10, 48, 0.08, 34, 9, 2], [0, 37, 0.5, 35, 9, 3], [14, 38, 0.42, 33, 8, 3], [12, 32, 0.78, 28, 8, 3], [19, 36, 1.05, 23, 6, 4]]) lock(...v);
  c.outline(INK); return c;
}

export function ledge() {
  const c = new Canvas(1280, 720), F = FLOOR;
  tiles(c, 0, 0, 640, F, { seed: 33, tw: 40, th: 40, broken: 0.66 }); stains(c, 0, 200, 640, F - 200, 26, 5);
  c.rect(0, F - 66, 640, 66, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0) + (smooth(i, j, 40, 2) - 0.5) * 1.4), { z: 5 });
  floor(c, 0, F, 960, 120, 11);
  tiles(c, 980, 0, 300, 220, { seed: 41, tw: 40, th: 40, broken: 0.6 });
  c.rect(980, 96, 300, 18, (i, j) => tone(R.metal, 3 - j * 0.1), { z: 12 }); lampBar(c, 1130, 34, 110);
  gloom(c, 0, 0, 640, F, () => 0.62); gloom(c, 980, 0, 300, 220, () => 0.55); gloom(c, 0, F + 14, 960, 106, (u, v) => 0.8 - v * 0.5);
  for (let y = 0; y < 720; y++) for (let x = 0; x < 1280; x++) {
    const k = y * 1280 + x; if (!c.a[k]) continue;
    let gone, raw;
    if (x < 970 && y < F - 6) { const top = 392 + (x / 560) ** 1.7 * 200 + (smooth(x, 3, 46, 21) - 0.5) * 74 + (smooth(x, 8, 11, 22) - 0.5) * 20; gone = y < top; raw = y < top + 11; }
    else if (x < 970) { const end = 918 - Math.max(0, y - F) * 0.7 + smooth(3, y, 12, 23) * 26 - 13; gone = x > end; raw = x > end - 9; }
    else { const low = -40 + clamp((x - 975) / 60) * 74 + clamp((x - 990) / 290) ** 1.4 * 150 + (smooth(x, 4, 40, 24) - 0.5) * 60 + (smooth(x, 5, 10, 25) - 0.5) * 18; gone = y > low; raw = y > low - 10; }
    if (gone) { c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; } else if (raw) c.dot(x, y, y > F - 6 && x < 970 ? R.metal[1 + (noise(x >> 1, y >> 1) > 0.6 ? 1 : 0)] : R.brick[2 + (noise(x >> 2, y >> 2) > 0.5 ? 1 : 0)], 8);
  }
  const q = random(8);                                                      // bent rods and loose cables
  for (let k = 0; k < 6; k++) { const y = F + 16 + k * 15, x = 905 - k * 10; c.line(x - 12, y, x + 14 + q(26), y + q(-3, 14), R.rust[3], 4, { z: 9 }); }
  for (let k = 0; k < 7; k++) { const x = 60 + k * 74 + q(26), t = 410 + (x / 560) ** 1.7 * 200; c.line(x, t, x + q(-10, 10), t - 26 - q(26), R.rust[3], 4, { z: 9 }); }
  for (const [x, l, s] of [[1040, 120, 14], [1112, 190, -10], [1196, 160, 12], [1236, 250, -16]]) c.cable(x, 40, x + s, 60 + l, 3, R.dark, 6, { base: 2 });
  for (const [x, w, h] of [[690, 34, 18], [716, 22, 12], [640, 26, 14], [596, 44, 22], [868, 18, 9]]) c.block(x, F - h, w, h, R.wall, 3, { z: 12, edge: 3, round: 2 });   // rubble
  return c;
}

// The title. Letters are 5 x 7 dots, rounded off, then worn away. The damage
// grows from left to right: order on one side, disorder on the other.
const WORD = "ENTROPY", BIG = 16;
function grow(g) {                                                          // Scale2x: doubles a shape and keeps its corners neat
  const h = g.length, w = g[0].length, at = (x, y) => (g[y] && g[y][x]) || 0, out = Array.from({ length: h * 2 }, () => Array(w * 2).fill(0));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = at(x, y), a = at(x, y - 1), b = at(x + 1, y), d = at(x - 1, y), e = at(x, y + 1);
    out[y * 2][x * 2] = d === a && d !== e && a !== b ? a : p; out[y * 2][x * 2 + 1] = a === b && a !== d && b !== e ? b : p;
    out[y * 2 + 1][x * 2] = e === d && e !== b && d !== a ? d : p; out[y * 2 + 1][x * 2 + 1] = b === e && b !== a && e !== d ? b : p;
  }
  return out;
}
const FACE = ramp("4a3aa0", "6b58c8", "8f86ea", "b4bcff", "d8ecff", "f6ffff");
const face = (x, y, h) => tone(FACE, 5 - y / h * 4.2 + (smooth(x, y, 26, 9) - 0.5) * 1.2);
export function title() {
  const gap = 17, c = new Canvas(740, 150), H = 7 * BIG, top = 18; let x0 = 14;
  [...WORD].forEach((ch, n) => {
    const cols = LETTERS[ch]; let g = Array.from({ length: 7 }, (_, j) => cols.map((b) => b >> j & 1)); while (g.length < H) g = grow(g);
    const worn = Math.max(0, n - 1.2) / 5.2;
    for (let y = 0; y < H; y++) for (let x = 0; x < g[0].length; x++) {
      if (!g[y][x]) continue;
      const chunk = noise((x + n * 90) >> 3, y >> 3, 61), u = x / g[0].length;                  // whole 8-pixel pieces go missing
      if (chunk < Math.min(0.62, worn) * (0.1 + u * 0.44) * (0.7 + (1 - y / H) * 0.6)) continue;
      const crack = Math.abs(smooth(x + n * 90, y, 15, 63) - 0.5) < 0.018 + worn * 0.022;
      c.dot(x0 + x, top + y, crack ? FACE[0] : face(x + n * 90, y, H), 6);
    }
    x0 += g[0].length + gap;
  });
  const on = (x, y) => x >= 0 && y >= 0 && x < c.w && y < c.h && c.a[y * c.w + x] > 0.5, edges = [];
  for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) if (on(x, y)) { if (!on(x, y - 2) || !on(x - 2, y)) edges.push([x, y, [255, 255, 255]]); else if (!on(x, y + 2) || !on(x + 2, y)) edges.push([x, y, FACE[0]]); }
  edges.forEach(([x, y, col]) => c.dot(x, y, col)); c.outline(INK); c.outline(hex("2a1f66"));
  return c;
}
export function shard(s, seed) {                                            // a piece that came off the title
  const c = new Canvas(s * 2 + 6, s * 2 + 6), m = s + 3, pts = [0, 1, 2, 3, 4].map((k) => { const a = k / 5 * 6.283 + noise(k, seed) * 0.8, r = s * (0.55 + noise(k, seed, 3) * 0.45); return [m + Math.cos(a) * r, m + Math.sin(a) * r]; });
  c.poly(pts, (x, y, u) => tone(FACE, 5 - y / c.h * 3 - (u > 0.75 ? 1.4 : 0))); c.outline(INK); return c;
}
