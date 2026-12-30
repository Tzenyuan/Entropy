// The Exchange: the city's old switchboard, and Suri's two models of Aether.
import { Canvas, hex, mix, tone, noise, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, F, ROOM_H, Y, tall, make } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, deck, insulator, wire, plate, gate, monitor } from "./circuit.mjs";
export const W = 2880, AWAY = 1280;                                           // the second model is a copy of the first, this many pixels on
const T = 104;                                                                 // the height of the tables, in units

function switchboard(c) {                                                      // hundreds of lines, all on hold
  const x = 168, w = 268; c.block(x, Y(178), w, F - Y(178), R.wood, 2.4, { z: 22, edge: 6 }); c.block(x + 10, Y(172), w - 20, 118, BLACK, 2.4, { z: 16, edge: 4 });
  for (let j = 0; j < 7; j++) for (let i = 0; i < 17; i++) { const a = x + 24 + i * 14, b = Y(172) + 14 + j * 15, n = noise(i, j, 5); c.disc(a, b, 4, 4, n > 0.78 ? TRACE[3] : n > 0.6 ? GOLD[3] : BLACK[0], { z: 12, glow: n > 0.6 ? 0.8 : 0 }); }
  for (let k = 0; k < 9; k++) { const a = x + 30 + noise(k, 3) * 200, b = x + 24 + k * 25; c.cable(a, Y(172) + 20 + noise(k, 8) * 70, b, Y(110), 26 + noise(k, 4) * 24, [R.red, GOLD, VIOLET][k % 3], 4, { base: 3 }); }
  c.block(x - 8, Y(108), w + 16, 14, R.wood, 3.8, { z: 30, edge: 3 }); for (let k = 0; k < 9; k++) c.tube(x + 24 + k * 25, Y(110) - 6, x + 24 + k * 25, Y(110) + 4, 4, 4, GOLD, 3.4, { z: 32 });
  c.tube(x + 226, Y(108) - 26, x + 252, Y(108) - 26, 4, 4, BLACK, 3, { z: 34 }); for (const s of [226, 252]) c.disc(x + s, Y(108) - 12, 8, 11, (i, j) => tone(VIOLET, 3.4 - (i + j) / 16), { z: 36 }); c.line(x + 226, Y(108) - 6, x + 214, Y(108) - 2, BLACK[3], 3, { z: 34 });      // the headset
  c.block(214, F - 48, 74, 10, R.red, 2.8, { z: 26, edge: 3, round: 4 }); for (const s of [226, 270]) c.line(s, F - 38, s + (s < 250 ? -6 : 6), F, STEEL[3], 5, { z: 18 });
}
function model(c, dx, names) {                                                 // Aether, small enough to walk round in a second
  const X = (u) => u * 2 + dx, top = Y(T);
  c.block(X(306), top, 688, 16, STEEL, 4.4, { z: 28, edge: 3 }); c.block(X(310), top + 16, 672, 24, VIOLET, 2.2, { z: 20, edge: 3 }); for (const u of [312, 476, 640]) c.block(X(u), top + 40, 16, F - top - 40, STEEL, 2.6, { z: 16, edge: 2 });
  c.block(X(322), F - 30, 640, 8, STEEL, 2.8, { z: 12, edge: 2 });
  for (let k = 0; k < 30; k++) { const u = 318 + k * 11, n = noise(k, 21), h = 14 + n * 40; if ((u > 352 && u < 430) || (u > 500 && u < 612)) continue; c.block(X(u), top - h, 19, h, k % 3 ? STEEL : VIOLET, 1.8 + n, { z: 6, edge: 2 }); for (let j = 6; j < h - 4; j += 8) for (const i of [4, 11]) if (noise(k * 3 + i, j, 6) > 0.45) c.rect(X(u) + i, top - h + j, 3, 4, GOLD[4], { z: 8, glow: 0.7 }); }
  // the harbour: water, two boats and a crane
  c.rect(X(332), top - 5, 106, 6, (i, j) => (Math.sin(i * 0.4 + j) > 0.4 ? TRACE[2] : TRACE[1]), { z: 9, glow: 0.3 }); for (const [u, r] of [[338, R.red], [416, GOLD]]) { c.poly([[X(u), top - 11], [X(u) + 32, top - 11], [X(u) + 26, top - 3], [X(u) + 6, top - 3]], (i, j) => tone(r, 3 - (j - top + 11) / 8), { z: 14 }); c.line(X(u) + 14, top - 12, X(u) + 14, top - 30, STEEL[5], 2, { z: 12 }); c.poly([[X(u) + 16, top - 28], [X(u) + 28, top - 14], [X(u) + 16, top - 14]], R.paper[3], { z: 12 }); }
  c.line(X(352), top, X(352), top - 72, GOLD[3], 4, { z: 9 }); c.line(X(346), top - 68, X(371), top - 68, GOLD[3], 4, { z: 9 }); c.line(X(368), top - 68, X(368), top - 40, STEEL[4], 1, { z: 8 }); c.block(X(368) - 5, top - 42, 10, 8, R.red, 3, { z: 10, edge: 1 });
  // the hospital, with a cross
  c.block(X(510), top - 74, 124, 74, R.paper, 1.8, { z: 8, edge: 3 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) c.rect(X(510) + 8 + i * 16, top - 60 + j * 19, 9, 11, hex("232058"), { z: 6 }); c.block(X(527), top - 96, 56, 24, R.paper, 2.2, { z: 10, edge: 2 }); c.rect(X(541) - 3, top - 94, 6, 18, R.red[3], { z: 14 }); c.rect(X(541) - 9, top - 88, 18, 6, R.red[3], { z: 14 });
  // a tiny Lantern Street
  for (const [u, h, r] of [[592, 36, R.wood], [606, 48, R.red], [622, 32, VIOLET]]) { c.block(X(u), top - h, 27, h, r, 2.6, { z: 12, edge: 2 }); c.poly([[X(u) - 3, top - h], [X(u) + 30, top - h], [X(u) + 14, top - h - 14]], (i, j) => tone(r, 3.6 - (j - top + h) / 12), { z: 14 }); c.rect(X(u) + 5, top - 16, 16, 10, GOLD[5], { z: 14, glow: 1 }); }
  for (const [u, words] of [[341, "HARBOUR"], [541, "HOSPITAL"]]) { c.block(X(u) - 32, top + 18, 64, 18, GOLD, 2.8, { z: 24, edge: 2 }); write(c, X(u), top + 23, words, INK, 1, { centre: true, z: 26 }); }
  plate(c, X(480), F - 70, names, { w: 210 });
}
function map(c) {                                                              // painted, not drawn to scale
  const x = 1322, y = 116; c.block(x, y, 236, 190, R.wood, 3, { z: 20, edge: 5 }); c.rect(x + 9, y + 9, 218, 172, (i, j) => mix(hex("9c8a72"), hex("6d5a58"), noise(i >> 3, j >> 3, 4) * 0.6 + j / 500), { z: 14 });
  c.line(x + 118, y + 9, x + 118, y + 60, R.red[2], 3, { z: 18 }); c.poly([[x + 40, y + 96], [x + 196, y + 96], [x + 150, y + 146], [x + 92, y + 146]], (i, j) => tone(R.wood, 2.4 + noise(i >> 2, j >> 2, 7)), { z: 17 });
  for (let k = 0; k < 13; k++) { const h = 14 + noise(k, 40) * 34; c.rect(x + 46 + k * 11, y + 96 - h, 9, h, STEEL[1 + (k % 3)], { z: 17 }); } c.disc(x + 118, y + 60, 4, 4, R.red[3], { z: 20 }); write(c, x + 118, y + 156, "AETHER", R.dark[1], 2, { centre: true, z: 16 });
}
export function room() {
  tall(800); const c = new Canvas(W, ROOM_H);
  board(c, 0, 0, W, F, { seed: 131, base: 1.5, live: 0.2, sparse: 12000 }); board(c, 1310, 0, 330, F, { seed: 14, base: 1.2, live: 0.1, ramp: VIOLET, sparse: 14000 });
  for (const x of [570, 1290, 1636, 2560]) post(c, x, 0, 34, F); lip(c, 0, 76, W, 18, STEEL, 3.4); for (let k = 0; k < 5; k++) c.tube(0, 38 + k * 9, W, 38 + k * 9, 4, 4, k % 2 ? VIOLET : BLACK, 2.6, { z: 9, lx: 0 });
  gate(c, 94, null); plate(c, 110, F - 262, "BRIDGE", { w: 140 }); monitor(c, 170, 172, 300, 172); switchboard(c);
  model(c, 0, "THE CITY, AS BUILT"); model(c, AWAY, "THE CITY, BY SURI"); map(c);
  // a rack of spare lamps
  c.block(1316, Y(98), 244, 12, STEEL, 4.4, { z: 26, edge: 3 }); for (const x of [1324, 1540]) c.block(x, Y(98) + 12, 12, F - Y(98) - 12, STEEL, 2.6, { z: 16, edge: 2 }); c.block(1316, Y(98) + 12, 244, 30, BLACK, 2.6, { z: 20, edge: 3 }); c.block(1326, F - 26, 224, 8, STEEL, 2.8, { z: 14, edge: 2 }); for (let k = 0; k < 5; k++) c.block(1336 + k * 42, F - 58, 34, 32, R.wood, 2 + (k % 3) * 0.5, { z: 18, edge: 3 });
  // the switch on the second supply
  c.block(1642, Y(112), 70, F - Y(112), STEEL, 2.8, { z: 24, edge: 5 }); c.block(1650, Y(104), 54, 40, BLACK, 2, { z: 16, edge: 3 }); c.rect(1654, Y(102), 46, 32, hex("0c1244"), { z: 12, glow: 0.4 });
  // the chess board on its little table
  c.block(2628, Y(96), 100, 10, R.wood, 4, { z: 24, edge: 2 }); c.block(2670, Y(96) + 10, 16, F - Y(96) - 10, R.wood, 2.6, { z: 16, edge: 2 }); c.block(2648, F - 10, 60, 10, R.wood, 3, { z: 18, edge: 2 }); for (let k = 0; k < 8; k++) c.rect(2638 + k * 10, Y(96) - 4, 10, 4, k % 2 ? R.paper[3] : BLACK[2], { z: 26 });
  for (const [x, h, r] of [[2644, 16, R.paper], [2664, 22, R.paper], [2694, 12, BLACK], [2706, 20, BLACK]]) { c.tube(x, Y(96) - 5, x, Y(96) - h, 4, 3, r, 3.4, { z: 28 }); c.ball(x, Y(96) - h - 2, 4, r, 4, { z: 30 }); } c.tube(2718, Y(96) - 7, 2726, Y(96) - 7, 3, 3, BLACK, 3, { z: 28 });
  monitor(c, 2610, 212, 128, 84); gate(c, 2790, null); plate(c, 2770, F - 262, "GENESIS ENGINE", { w: 214 }); post(c, 0, 0, 24, F); post(c, W - 24, 0, 24, F); deck(c, 0, W, 33);
  return c;
}
// The model's small windows, which light up with their lamps.
export const harbourOn = () => make(120, 90, (c) => { for (const [x, y] of [[12, 50], [92, 50], [36, 12], [60, 14]]) c.disc(x, y, 12, 12, (i, j, d) => { const k = (1 - d) ** 1.6; return k > 0.04 ? [255 * k, 200 * k, 110 * k] : null; }); });
export const hospitalOn = () => make(140, 110, (c) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) c.rect(16 + i * 16, 44 + j * 19, 9, 11, [255, 214, 130], { glow: 1 }); c.rect(67, 10, 6, 18, [255, 90, 80], { glow: 1 }); c.rect(61, 16, 18, 6, [255, 90, 80], { glow: 1 }); });
export function all() {
  const r = room(), third = W / 3, cut = (n) => make(third, ROOM_H, (c) => c.paste(r, -n * third, 0));
  return { exchange_left: cut(0), exchange_mid: cut(1), exchange_right: cut(2), harbour_on: harbourOn(), hospital_on: hospitalOn() };
}
