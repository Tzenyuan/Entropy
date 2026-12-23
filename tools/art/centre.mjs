// The energy centre: a hall of great coils, going cold. Frost has crept in from
// the corners, snow drifts down through the roof, and one long rail is rough.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, TEAL, IRON, GOLD, AMBER, FROST, F, Y, ROOM_H, tall, make, wall, ledge, person, peek, windowAt, street, gate, sign } from "./aether.mjs";
import { rail, trestle, heightMarks, railPath } from "./machines.mjs";
import { tower } from "./hill.mjs";
import { hole } from "./post.mjs";
export const ROOM_W = 3060;
const SMALL = { foot: 264, y: 80, scale: 16, height: 4, track: 17.4, gap: 1.9 }, BIG = { foot: 814, y: 80, scale: 16, height: 14, track: 30.8, gap: 3.3 };

// Frost grows from an edge: thick there, then feathering out into crystals.
export function frost(c, x, y, w, h, from, amount = 1, seed = 3) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (Math.round(y) + j) * c.w + Math.round(x) + i; if (!c.a[k] || c.glow[k] > 0.5) continue;
    const e = Math.min(...from.map((f) => (f === "top" ? j / h : f === "bottom" ? 1 - j / h : f === "left" ? i / w : 1 - i / w)));
    const far = Math.min(from.includes("left") ? 1e3 : i, from.includes("right") ? 1e3 : w - i, from.includes("top") ? 1e3 : j, from.includes("bottom") ? 1e3 : h - j);   // it fades out before the other edges
    const v = (1 - e) * amount - 0.7 * clamp(1 - far / Math.min(70, w / 3)) ** 1.5 + (smooth(x + i, y + j, 34, seed) - 0.5) * 0.9 + (smooth(x + i * 2, y + j, 9, seed + 1) - 0.5) * 0.5 + (Math.abs(Math.sin((i + j) * 0.21) * Math.sin((i - j) * 0.17)) < 0.08 ? 0.14 : 0);
    if (v > 0.72) c.dot(x + i, y + j, tone(FROST, 0.4 + (v - 0.72) * 7 + dither(x + i, y + j) * 0.8), c.z[k] + 2, 0.04, clamp((v - 0.66) * 3.2, 0.2, 0.92));
  }
}
export function icicles(c, x0, x1, y, seed, most = 46) { for (let x = x0; x < x1; x += 7 + noise(x, seed) * 9) { const l = 8 + noise(x, seed, 2) ** 2 * most, w = 2 + l / 14; for (let j = 0; j < l; j++) { const q = w * (1 - j / l); c.rect(x - q, y + j, q * 2 + 1, 1, (i) => tone(FROST, 3 - i / (q + 0.6)), { z: 18, glow: 0.05 }); } } }
function drift(c, x, w, h, seed) { for (let i = 0; i < w; i++) { const t = i / w, k = h * Math.sin(t * 3.1416) ** 0.7 * (0.75 + smooth(x + i, 0, 26, seed) * 0.5); for (let j = 0; j < k; j++) c.dot(x + i, F + 6 - j, tone(FROST, 2 + (j / k) * 2.2 - t * 0.8 + dither(i, j) * 0.7), 16 + j / 3); } }
function coil(c, x, top, w) {                                                  // a transformer as tall as a house
  const h = F - top; c.block(x - w / 2 - 14, F - 30, w + 28, 30, IRON, 2.4, { z: 12, edge: 4 }); c.tube(x, top - 30, x, F - 30, w * 0.24, w * 0.24, IRON, 2, { z: 4 });
  for (let y = top; y < F - 46; y += 15) { const k = 0.88 + 0.12 * Math.sin((y - top) / h * 9); for (let j = 0; j < 12; j++) { const r = w / 2 * k * Math.sqrt(1 - ((j - 5.5) / 7) ** 2 * 0.4); c.rect(x - r, y + j, r * 2, 1, (i) => tone((y - top) % 60 < 15 ? GOLD : TEAL, 2.7 - Math.abs(i / r - 0.7) * 1.9 + (j < 3 ? 1.2 : j > 9 ? -1.2 : 0) + dither(i, j) * 0.4), { z: 12 - Math.abs(j - 5) * 0.8 }); } }
  c.ball(x, top - 40, w * 0.17, GOLD, 2.6, { z: 10 }); icicles(c, x - w * 0.4, x + w * 0.4, F - 50, x, 26);
}
function skylight(c, a, b) {
  c.rect(a, 0, b - a, 96, (i, j) => tone(IRON, 1.3 + j / 60), { z: 4 }); for (let x = a + 14; x < b - 90; x += 134) hole(c, x, 0, 116, 80, (i, j) => noise(x, 9) > 0.3 || (i * 0.8 + j) % 90 > 16);
  for (let x = a; x < b; x += 134) c.block(x - 6, 0, 18, 98, IRON, 3.2, { z: 18, edge: 3 }); c.block(a, 82, b - a, 28, IRON, 3.4, { z: 22, edge: 4 }); for (let x = a + 12; x < b; x += 40) c.ball(x, 96, 3, GOLD, 3, { z: 28 }); c.shade(a, 110, b - a, 50, (i, j) => 0.55 + 0.45 * (j - 110) / 50); icicles(c, a + 6, b - 8, 110, 5);
}
function arch(c, x, y, w, h) {
  const m = w / 2, inside = (i, j) => j > m || (i - m) ** 2 + (j - m) ** 2 < m * m;
  c.rect(x - 12, y - 12, w + 24, h + 12, (i, j) => (Math.hypot(i - m - 12, Math.min(0, j - m - 12)) < m + 12 ? tone(IRON, 3.6 - j / h) : null), { z: 12 }); hole(c, x, y, w, h, inside);
  for (let i = 1; i < 3; i++) for (let j = 0; j < h; j++) if (inside(w * i / 3, j)) c.rect(x + w * i / 3 - 2, y + j, 4, 1, (q) => tone(IRON, 4 - q), { z: 8 }); for (let j = m; j < h; j += 58) c.rect(x, y + j, w, 5, (i, q) => tone(IRON, 4 - q * 0.6), { z: 9 }); ledge(c, x - 18, y + h, w + 36, 12); frost(c, x, y, w, h, ["bottom", "left"], 0.95, x);
}
function gallery(c, x, y, w, h) {                                              // the night shift, watching the track
  windowAt(c, x, y, w, h, { lit: 0.75, across: 4, down: 1, behind: (a, b, d, e) => { peek(c, a, b, d, e, (s) => { person(s, d * 0.55, e * 1.6, 2.3, "stand", { hat: true }); }); for (let i = 0; i < 5; i++) c.rect(a + 10 + i * 13, b + e - 20 - (i % 3) * 5, 9, 20 + (i % 3) * 5, tone(IRON, 1 + i % 2), { z: 4 }); } });
  sign(c, x + w / 2, y - 42, "NIGHT SHIFT", { w: 158 }); frost(c, x, y, w, h, ["bottom", "right"], 0.75, 8);
}
export function rough(c, o) {                                                         // the level part has lost its shine, and grips whatever crosses it
  const y = Y(o.y), x0 = (o.foot + 1.6 * o.scale) * 2, x1 = (o.foot + (o.track - 0.2) * o.scale) * 2;
  for (let x = Math.round(x0); x < x1; x++) { const up = noise(x >> 1, 4) * 3.4; for (let j = -Math.round(up); j < 5; j++) c.dot(x, y + j, tone(R.rust, 3.4 - j * 0.5 + (noise(x, j, 9) - 0.5) * 2.6), 17 + up); }
  for (let m = 5; m <= o.track - 0.5; m += 5) { const x = (o.foot + m * o.scale) * 2; c.tube(x, y + 6, x, y + 18, 2, 2, IRON, 4, { z: 18 }); c.block(x - 19, y + 16, 38, 20, IRON, 2, { z: 22, edge: 2, round: 3 }); write(c, x, y + 19, String(m), GOLD[5], 2, { centre: true, z: 24, glow: 0.4 }); }
}
export function room() {
  tall(800); const c = new Canvas(ROOM_W, ROOM_H), a = 190, b = 2870;
  wall(c, a, 96, b - a, F - 96, { ramp: TEAL, bw: 40, bh: 28, seed: 41, base: 1.9 }); c.rect(a, F - 104, b - a, 104, (i, j) => tone(IRON, 1.8 + (j < 6 ? 2 : j < 10 ? -0.8 : 0) + (i % 90 < 4 ? -1 : i % 90 < 7 ? 1 : 0) + dither(i, j) * 0.5), { z: 7 }); for (let x = a + 45; x < b; x += 90) c.ball(x, F - 92, 3, GOLD, 2, { z: 14 });
  skylight(c, a, b);
  for (const x of [250, 1010]) arch(c, x, 168, 126, 236); arch(c, 2404, 168, 126, 330);
  coil(c, 1230, 300, 118); coil(c, 1400, 250, 134); coil(c, 1572, 330, 118); coil(c, 1140, 420, 74);
  // thick cables, all of them running the same way as the pipes
  for (const [y, s] of [[136, 8], [152, 5]]) for (let x = a; x < b; x += 210) { c.cable(x, y, Math.min(b, x + 210), y, 16, IRON, s, { base: 3 }); c.block(x - 6, y - 8, 12, 14, GOLD, 2.6, { z: 18, edge: 2 }); }
  gallery(c, 1984, 330, 172, 150);
  wall(c, 0, 0, 190, F, { seed: 43, bw: 52, bh: 26, base: 2.4 }); c.block(170, 0, 24, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 206, 16); gate(c, 94, "POST");
  tower(c, 2784, 110, 57); wall(c, b, 0, 190, F, { seed: 45, bw: 52, bh: 26, base: 2.5 }); c.block(b - 2, 0, 22, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, b - 10, F - 300, 206, 16); gate(c, 2962, "CORE");
  frost(c, a, 110, 300, 340, ["top", "left"], 0.8, 11); frost(c, 1010, F - 220, 240, 220, ["bottom"], 0.95, 13); frost(c, 1650, F - 260, 520, 260, ["bottom"], 0.86, 17); frost(c, 2160, 110, 260, 330, ["top"], 0.9, 19); frost(c, 2560, 110, 310, 420, ["right", "top"], 0.95, 23); frost(c, 1060, 240, 640, F - 250, ["bottom"], 0.68, 29);
  street(c, 0, ROOM_W, 29); frost(c, a, F - 10, b - a, 34, ["top"], 0.62, 31);
  drift(c, 200, 150, 22, 3); drift(c, 1020, 220, 34, 5); drift(c, 1700, 190, 26, 7); drift(c, 2420, 150, 24, 9); drift(c, 2620, 110, 30, 11);
  c.shade(1180, 0, 460, F, (i, j) => (j < F - 2 * (814 - i / 2) - 20 ? 1 : 0.66)); trestle(c, BIG); rail(c, BIG); heightMarks(c, BIG, 2); trestle(c, SMALL); rail(c, SMALL); heightMarks(c, SMALL, 4); rough(c, SMALL); rough(c, BIG);
  return c;
}
// A trolley that drags a copper shoe along the rail, so it always rubs.
const trolley = () => make(84, 62, (c) => { c.poly([[8, 14], [76, 14], [68, 40], [16, 40]], (x, y, u) => tone(R.red, 3.8 - u * 1.8 - (y - 14) / 22), { z: 16 }); c.block(4, 10, 76, 7, GOLD, 3.4, { z: 22, edge: 2 }); for (const x of [28, 52]) { c.ball(x + 2, 26, 6, R.paper, 4, { z: 24 }); c.ball(x + 4, 27, 2.6, R.dark, 0, { z: 30 }); } c.line(34, 35, 46, 35, R.dark[0], 2, { z: 26 }); c.tube(24, 10, 60, 10, 6, 6, IRON, 4, { z: 18 }); write(c, 42, 6, "5 KG", GOLD[5], 1, { centre: true, z: 30 }); for (const x of [18, 58]) c.block(x, 40, 9, 9, IRON, 3, { z: 14, edge: 2 }); c.block(10, 48, 64, 9, R.brass, 2.4, { z: 20, edge: 2, round: 3 }); c.outline(INK); });
const hot = () => make(40, 26, (c) => { for (let y = 0; y < 26; y++) for (let x = 0; x < 40; x++) { const k = clamp(1 - Math.abs(y - 12) / 12) ** 2 * clamp(Math.min(x, 39 - x) / 7), q = clamp(1 - Math.abs(y - 12) / 3.4); if (k > 0.03) c.dot(x, y, [250 * k, (90 + q * 120) * k, (24 + q * 90) * k], 0, 1); } });
const ice = (k) => make(40, 26, (c) => { for (let x = 0; x < 40; x++) { const up = 3 + smooth(x, k * 9, 7, k) * 9 + (noise(x, k) > 0.8 ? 4 : 0), down = noise(x >> 1, k, 3) > 0.7 ? 6 + noise(x, 5) * 5 : 3; for (let y = Math.round(13 - up); y < 13 + down; y++) c.dot(x, y, tone(FROST, 3.6 - (y - 13 + up) * 0.17 + dither(x, y) * 0.8), 14, 0.06, 0.94); } });
const MARK = 142 - 0.75 * 128;                                                 // the line that means 300 J, in rows
const jar = () => make(120, 210, (c) => {
  c.rect(24, 14, 72, 130, (i, j) => mix(hex("2a2450"), hex("9fc4d8"), 0.12 + (i < 9 ? 0.6 - i * 0.05 : 0) + (i > 60 ? 0.28 : 0)), { z: 10, a: 0.42, round: 9 }); c.rect(33, 22, 4, 104, hex("f4fcff"), { z: 14, a: 0.6 });
  c.block(16, 2, 88, 18, GOLD, 3, { z: 24, edge: 3, round: 4 }); c.tube(60, -6, 60, 6, 7, 9, IRON, 4, { z: 18 }); for (const x of [18, 92]) c.block(x, 18, 9, 126, IRON, 3, { z: 20, edge: 2 }); c.block(8, 140, 104, 26, IRON, 3, { z: 24, edge: 4 }); c.block(20, 164, 80, 46, IRON, 2.2, { z: 16, edge: 4 }); for (const x of [22, 60, 98]) c.ball(x, 153, 3.4, GOLD, 3, { z: 30 });
  for (let x = 26; x < 94; x++) if (x % 10 < 7) c.rect(x, MARK, 1, 3, R.cyan[4], { z: 22, glow: 0.7 }); c.poly([[104, MARK - 6], [104, MARK + 8], [95, MARK + 1]], R.cyan[3], { z: 26, glow: 0.8 }); icicles(c, 14, 108, 166, 7, 18); c.outline(INK);
});
const liquid = () => make(66, 128, (c) => { for (let y = 0; y < 128; y++) for (let x = 0; x < 66; x++) { const k = clamp(0.35 + 0.5 * (1 - Math.abs(x - 32.5) / 34) + (smooth(x, y * 0.7, 11, 2) - 0.5) * 0.9 + (y < 5 ? 0.5 : 0) + dither(x, y) * 0.12); c.dot(x, y, k < 0.5 ? mix(hex("e8862c"), hex("ffc044"), k * 2) : mix(hex("ffc044"), hex("fff4c0"), k * 2 - 1), 0, 1); } });
const catcher = () => make(54, 74, (c) => { c.tube(8, 8, 40, 40, 5, 5, IRON, 4, { z: 14 }); c.tube(40, 40, 40, 62, 5, 5, IRON, 4, { z: 14 }); c.block(26, 40, 9, 32, GOLD, 3, { z: 22, edge: 2 }); for (let k = 0; k < 3; k++) c.line(35, 48 + k * 8, 42, 44 + k * 8, GOLD[4], 3, { z: 18 }); c.ball(8, 8, 7, GOLD, 3, { z: 20 }); c.outline(INK); });
const stopper = () => make(46, 72, (c) => { c.block(6, 58, 38, 14, IRON, 3, { z: 14, edge: 3 }); c.block(22, 8, 14, 52, IRON, 3.4, { z: 16, edge: 3 }); c.block(8, 16, 9, 34, GOLD, 3, { z: 22, edge: 2 }); for (let k = 0; k < 4; k++) c.line(16, 20 + k * 8, 24, 16 + k * 8, GOLD[4], 3, { z: 18 }); c.ball(29, 8, 6, R.cyan, 2, { z: 24, glow: 0.9 }); c.outline(INK); });
export function all() { const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0)); return { centre_left: cut(0, 1530), centre_right: cut(1530, 1530), trolley: trolley(), rail_hot: hot(), rail_ice1: ice(1), rail_ice2: ice(2), rail_ice3: ice(3), jar: jar(), jar_light: liquid(), catcher: catcher(), stopper: stopper() }; }
