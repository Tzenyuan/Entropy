// The Genesis Engine: an old lift, and above it the hall where the last
// circuit is wired. One chair stands in front of it all.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, F, ROOM_H, Y, tall, make } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, deck, insulator, wire, plate, gate, monitor } from "./circuit.mjs";
export const W = 3000, UP = 256, CORES = [860, 1030, 1200];                    // the upper floor's height, and where each core stands, in units
const X = (u) => u * 2, EDGE = X(392);

function tally(c, x, y, w, h) {                                                // one mark for each morning
  for (let j = 0; j < h; j += 26) for (let i = 0; i < w; i += 34) { if (noise(i, j, 3) < 0.08) continue; const sx = x + i + noise(i, j, 1) * 5, sy = y + j + noise(j, i, 2) * 4; for (let k = 0; k < 4; k++) c.line(sx + k * 5, sy, sx + k * 5 + noise(k, i + j, 4) * 3 - 1, sy + 15, STEEL[5], 1, { z: 9 }); if (noise(i, j, 8) > 0.2) c.line(sx - 3, sy + 12, sx + 19, sy + 3, STEEL[6], 1, { z: 9 }); }
}
function machinery(c) {                                                        // what holds the upper floor up: the Engine's own roots
  c.rect(EDGE, Y(UP) + 30, W - EDGE, ROOM_H - Y(UP) - 30, (i, j) => tone(STEEL, 1 + (smooth(i, j, 40, 7) - 0.5) * 1.4 - j / 900 + dither(i, j) * 0.4), { z: 3 });
  board(c, EDGE + 30, Y(UP) + 116, W - EDGE - 30, 340, { seed: 171, base: 1.1, live: 0.3, ramp: VIOLET, sparse: 11000 });
  for (let i = EDGE; i < W; i += 236) { c.block(i, Y(UP) + 30, 30, ROOM_H, STEEL, 2.4, { z: 18, edge: 5 }); for (let j = Y(UP) + 60; j < ROOM_H - 10; j += 46) for (const s of [7, 23]) c.ball(i + s, j, 2.6, STEEL, 5, { z: 22 }); }
  for (let k = 0; k < 5; k++) c.tube(EDGE + 10, Y(216) + k * 8, W, Y(216) + k * 8, 4, 4, k % 2 ? VIOLET : BLACK, 2.8, { z: 11, lx: 0 }); for (let i = EDGE + 120; i < W; i += 170) c.block(i, Y(216) - 6, 12, 46, BLACK, 3.2, { z: 20, edge: 2 });
}
function upperFloor(c) {
  c.rect(EDGE, Y(UP) - 10, W - EDGE, 34, (i, j) => { const gx = EDGE + i, u = ((gx - (j - 10) * 0.8) % 120 + 120) % 120, stud = (gx + (Math.floor(j / 8) % 2) * 8) % 16 < 5 && j % 8 > 2 && j % 8 < 5; if (u < 2) return STEEL[1]; return tone(STEEL, 2.6 + j * 0.03 + (smooth(gx * 0.3, j * 3, 26, 5) - 0.5) * 2 + (stud ? 0.9 : 0) - (j < 3 ? 1.2 : 0) + dither(gx, j) * 0.5); }, { z: 5 });
  c.block(EDGE, Y(UP) + 24, W - EDGE, 14, STEEL, 4.2, { z: 18, edge: 3 }); c.block(EDGE, Y(UP) - 10, 16, ROOM_H, STEEL, 3, { z: 22, edge: 4 });
}
function shaft(c) {
  const a = X(268), b = X(392); c.rect(a, 0, b - a, F - 8, (i, j) => tone(STEEL, 0.6 + (Math.abs(i - (b - a) / 2) / (b - a)) * 1.4 + (j % 92 < 5 ? 0.9 : 0) + dither(i, j) * 0.5), { z: 2 });
  for (const x of [a + 14, b - 24]) c.block(x, 0, 10, F - 8, STEEL, 3.6, { z: 12, edge: 2 }); for (let j = 60; j < F - 60; j += 92) { c.line(a + 24, j, b - 24, j + 92, STEEL[2], 3, { z: 5 }); }
  c.block(X(256), 0, 26, Y(150), STEEL, 2.8, { z: 22, edge: 5 }); c.block(X(252), Y(150) - 14, 34, 16, STEEL, 4, { z: 24, edge: 3 }); c.block(a, Y(408), b - a, 16, STEEL, 3.4, { z: 20, edge: 3 }); for (let k = 0; k < 9; k++) c.rect(a + 6 + k * 27, Y(262), 14, 6, k % 2 ? GOLD[3] : BLACK[1], { z: 14 });
}
function bar(c) {                                                              // the main switch: a socket, two guides and the clips
  const x = X(580), f = Y(UP); c.block(x - 40, f - 34, 80, 34, STEEL, 3, { z: 24, edge: 4 }); c.disc(x, f - 34, 26, 8, BLACK[1], { z: 26 });
  for (const s of [-1, 1]) { c.block(x + s * 76 - 6, Y(478), 12, f - Y(478), STEEL, 3, { z: 14, edge: 2 }); c.block(x + s * 76 - 13, Y(456), 26, 40, GOLD, 3.2, { z: 24, edge: 3 }); c.block(x + s * 62 - 8, Y(451), 16, 20, GOLD, 4, { z: 26, edge: 2 }); insulator(c, x + s * 76, Y(500), 4); }
  c.block(x - 96, Y(486), 192, 14, STEEL, 3.8, { z: 20, edge: 3 }); for (let k = 0; k < 6; k++) { const y = Y(304 + (k + 1) * 24); c.rect(x + 62, y, k === 5 ? 20 : 11, 3, k === 5 ? GOLD[5] : STEEL[6], { z: 24 }); write(c, x + 100, y - 4, k + 1 + " M", k === 5 ? GOLD[5] : STEEL[6], 1, { z: 22 }); }
  plate(c, x, Y(522), "MAIN SWITCH", { w: 180 });
}
function station(c, u, name, amps, r) {                                        // a coil on a bench, and the core it feeds
  const x = X(u), f = Y(UP), t = Y(296); c.block(x - 116, t, 296, 14, STEEL, 4.4, { z: 26, edge: 3 }); for (const s of [-108, 156]) c.block(x + s, t + 14, 14, f - t - 14, STEEL, 2.6, { z: 16, edge: 2 }); c.block(x - 100, t + 14, 262, 16, STEEL, 2, { z: 18, edge: 3 });
  c.block(x - 40, Y(415), 80, 22, STEEL, 3, { z: 24, edge: 4 }); c.block(x - 26, Y(425), 52, 20, GOLD, 2.8, { z: 26, edge: 3 }); c.block(x - 24, Y(490), 48, 18, GOLD, 2.8, { z: 26, edge: 3 }); for (const s of [-1, 1]) c.tube(x + s * 58, Y(482), x + s * 50, Y(414), 3, 3, STEEL, 4, { z: 22 });
  c.disc(x, Y(452), 54, 54, (i, j, d) => (d > 0.93 ? tone(r, 4.2) : d > 0.6 ? null : null), { z: 14 }); c.block(x - 50, Y(400), 100, 26, BLACK, 2.4, { z: 22, edge: 3 }); write(c, x, Y(400) + 8, `${name} ${amps} A`, tone(r, 5), 1, { centre: true, z: 24, glow: 0.8 });
}
function lever(c, u, words, landed) {                                          // the two last switches are the same, except for one picture
  const x = X(u), f = Y(UP); c.block(x - 46, f - 92, 92, 92, STEEL, 2.8, { z: 24, edge: 6 }); c.block(x - 54, f - 12, 108, 12, STEEL, 3.8, { z: 28, edge: 3 }); c.block(x - 34, f - 80, 68, 40, BLACK, 2, { z: 16, edge: 3 });
  c.rect(x - 28, f - 46, 56, 2, GOLD[4], { z: 18, glow: 0.8 }); const y = f - (landed ? 48 : 64); c.poly([[x - 18, y], [x + 18, y], [x + 8, y + (landed ? 2 : 9)], [x - 8, y + (landed ? 2 : 9)]], GOLD[4], { z: 18, glow: 0.8 }); for (const [i, h] of [[-13, 6], [-6, 11], [1, 8], [8, 12]]) c.rect(x + i, y - h, 5, h, GOLD[5], { z: 18, glow: 0.8 });
  c.block(x - 50, f - 32, 100, 18, GOLD, 2.8, { z: 27, edge: 2 }); write(c, x, f - 27, words, INK, 1, { centre: true, z: 29 }); c.disc(x, f - 96, 13, 8, BLACK[2], { z: 26 });
}
export function room() {
  tall(1400); const c = new Canvas(W, ROOM_H);
  // below: the way in, and the wall where somebody counted
  board(c, 0, 0, X(262), F, { seed: 161, base: 1.4, live: 0.16, sparse: 13000 }); lip(c, 0, Y(318), X(262), 16, STEEL, 3.4); lip(c, 0, Y(470), X(262), 16, STEEL, 3); gate(c, 94, null); plate(c, 100, F - 262, "EXCHANGE", { w: 170 });
  c.block(168, F - 170, 72, 34, GOLD, 2.6, { z: 20, edge: 3 }); for (let k = 0; k < 26; k++) c.line(174 + noise(k, 1) * 40, F - 164 + noise(k, 2) * 22, 190 + noise(k, 3) * 44, F - 164 + noise(k, 4) * 22, GOLD[k % 2 ? 1 : 5], 1, { z: 21 });      // a name, scratched out
  tally(c, 252, F - 236, 116, 200); c.block(X(208), F - 74, 28, 74, STEEL, 2.8, { z: 20, edge: 4 }); c.disc(X(215), Y(196), 47, 47, (i, j, d) => (d > 0.88 ? GOLD[3] : mix(hex("f2e6c6"), hex("b9a887"), clamp(d * 0.6 + j / 120))), { z: 18, glow: 0.2 });
  for (let k = 0; k <= 10; k++) { const a = (k / 10 - 0.5) * 1.5 * Math.PI; c.line(X(215) + Math.sin(a) * 33, Y(196) - Math.cos(a) * 33, X(215) + Math.sin(a) * 40, Y(196) - Math.cos(a) * 40, INK, k % 5 ? 1 : 3, { z: 20 }); }
  // above: a dark hall, with the Engine's ring in it
  c.rect(EDGE, 0, W - EDGE, Y(UP), (i, j) => { const d = Math.hypot(i + EDGE - X(1030), (j - Y(440)) * 1.05) / 900; return tone(STEEL, 1.9 - d * 1.5 + (smooth(i, j, 70, 9) - 0.5) * 0.8 + dither(i, j) * 0.4); }, { z: 2 });
  for (let k = 0; k < 13; k++) { const a = k / 13 * 6.283 + 0.2, x = X(1030), y = Y(440); c.line(x + Math.cos(a) * 520, y + Math.sin(a) * 520, x + Math.cos(a) * 1500, y + Math.sin(a) * 1500, STEEL[2], 12, { z: 6 }); c.line(x + Math.cos(a) * 520, y + Math.sin(a) * 520 + 7, x + Math.cos(a) * 1500, y + Math.sin(a) * 1500 + 7, STEEL[0], 5, { z: 4 }); }
  for (const u of [660, 1270]) post(c, X(u), 0, 40, Y(UP)); lip(c, EDGE, 60, W - EDGE, 22, STEEL, 3.4); for (let k = 0; k < 6; k++) c.tube(EDGE, 14 + k * 8, W, 14 + k * 8, 4, 4, k % 2 ? VIOLET : BLACK, 2.6, { z: 9, lx: 0 });
  machinery(c); upperFloor(c); shaft(c); bar(c);
  c.block(X(656), Y(304), 70, Y(UP) - Y(304), STEEL, 2.8, { z: 24, edge: 5 }); c.block(X(660), Y(296), 54, 40, BLACK, 2, { z: 16, edge: 3 }); c.rect(X(662), Y(294), 46, 32, hex("0c1244"), { z: 12, glow: 0.4 });
  monitor(c, X(1325), Y(443), 300, 172); lever(c, 1335, "RESTORE", false); lever(c, 1465, "SHUT DOWN", true); post(c, W - 24, 0, 24, Y(UP)); post(c, 0, 0, 24, F);
  // one chair, facing the Engine
  const s = X(446), f = Y(UP); c.block(s - 26, f - 46, 56, 9, R.wood, 3.4, { z: 24, edge: 2 }); for (const i of [-22, 20]) c.block(s + i, f - 38, 7, 38, R.wood, 2.4, { z: 16, edge: 2 }); c.block(s - 28, f - 104, 8, 62, R.wood, 3, { z: 20, edge: 2 }); for (const y of [100, 82, 64]) c.block(s - 26, f - y, 12, 9, R.wood, 3.8, { z: 22, edge: 2 }); c.poly([[s - 24, f - 104], [s - 6, f - 100], [s - 2, f - 62], [s - 20, f - 58]], (i, j) => tone(["1f2c63", "2f4186", "4a63b4"].map(hex), 1.2 + Math.sin(i * 0.4) * 0.6), { z: 26 });
  deck(c, 0, EDGE + 14, 41); c.rect(X(272), F - 10, X(388) - X(272), 60, BLACK[1], { z: 1 }); lip(c, X(270), F + 50, X(120), 10, STEEL, 2.6);
  return c;
}
// Each station is a picture of its own, so the ring can turn behind it.
const alone = (name, amps, r) => { const c = new Canvas(320, ROOM_H); station(c, 70, name, amps, r); return make(320, 484, (d) => d.paste(c, 0, -Y(498))); };
// The Engine's great ring. It turns slowly behind everything.
export const ring = () => make(940, 940, (c) => {
  for (const [r0, r1, n, base, gap] of [[404, 468, 24, 3, 0.1], [352, 388, 40, 2.4, 0.2], [300, 312, 60, 4, 0.12]]) for (let y = 0; y < 940; y++) for (let x = 0; x < 940; x++) {
    const i = x - 469.5, j = y - 469.5, d = Math.hypot(i, j); if (d < r0 || d > r1) continue; const a = (Math.atan2(j, i) / 6.28318 + 1) % 1 * n, u = a % 1, k = Math.floor(a); if (u < gap * 0.5 && noise(k, r0) < 0.8) continue; if (noise(k, r0, 5) < 0.06) continue;
    const v = (d - r0) / (r1 - r0); c.dot(x, y, tone(noise(k, r0, 2) > 0.8 ? VIOLET : STEEL, base + (v < 0.1 ? -1.2 : v > 0.9 ? 1.4 : 0) + (u < gap * 0.5 + 0.04 ? 1 : u > 0.96 ? -1 : 0) + (-i - j) / 470 * 0.7 + dither(x, y) * 0.5), 10 + Math.sin(v * Math.PI) * 10);
  }
  for (let k = 0; k < 24; k++) { const a = (k + 0.5) / 24 * 6.283; c.ball(469.5 + Math.cos(a) * 436, 469.5 + Math.sin(a) * 436, 8, GOLD, 3, { z: 26 }); }
});
const soft = (w, h, f) => make(w, h, (c) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = f(x, y); if (v) c.dot(x, y, v); } });
export const beam = () => soft(120, 256, (x) => { const d = Math.abs(x - 59.5) / 60, k = d < 0.16 ? 1 : (1 - d) ** 2.6 * 0.7; return k > 0.02 ? [200 * k, 214 * k, 255 * k] : null; });
export const coreOff = () => make(104, 104, (c) => { c.disc(51.5, 51.5, 50, 50, (i, j, d) => (d > 0.9 ? GLASS[4] : mix(hex("2c2468"), hex("0d0a2c"), clamp(d * 0.7 + (i + j) / 140))), { z: 18 }); c.disc(34, 32, 9, 13, GLASS[4], { z: 24, a: 0.6 }); for (let k = 0; k < 3; k++) c.disc(51.5, 51.5, 34 - k * 9, 34 - k * 9, (i, j, d) => (d > 0.86 ? STEEL[3 + k] : null), { z: 20 }); });
export const coreOn = () => make(104, 104, (c) => c.disc(51.5, 51.5, 50, 50, (i, j, d) => { const a = Math.atan2(j, i), k = clamp(1.25 - d + Math.sin(a * 5 + d * 9) * 0.12); return [255 * k, 255 * k, 255 * k]; }, { glow: 1 }));
export const mainBar = () => make(144, 30, (c) => { c.block(0, 6, 144, 18, GOLD, 3.4, { z: 22, edge: 4 }); c.block(34, 0, 76, 30, STEEL, 3, { z: 26, edge: 4 }); write(c, 72, 11, "6 KG", STEEL[6], 1, { centre: true, z: 28 }); c.outline(INK); });
export const lastLever = () => make(30, 116, (c) => { c.tube(15, 26, 15, 112, 4.5, 5, STEEL, 4.4, { z: 14 }); c.tube(15, 6, 15, 30, 9, 9, BLACK, 3.4, { z: 22 }); c.block(5, 30, 20, 6, GOLD, 3.6, { z: 24, edge: 1 }); c.outline(INK); });
export function all() {
  const r = room(), cut = (x, y) => make(W / 4, ROOM_H / 2, (c) => c.paste(r, -x * W / 4, -y * ROOM_H / 2)), out = {};
  for (let x = 0; x < 4; x++) { out["engine_up" + (x + 1)] = cut(x, 0); out["engine_low" + (x + 1)] = cut(x, 1); }
  return { ...out, station1: alone("GRAVITY", 2, VIOLET), station2: alone("ENERGY", 4, GOLD), station3: alone("ELECTRIC", 3, TRACE), engine_ring: ring(), engine_beam: beam(), core_off: coreOff(), core_on: coreOn(), main_bar: mainBar(), last_lever: lastLever() };
}
