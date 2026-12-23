// The five pictures before the game begins. Each has a far layer and a near
// one, which drift apart to give depth. Colour tells the story: a golden
// morning, the Engine, the lit world, a grey morning, and the dark.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { skyline, building, rock } from "./city.mjs";
import { radio } from "./people.mjs";
export const FAR_W = 1340, FAR_H = 754;
const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
const list = (...a) => a.map(hex), CYAN = hex("7df3ff"), WHITE = hex("f4ffff"), LAMP = hex("ffd98a");
const step = (cols, v) => { const k = clamp(Math.floor(v), 0, cols.length - 2); return mix(cols[k], cols[k + 1], Math.round(clamp(v - k) * 3) / 3); };

// --- shared pieces
function heavens(c, cols, o = {}) {
  const n = cols.length - 1;
  c.rect(0, 0, c.w, c.h, (x, y) => { const d = o.sun ? Math.max(0, 1 - Math.hypot(x - o.sun[0], y - o.sun[1]) / 430) ** 2 * 2.4 : 0; return step(cols, (y / c.h) ** 0.95 * n * 0.92 + d + (smooth(x * 0.5, y * 2.2, 90, 5) - 0.5) * 0.9 + dither(x, y) * 0.4); });
  if (o.stars) for (let i = 0; i < o.stars; i++) { const b = noise(i, 3); c.rect(noise(i, 1) * c.w, noise(i, 2) ** 1.4 * c.h * 0.75, b > 0.92 ? 2 : 1, b > 0.92 ? 2 : 1, mix(cols[2], [255, 248, 255], b)); }
  for (let k = 0; k < (o.clouds ?? 7); k++) {
    const cy = (o.cloudY ?? 400) + k * 54, col = step(cols, n * 0.55 + k * 0.32), lit = cols[n];
    for (let x = 0; x < c.w; x++) { const h = (smooth(x + k * 333, k * 9, 140, 8) * 0.7 + smooth(x, k, 34, 9) * 0.3 - 0.4) * 84; for (let y = 0; y < h; y++) if (dither(x, cy - y) * 0.7 + y / h < 0.95) c.dot(x, cy - y, mix(col, lit, y > h - 5 ? 0.7 : y > h * 0.6 ? 0.28 : 0.08)); }
  }
}
function halo(c, x, y, r, col, k = 0.6) { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1) { const v = Math.round(((1 - d) ** 2 * k + dither(x + i, y + j) * 0.05) * 14) / 14; if (v > 0 && c.at(Math.round(x + i), Math.round(y + j))) c.dot(x + i, y + j, col, undefined, 0, v); } } }
// The Genesis Engine: whole and turning, or snapped apart and nearly dark.
function ring(c, cx, cy, r, r0, o = {}) {
  const t0 = r / 13, k0 = Math.ceil(r * 14);
  for (let k = 0; k < k0; k++) {
    const a = k / k0 * 6.2832, gone = o.broken && ((a > 0.35 && a < 0.62) || (a > 2.5 && a < 2.7) || (a > 4.0 && a < 4.16)); if (gone) continue;
    const slip = o.broken ? (a > 0.62 && a < 2.5 ? r / 16 : a > 4.16 ? -r / 26 : 0) : 0, seg = a * 26 / 6.2832 % 1;
    for (let w = -t0; w <= t0; w += 0.8) {
      const e = Math.abs(w) / t0, x = cx + slip + Math.cos(a) * (r + w), y = cy + slip * 0.8 + Math.sin(a) * (r + w);
      const v = seg < 0.03 ? 0.4 : e > 0.84 ? 5 : e > 0.7 ? 1.4 : 2.8 - Math.sin(a) * (w / t0) * 1.5 + (noise(Math.floor(a * 90), Math.floor(w / 5)) > 0.8 ? -0.8 : 0);
      c.dot(x, y, tone(r0, v));
      if (e < 0.14 && seg > 0.16 && seg < 0.84 && (!o.broken || noise(Math.floor(a * 26 / 6.2832), 4) > 0.75)) c.dot(x, y, o.broken ? hex("3a8fae") : WHITE, undefined, 1); else if (!o.broken && e < 0.3 && seg > 0.13 && seg < 0.87) c.dot(x, y, CYAN, undefined, 0.8);
    }
  }
  for (let k = 0; k < k0; k++) { const a = k / k0 * 6.2832; if (o.broken && noise(Math.floor(a * 9), 7) < 0.4) continue; for (let w = 0; w < r / 42; w++) c.dot(cx + Math.cos(a) * (r * 0.7 + w), cy + Math.sin(a) * (r * 0.7 + w), r0[w < 2 ? 5 : 3]); }
  if (!o.broken) for (let k = 0; k < 12; k++) { const a = k / 12 * 6.2832 + 0.13; c.line(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72, cx + Math.cos(a) * r * 0.93, cy + Math.sin(a) * r * 0.93, r0[3], Math.max(2, r / 60)); }
}
function beam(c, cx, y0, y1, w0, k = 1) { for (let y = y0; y < y1; y++) { const w = w0 * (0.9 + noise(y >> 3, 3) * 0.2); for (let x = -w * 4; x <= w * 4; x++) { const d = Math.abs(x) / w; if (d < 1) c.dot(cx + x, y, d < 0.55 ? WHITE : CYAN, undefined, 1); else c.dot(cx + x, y, CYAN, undefined, 0, Math.max(0, (1 - (d - 1) / 3) ** 2 * 0.45 * k)); } } }
const dye = (s, col, k, dim = 1) => { s.shade(0, 0, s.w, s.h, (x, y, c) => mix(c, col, k).map((v) => v * dim)); return s; };
const unlit = (s) => { for (let k = 0; k < s.a.length; k++) if (s.glow[k] > 0.3) { s.glow[k] = 0; const v = 16 + noise(k, 1) * 8; s.rgb[k * 3] = v; s.rgb[k * 3 + 1] = v + 4; s.rgb[k * 3 + 2] = v + 34; } return s; };
function turned(s, a, k = 1) {                                                // a copy, turned by an angle
  const d = Math.ceil(Math.hypot(s.w, s.h) * k), c = new Canvas(d, d), ca = Math.cos(a) / k, sa = Math.sin(a) / k;
  for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) { const i = x - d / 2, j = y - d / 2, u = Math.floor(i * ca + j * sa + s.w / 2), v = Math.floor(-i * sa + j * ca + s.h / 2), q = s.at(u, v); if (q) c.dot(x, y, q, 0, s.glow[v * s.w + u]); } return c;
}
function falls(c, x, y, l, w, up) { for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) { const e = 1 - j / l; if (noise(i, (up ? j + 900 : 900 - j) >> 3, 4) * 0.7 + dither(x + i, j) * 0.4 < e) c.dot(x + i + Math.sin(j / 30) * 3, up ? y - j : y + j, mix(hex("8fd8f0"), WHITE, noise(i, j >> 4)), undefined, 0, 0.85); } }
function garden(c, x, y, w, seed, L) { for (let i = 0; i < w; i++) { const h = 5 + smooth(i, seed, 9, seed) * 17; for (let j = 0; j < h; j++) c.dot(x + i, y - j, tone(L, 1.2 + j / h * 2.6 + (noise(i >> 1, j >> 1) - 0.5) * 1.6)); } }

// --- people, seen from behind and dark against the light
const DARK = ramp("0d0b24", "1c1840", "2e2758", "54407c", "a0709a", "ffc79a");
function person(c, x, y, h, o = {}) {
  const u = h / 100, R = DARK, rim = o.rim || R[5], q = (px, py) => [x + px * u * (o.flip ? -1 : 1), y - py * u];
  const p = (pts, v) => c.poly(pts.map(([a, b]) => q(a, b)), v);
  p([[-11, 0], [-3, 0], [0, 42], [4, 0], [12, 0], [11, 52], [-11, 52]], R[1]);
  if (o.dress) p([[-19, 22], [19, 20], [11, 60], [-10, 60]], (a, b, v) => tone(R, 1.4 + v * 1.2));
  p([[-13, 46], [13, 46], [15, 78], [8, 84], [-8, 84], [-15, 78]], (a, b, v) => tone(R, 1.6 + v * 1.4));
  for (const [a, b, d, e] of o.arms || [[-14, 78, -19, 48], [14, 78, 19, 48]]) c.line(...q(a, b), ...q(d, e), R[2], 6 * u);
  c.disc(...q(0, 93), 8.5 * u, 9.5 * u, R[2]); p([[-10, 92], [-8, 105], [6, 106], [11, 94], [8, 86], [-9, 84]], R[1]); if (o.bun) c.disc(...q(-9, 104), 4.5 * u, 4.5 * u, R[1]); if (o.tail) p([[-8, 98], [-22, 84 + 6], [-18, 74], [-8, 88]], R[1]);
  const s = o.light ?? 1;                                                     // which side the light comes from
  c.line(...q(15 * s, 78), ...q(13 * s, 48), rim, 2.2 * u); c.line(...q(8.4 * s, 100), ...q(8.6 * s, 88), rim, 2 * u); c.line(...q(11 * s, 46), ...q(11 * s, 4), rim, 1.8 * u);
}
const FLOOR = 598;
function terrace(c, L, o = {}) {                                              // a balcony, a table, flowers: before and after
  c.rect(0, FLOOR, 1280, 122, (i, j) => tone(L, (j < 5 ? 5.4 : 2.4 - j / 60) + ((i + (Math.floor(j / 30) % 2) * 60) % 120 < 3 && j > 5 ? -1 : 0) + (noise(i >> 3, j >> 2) - 0.5) * 0.7));
  for (let x = 24; x < 1280; x += 42) { if (o.bent && x > 760 && x < 940) continue; c.tube(x, FLOOR - 92, x, FLOOR, 2.6, 3.4, L, 3); }
  const rail = (a, b) => { c.tube(a, FLOOR - 94, b, FLOOR - 94, 5, 5, L, 4.4); c.tube(a, FLOOR - 16, b, FLOOR - 16, 3, 3, L, 3); };
  if (o.bent) { rail(0, 748); rail(948, 1280); c.tube(748, FLOOR - 94, 812, FLOOR - 128, 5, 5, L, 4); c.tube(948, FLOOR - 94, 906, FLOOR - 74, 5, 5, L, 4); } else rail(0, 1280);
}
const pot = (c, x, y, L, G, k = 1, bloom = hex("ff9fb0")) => { c.poly([[x - 26 * k, y - 34 * k], [x + 26 * k, y - 34 * k], [x + 19 * k, y], [x - 19 * k, y]], (a, b, v) => tone(L, 2 + v * 2.4)); for (let i = 0; i < 16; i++) { const a = -1.57 + (noise(i, 5) - 0.5) * 2.4, l = (40 + noise(i, 6) * 46) * k, ex = x + Math.cos(a) * l, ey = y - 32 * k + Math.sin(a) * l; c.line(x, y - 32 * k, ex, ey, G[1 + i % 3], 2.6 * k); c.disc(ex, ey, 7 * k, 6 * k, G[2 + i % 3]); if (i % 3 === 0) c.disc(ex, ey - 3, 4 * k, 4 * k, bloom); } };
const table = (L) => make(170, 130, (c) => { c.disc(85, 26, 80, 12, (i, j) => tone(L, 4 - j / 8)); c.rect(5, 26, 160, 6, (i) => tone(L, 2.5 - Math.abs(i - 80) / 60)); c.tube(85, 34, 85, 116, 5, 5, L, 3); c.line(85, 114, 52, 128, L[3], 5); c.line(85, 114, 118, 128, L[3], 5); });
const cup = (L) => make(44, 34, (c) => { c.poly([[6, 8], [32, 8], [28, 30], [10, 30]], (a, b, v) => tone(L, 3 + v * 2.4)); c.disc(19, 8, 13, 3.4, hex("5a3426")); c.line(32, 13, 39, 16, L[4], 3); c.line(39, 16, 31, 24, L[4], 3); });
const kite = () => make(76, 96, (c) => { const p = [[38, 2], [72, 36], [38, 92], [4, 36]]; c.poly(p, (x, y) => (x < 38 ? (y < 36 ? hex("ff8a6a") : hex("d9486a")) : y < 36 ? hex("ffd98a") : hex("f0965a"))); c.line(38, 2, 38, 92, hex("5e2a4a"), 2); c.line(4, 36, 72, 36, hex("5e2a4a"), 2); });
const city = (seedOff, tint, k, dim, dark) => (w, h, s) => { const b = building(w, h, s + seedOff); if (dark) unlit(b); return dye(b, tint, k, dim); };

// 1. The floating city, whole and golden.
const GOLD = list("2a3f8f", "4a5cb0", "7a78c4", "b48cc4", "e8a4a8", "ffc490", "ffe4a8", "fff6d8"), RING = ramp("5a4a86", "7a62a0", "a07cb0", "c89cb4", "ecc4b0", "ffe8c4");
const STONE = ramp("2a1d3e", "44305a", "6a4a72", "9a6c80", "d09c88", "ffd8a4"), LEAF = ramp("1c3a3c", "2c5c4c", "4a8a5a", "8cbc68", "d8e08a");
export const far1 = () => make(FAR_W, FAR_H, (c) => {
  heavens(c, GOLD, { sun: [930, 360], clouds: 6, cloudY: 470 }); ring(c, 930, 330, 232, RING); beam(c, 930, 0, FAR_H, 7, 0.8); halo(c, 930, 330, 330, hex("fff0c0"), 0.5);
  const s = dye(skyline(), hex("d89aa8"), 0.52); c.paste(s, -300, 366); c.shade(0, 560, FAR_W, 194, (x, y, k) => mix(k, hex("ffd0a0"), clamp((y - 560) / 194) * 0.55));
  const B = city(0, hex("e0a0a0"), 0.34, 1.12); for (const [w, h, sd, x, y] of [[100, 150, 3, 180, 190], [70, 110, 8, 470, 120], [120, 170, 5, 1120, 170], [64, 90, 2, 700, 330]]) { c.paste(B(w, h, sd), x, y); garden(c, x + 12, y + 46, w, sd, LEAF); falls(c, x + 24, y + 50 + h, 210, 12); }
  for (const [x, y, k] of [[380, 300, 1], [410, 320, 0.8], [350, 326, 0.7], [820, 160, 0.8], [850, 172, 0.6]]) for (const m of [-1, 1]) c.line(x, y, x + m * 13 * k, y - 6 * k, hex("fff6e0"), 2);
});
export const near1 = () => make(1280, 720, (c) => {
  terrace(c, STONE); c.paste(table(STONE), 196, FLOOR - 126); c.paste(cup(ramp("8a5a70", "b48490", "d8b0a8", "f4d8c0", "fff0d8", "fffaf0")), 262, FLOOR - 130); pot(c, 80, FLOOR + 6, STONE, LEAF, 1.2); pot(c, 1196, FLOOR + 8, STONE, LEAF, 1.4);
  person(c, 560, FLOOR + 14, 158, { dress: true, bun: true, light: 1, arms: [[-14, 78, -20, 50], [14, 78, 30, 58]] }); person(c, 640, FLOOR + 16, 98, { light: 1, tail: true, arms: [[-14, 76, -24, 62], [14, 78, 34, 112]] });
  c.cable(673, FLOOR - 94, 880, 178, 34, STONE, 2, { base: 5 }); c.paste(turned(kite(), 0.5), 850, 90); for (let k = 0; k < 5; k++) { const x = 868 - k * 16, y = 196 + k * 20 + Math.sin(k) * 6; c.poly([[x, y], [x - 9, y - 5], [x - 9, y + 5]], hex("ffd98a")); c.poly([[x, y], [x + 9, y - 5], [x + 9, y + 5]], hex("ff8a6a")); }
});
// 2. The Engine, close enough to be frightening.
const DEEP = list("060a1e", "0a1534", "0f2650", "1a4478", "2f78a8", "6cc4e0", "d8fbff"), IRON = ramp("0a1230", "142250", "243a78", "3c5aa0", "6a90cc", "b4dcff");
export const far2 = () => make(FAR_W, FAR_H, (c) => {
  c.rect(0, 0, FAR_W, FAR_H, (x, y) => { const d = Math.hypot(x - 670, y - 330); return step(DEEP, 3.6 - d / 200 + (smooth(x, y, 80, 3) - 0.5) * 0.8 + dither(x, y) * 0.5); });
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const x = 670 + s * (360 + k * 62), w = 44; c.rect(x - w / 2, 0, w, FAR_H, (i, j) => tone(IRON, 1.4 - k * 0.22 + ((s < 0 ? i > w - 6 : i < 5) ? 2.4 : 0) + (j % 96 < 4 ? -1 : 0))); for (let j = 40 + k * 17; j < 640; j += 96) c.rect(x - 10, j, 20, 5, noise(k, j) > 0.4 ? CYAN : LAMP, { glow: 1 }); }
  ring(c, 670, 330, 268, IRON); beam(c, 670, 0, FAR_H, 17); halo(c, 670, 330, 400, CYAN, 0.42);
  for (let k = 0; k < 70; k++) { const a = noise(k, 1) * 6.28, d = 90 + noise(k, 2) * 260; c.rect(670 + Math.cos(a) * d, 330 + Math.sin(a) * d, 3, 3, noise(k, 4) > 0.5 ? WHITE : CYAN, { glow: 1 }); }
});
export const near2 = () => make(1280, 720, (c) => {
  c.poly([[0, 640], [1280, 640], [1280, 720], [0, 720]], (x, y) => tone(IRON, 1.2 - (y - 640) / 60 + (x % 80 < 3 ? -0.8 : 0) + Math.max(0, 1 - Math.abs(x - 640) / 420) * 1.6)); c.rect(0, 636, 1280, 6, (i) => tone(IRON, 2 + Math.max(0, 1 - Math.abs(i - 640) / 460) * 3.4));
  for (let x = 10; x < 1280; x += 60) c.tube(x, 566, x, 640, 2.4, 3, IRON, 2); c.tube(0, 564, 1280, 564, 4, 4, IRON, 3.6);
  for (const [x, h, f] of [[498, 92, 1], [548, 86, 0], [742, 90, 1], [806, 84, 0], [846, 94, 1], [330, 88, 0]]) person(c, x, 652, h, { rim: CYAN, light: x < 640 ? 1 : -1, flip: false, arms: f ? undefined : [[-14, 78, -22, 52], [14, 78, 20, 62]] });
  for (const s of [-1, 1]) { const x = 640 + s * 600; c.block(x - 74, 430, 148, 290, IRON, 1.4, { edge: 5 }); for (let k = 0; k < 7; k++) c.rect(x - 52, 456 + k * 30, 30 + noise(k, x) * 70, 6, noise(k, 2) > 0.6 ? LAMP : CYAN, { glow: 1 }); }
});
// 3. The whole world, joined by light.
const NIGHT = list("05061a", "0a0d2e", "141848", "242a6c", "3a4a98", "5c86c8");
const R3 = 1500, Y3 = 1790, on3 = (u, h = 0) => { const a = -1.5708 + u; return [670 + Math.cos(a) * (R3 + h), Y3 + Math.sin(a) * (R3 + h)]; };
export const TOWNS = [-0.4, -0.29, -0.2, -0.1, 0.02, 0.11, 0.21, 0.31, 0.41];
export const far3 = () => make(FAR_W, FAR_H, (c) => {
  heavens(c, NIGHT, { stars: 700, clouds: 0 });
  c.rect(0, 0, FAR_W, FAR_H, (x, y) => { const d = Math.hypot(x - 670, y - Y3) - R3; if (d > 0) return d < 70 && dither(x, y) * 0.4 + 0.75 < 1 - d / 70 + 0.3 ? mix(hex("16286a"), hex("6cd4f0"), (1 - d / 70) ** 2) : null; const land = smooth(x * 0.8 + 90, y * 2.1, 120, 4) * 0.65 + smooth(x, y * 2, 36, 5) * 0.35 > 0.5; return mix(step(land ? list("0b1440", "142660", "24407c", "3f6a9c") : list("060a28", "0a123c", "122056", "2a4c8c"), 1.4 + (d > -9 ? 2 : 0) - d / -420 + dither(x, y) * 0.5), hex("02041a"), clamp(-d / 560)); });
  for (let k = 0; k < 2600; k++) { const x = noise(k, 1) * FAR_W, d = noise(k, 2) ** 1.5 * 330, y = Y3 - Math.sqrt(R3 * R3 - (x - 670) ** 2) + d + 8; if (smooth(x * 0.8 + 90, y * 2.1, 120, 4) * 0.65 + smooth(x, y * 2, 36, 5) * 0.35 > 0.53 && smooth(x, y, 40, 9) > 0.44) c.rect(x, y, noise(k, 3) > 0.85 ? 3 : 2, 2, noise(k, 4) > 0.25 ? LAMP : CYAN, { glow: 1 }); }
  TOWNS.forEach((u, i) => { const [x, y] = on3(u, 6); halo(c, x, y, 46, LAMP, 0.7); for (let k = -4; k <= 4; k++) { const h = 8 + noise(k, i) * 26; c.rect(x + k * 5, y - h, 4, h + 4, hex("0c1238")); for (let j = 3; j < h; j += 5) c.rect(x + k * 5 + 1, y - h + j, 2, 2, LAMP, { glow: 1 }); } });
  for (let i = 0; i + 1 < TOWNS.length; i++) for (const skip of [1, 2]) { const a = TOWNS[i], b = TOWNS[i + skip]; if (b === undefined) continue; for (let k = 0; k <= 420; k++) { const t = k / 420, [x, y] = on3(a + (b - a) * t, 12 + Math.sin(t * Math.PI) * (skip === 1 ? 46 : 110)); c.dot(x, y, skip === 1 ? hex("ffe9b0") : CYAN, 0, 1); c.dot(x, y + 1, skip === 1 ? LAMP : hex("4aa6d8"), 0, 0.8); } }
  ring(c, 670, 176, 62, ramp("2a3478", "3c4a98", "5a6cb8", "8494d8", "b4c4f4", "f0f8ff")); beam(c, 670, 0, 292, 3, 1); halo(c, 670, 176, 150, CYAN, 0.45);
});
export const near3 = () => make(1280, 720, (c) => {                           // a street party, high above it all
  const L = ramp("0a0820", "17123a", "2a2052", "4a3270", "8a5480", "ffbe80"); c.rect(0, 640, 1280, 80, (i, j) => tone(L, (j < 4 ? 4 : 1.6 - j / 60) + (i % 90 < 3 ? -0.6 : 0)));
  for (const [x0, x1, y, s] of [[-20, 430, 420, 60], [430, 860, 400, 70], [860, 1300, 420, 60]]) { c.cable(x0, y, x1, y, s, L, 2, { base: 3 }); for (let k = 1; k < 8; k++) { const t = k / 8, x = x0 + (x1 - x0) * t, yy = y + Math.sin(t * Math.PI) * s + 5; c.disc(x, yy + 9, 9, 11, (i, j) => mix(k % 3 === 0 ? hex("ff8a6a") : hex("ffc060"), hex("fff4d0"), i < 0 && j < 2 ? 0.6 : 0.2), { glow: 1 }); c.rect(x - 4, yy - 3, 8, 3, L[2]); } }
  for (const x of [430, 860]) { c.tube(x, 396, x, 644, 4, 5, L, 2.6); }
  const P = [[90, 128, {}], [150, 134, { dress: true, bun: true }], [214, 84, { tail: true, arms: [[-14, 76, -22, 100], [14, 78, 26, 104]] }], [330, 130, { arms: [[-14, 78, -20, 50], [14, 78, 32, 88]] }], [388, 124, { dress: true, flip: true }], [560, 132, { arms: [[-14, 78, -30, 104], [14, 78, 30, 106]] }], [632, 126, { dress: true, bun: true, arms: [[-14, 78, -28, 80], [14, 78, 28, 84]] }], [704, 78, {}], [930, 134, { flip: true }], [986, 126, { dress: true }], [1090, 82, { tail: true, arms: [[-14, 76, -26, 106], [14, 78, 22, 60]] }], [1150, 130, { arms: [[-14, 78, -20, 50], [14, 78, 24, 56]] }], [1216, 126, { dress: true, bun: true, flip: true }]];
  for (const [x, h, o] of P) person(c, x, 650, h, { rim: hex("ffbe80"), ...o });
});
// 4. The same terrace, one grey morning.
const ASH = list("2c3350", "454a6c", "62658a", "84829e", "a89ea8", "c8b8b0", "e0d0c0"), DUST = ramp("1a1a30", "2c2c48", "46466a", "6c6a8a", "9c96a4", "d0c4bc"), DRY = ramp("22303c", "34484c", "50685c", "7a8a70", "aab08c");
export const far4 = () => make(FAR_W, FAR_H, (c) => {
  heavens(c, ASH, { clouds: 6, cloudY: 470 }); ring(c, 930, 330, 232, ramp("3c3c60", "505074", "6a688a", "8a86a0", "b0a8b4", "d8d0cc"), { broken: true }); for (let y = 90; y < FAR_H; y++) if (noise(y >> 4, 8) > 0.42) for (let x = -3; x <= 3; x++) c.dot(930 + x + (noise(y >> 4, 2) - 0.5) * 26, y, mix(hex("4a7a94"), CYAN, noise(y >> 2, 5) * 0.6));
  const s = dye(unlit(skyline()), hex("8a84a0"), 0.5); c.paste(s, -300, 376); c.shade(0, 560, FAR_W, 194, (x, y, k) => mix(k, hex("b0a4ac"), clamp((y - 560) / 194) * 0.5));
  const B = city(0, hex("9a90a4"), 0.36, 0.95, true); for (const [w, h, sd, x, y, a] of [[100, 150, 3, 110, 60, 0.42], [70, 110, 8, 430, 190, -0.9], [120, 170, 5, 1040, 60, -0.3], [64, 90, 2, 640, 40, 2.5], [84, 120, 6, 300, 300, 0.2]]) c.paste(turned(B(w, h, sd), a), x, y);
  for (const [x, w] of [[96, 26], [560, 18], [820, 34], [1180, 22]]) falls(c, x, 700, 520, w, true); for (let k = 0; k < 46; k++) { const r = dye(rock(3 + noise(k, 3) * 9, k + 2), hex("8a84a0"), 0.3); c.paste(r, noise(k, 1) * FAR_W, 90 + noise(k, 2) * 520); }
});
export const near4 = () => make(1280, 720, (c) => {
  terrace(c, DUST, { bent: true }); c.paste(turned(table(DUST), 0.5), 190, FLOOR - 300); const K = cup(ramp("4a4a68", "6c6a88", "9490a4", "bcb4bc", "dcd4d0", "f4ece4")); c.paste(turned(K, -1.1), 330, FLOOR - 372); for (let k = 0; k < 9; k++) c.disc(352 + k * 9 + noise(k, 2) * 12, FLOOR - 382 - k * 9 - noise(k, 3) * 16, 5 - k * 0.35, 5 - k * 0.35, hex("6a4030")); pot(c, 80, FLOOR + 6, DUST, DRY, 1.2); const P = make(200, 200, (d) => pot(d, 100, 160, DUST, DRY, 1.2)); c.paste(turned(P, 2.4), 1030, FLOOR - 330);
  person(c, 560, FLOOR + 14, 158, { dress: true, bun: true, rim: hex("d0c4bc"), light: 1, arms: [[-14, 78, -20, 50], [14, 78, 30, 56]] }); person(c, 634, FLOOR + 16, 98, { rim: hex("d0c4bc"), light: 1, tail: true, arms: [[-14, 76, -24, 56], [14, 78, 26, 60]] });
  c.paste(turned(kite(), 2.9), 790, 330); c.cable(836, 340, 700, 190, -60, DUST, 2, { base: 5 });
});
// 5. The seventh night. Nobody is on the terrace; the radio is still on.
const PIT = list("04050f", "080a1c", "0d102a", "141a3c", "1e2850"), COAL = ramp("05060f", "0b0d1e", "141830", "222846", "38406a", "5a6494");
export const far5 = () => make(FAR_W, FAR_H, (c) => {
  heavens(c, PIT, { stars: 900, clouds: 3, cloudY: 600 }); ring(c, 930, 330, 232, ramp("0a0c20", "10142c", "1a2040", "262e54", "3a4470", "56649a"), { broken: true });
  c.paste(dye(unlit(skyline()), hex("080a20"), 0.72), -300, 376); const B = city(0, hex("0a0c22"), 0.66, 0.9, true); for (const [w, h, sd, x, y, a] of [[100, 150, 3, 60, 110, 0.5], [70, 110, 8, 420, 240, -1.1], [120, 170, 5, 1070, 100, -0.34], [64, 90, 2, 660, 90, 2.8]]) c.paste(turned(B(w, h, sd), a), x, y);
  for (let k = 0; k < 40; k++) c.paste(dye(rock(3 + noise(k, 3) * 9, k + 2), hex("0a0c22"), 0.62), noise(k, 1) * FAR_W, 120 + noise(k, 2) * 520);
});
export const near5 = () => make(1280, 720, (c) => {
  terrace(c, COAL, { bent: true }); c.paste(dye(turned(table(COAL), 1.62), hex("0b0d1e"), 0.1), 150, FLOOR - 116); pot(c, 1196, FLOOR + 8, COAL, ramp("080c14", "0e141c", "162024", "1e2a2c", "2a3a36"), 1.3, hex("5a3a50"));
  const r = radio(), at = [566, FLOOR - 92]; for (let j = -150; j < 170; j++) for (let i = -260; i < 260; i++) { const x = at[0] + 62 + i, y = at[1] + 50 + j, d = Math.hypot(i / 1.6, j); const q = c.at(x, y); if (q && d < 160) c.dot(x, y, hex("ffa050"), undefined, 0, Math.round(((1 - d / 160) ** 2 * 0.6 + dither(x, y) * 0.06) * 12) / 12); }
  c.paste(r, at[0], at[1]);
});
export const all = () => ({ far1: far1(), near1: near1(), far2: far2(), near2: near2(), far3: far3(), near3: near3(), far4: far4(), near4: near4(), far5: far5(), near5: near5() });
