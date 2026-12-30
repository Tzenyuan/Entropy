// The Rim: a walkway round the edge of the Genesis Engine, at night.
import { Canvas, hex, mix, tone, noise, clamp, dither, random } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, GOLD, F, ROOM_H, tall, make, wall, ledge } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, deck, rail, insulator, pylon, wire, plate, gate, monitor, glass, bolt, charge, nearCables } from "./circuit.mjs";
export const ROOM_W = 2800;

function umbrellas(c, x) {                                                     // open, and upside down
  c.block(x - 26, F - 40, 52, 40, BLACK, 3, { z: 20, edge: 3 }); for (let k = 0; k < 4; k++) c.rect(x - 20 + k * 11, F - 32, 5, 24, BLACK[1], { z: 16 }); c.block(x - 30, F - 44, 60, 7, STEEL, 4, { z: 24, edge: 2 });
  for (const [i, lean, r, h] of [[-16, -16, VIOLET, 82], [4, 2, R.red, 104], [18, 20, STEEL, 76]]) {
    const tx = x + i + lean, ty = F - h; c.line(x + i * 0.6, F - 36, tx, ty, STEEL[5], 3, { z: 14 });
    c.poly([[tx - 34, ty - 24], [tx + 34, ty - 24], [tx + 22, ty - 4], [tx, ty + 5], [tx - 22, ty - 4]], (a, b, u) => tone(r, 4.4 - u * 3 + (Math.floor(u * 6) % 2 ? 0.7 : 0)), { z: 18 }); for (let k = 0; k < 5; k++) c.ball(tx - 34 + k * 17, ty - 25, 2, STEEL, 5, { z: 22 }); c.disc(tx, ty - 24, 32, 4, tone(r, 0.4), { z: 12 });
  }
}
function compass(c, x) {                                                       // a brass one on a stone stand. Its needle is drawn by the game
  c.block(x - 34, F - 14, 68, 14, STEEL, 3, { z: 20, edge: 3 }); c.poly([[x - 16, F - 14], [x + 16, F - 14], [x + 11, F - 84], [x - 11, F - 84]], (i, j, u) => tone(STEEL, 4.4 - u * 2.8), { z: 18 });
  c.disc(x, F - 112, 38, 38, (i, j) => tone(GOLD, 2.4 - (i * 0.4 + j) / 38 * 2), { z: 24 }); c.disc(x, F - 112, 31, 31, (i, j, d) => mix(hex("d8d2f0"), hex("7a76b8"), d), { z: 18, glow: 0.25 });
  for (let k = 0; k < 16; k++) { const a = k / 8 * Math.PI, big = k % 4 === 0; c.line(x + Math.sin(a) * (big ? 23 : 26), F - 112 - Math.cos(a) * (big ? 23 : 26), x + Math.sin(a) * 29, F - 112 - Math.cos(a) * 29, INK, big ? 3 : 1, { z: 18 }); } write(c, x + 1, F - 132, "N", R.red[2], 1, { centre: true });
}
function bench(c, x) { c.block(x - 62, F - 42, 124, 9, STEEL, 4.4, { z: 22, edge: 3 }); for (const s of [-46, 40]) c.block(x + s, F - 34, 9, 34, STEEL, 2.6, { z: 16, edge: 2 }); c.block(x - 62, F - 18, 124, 5, STEEL, 2.4, { z: 14, edge: 1 }); }
function safety(c, x, y) {                                                     // the board that stopped being updated
  c.block(x - 78, y, 156, 112, GOLD, 1.6, { z: 16, edge: 4 }); c.rect(x - 70, y + 8, 140, 96, hex("241a4c"), { z: 14 }); write(c, x, y + 18, "SAFETY FIRST", GOLD[4], 1, { centre: true, glow: 0.4 });
  for (let k = 0; k < 4; k++) { c.block(x - 58 + k * 30, y + 34, 26, 34, BLACK, 2, { z: 18, edge: 2 }); write(c, x - 45 + k * 30, y + 41, "2914"[k], R.paper[3], 3, { centre: true, glow: 0.3 }); } write(c, x, y + 78, "DAYS WITHOUT", GOLD[4], 1, { centre: true }); write(c, x, y + 90, "AN ACCIDENT", GOLD[4], 1, { centre: true });
}
function office(c) {                                                           // the checkpoint, where visitors were counted in
  const a = 900, b = 1650, top = 150; board(c, a, top, b - a, F - top, { seed: 5, base: 1.8 });
  for (const x of [a, b - 30]) post(c, x, top, 30, F - top); lip(c, a - 24, top - 16, b - a + 48, 22, STEEL, 4); for (let x = a; x < b; x += 58) c.block(x, top - 34, 40, 20, STEEL, 2.6, { z: 12, edge: 3 }); plate(c, 1275, 184, "VISITORS", { w: 190 });
  c.rect(1100, 196, 60, 6, TRACE[4], { z: 16, glow: 0.9 }); c.rect(1390, 196, 60, 6, TRACE[4], { z: 16, glow: 0.9 });
  safety(c, 1024, 300); monitor(c, 1130, 264, 300, 172); monitor(c, 1466, 252, 128, 84); monitor(c, 1466, 368, 128, 84);
  // the desk under the screens
  c.block(1100, F - 92, 510, 14, STEEL, 4.6, { z: 26, edge: 3 }); c.block(1112, F - 78, 486, 78, STEEL, 2.2, { z: 18, edge: 4 }); for (let k = 0; k < 6; k++) { c.block(1126 + k * 78, F - 66, 66, 52, STEEL, 2.8, { z: 20, edge: 2 }); for (let j = 0; j < 3; j++) c.rect(1136 + k * 78, F - 56 + j * 12, 46, 3, BLACK[1], { z: 18 }); }
  for (let k = 0; k < 26; k++) { const x = 1124 + k * 18; if (noise(k, 4) > 0.35) c.block(x, F - 97, 9, 6, k % 5 ? VIOLET : R.red, 3.6, { z: 28, edge: 1 }); if (noise(k, 9) > 0.8) c.rect(x + 2, F - 95, 4, 2, TRACE[4], { z: 30, glow: 1 }); }
  c.block(1556, F - 112, 18, 20, R.red, 3, { z: 30, edge: 2 }); c.disc(1577, F - 102, 5, 5, (i, j, d) => (d > 0.4 ? R.red[2] : null), { z: 30 });                    // a mug
  c.block(918, F - 120, 150, 12, STEEL, 4, { z: 22, edge: 3 }); for (const x of [930, 1046]) c.block(x, F - 108, 10, 108, STEEL, 2.6, { z: 16, edge: 2 }); for (const [x, r] of [[936, R.cloth], [962, R.brass], [988, R.wall]]) { c.block(x, F - 146, 22, 26, r, 3, { z: 24, edge: 2, round: 4 }); c.block(x + 4, F - 152, 14, 8, r, 2, { z: 22, edge: 1 }); }   // lost property
}
function tower(c) {                                                            // the foot of the Signal Tower
  const a = 2310; board(c, a, 0, ROOM_W - a, F, { seed: 12, base: 1.6, ramp: VIOLET, live: 0.1 }); for (const x of [a, 2550, ROOM_W - 30]) post(c, x, 0, 32, F); for (const y of [120, 300]) { lip(c, a - 10, y, ROOM_W - a + 10, 20, STEEL, 3.6); }
  chip(c, 2390, 176, 120, 62, "AETHER-1"); chip(c, 2610, 196, 110, 48, "SIGNAL"); c.block(2378, 350, 130, 160, STEEL, 2.4, { z: 16, edge: 4 }); for (let k = 0; k < 3; k++) { c.block(2392, 364 + k * 47, 102, 38, BLACK, 2, { z: 12, edge: 2 }); for (let q = 0; q < 5; q++) c.ball(2406 + q * 18, 383 + k * 47, 5, GLASS, 0.8, { z: 16 }); }   // a panel of dead lamps
  for (let k = 0; k < 4; k++) c.tube(2424 + k * 14, 510, 2424 + k * 14, F - 6, 4, 4, k % 2 ? VIOLET : BLACK, 3, { z: 12 });
  gate(c, 2690, "SIGNAL TOWER");
}
export function room() {
  tall(800); const c = new Canvas(ROOM_W, ROOM_H);
  wall(c, 0, 0, 190, F, { seed: 61, bw: 52, bh: 26, base: 1.6 }); c.block(168, 0, 26, F, STONE, 2.4, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 206, 16, STONE, 3); gate(c, 94, "ENERGY CORE");      // the city's last wall
  pylon(c, 560, 150, [0, 92]); pylon(c, 1960, 120, [0, 92]);
  // cables from the city to the Engine. Two of them have torn free.
  for (const [k, y] of [[0, 212], [1, 304]]) for (const s of [-66, 66]) { const d = s * 0.12; wire(c, 180, y - 40 + d, 560 + s, y + 24, 34, k ? VIOLET : BLACK, 6); wire(c, 560 + s, y + 24, 1960 + s, y - 6, k ? 40 : 58, k ? VIOLET : BLACK, 6); if (!(k && s > 0)) wire(c, 1960 + s, y - 6, 2330, y - 30 + d, 30, k ? VIOLET : BLACK, 6); }
  office(c); rail(c, 200, 892); rail(c, 1690, 2300);
  let px = 2026, py = 312; for (let k = 1; k <= 18; k++) { const x = 2026 + Math.sin(k * 0.3) * 16 + k * 2.4, y = 312 + k * 9; c.tube(px, py, x, y, 3, 3, VIOLET, 3, { z: 9 }); px = x; py = y; } for (const q of [-4, 0, 4]) c.line(px, py, px + q, py + 12, GOLD[4], 2, { z: 10 });
  tower(c); umbrellas(c, 270); compass(c, 420); bench(c, 1790);
  deck(c, 0, ROOM_W, 8);
  return c;
}
const needle = () => make(56, 12, (c) => { c.poly([[1, 5.5], [28, 1], [28, 10]], R.paper[3], { z: 8 }); c.poly([[55, 5.5], [28, 1], [28, 10]], R.red[3], { z: 8 }); c.ball(28, 5.5, 4, GOLD, 3, { z: 14 }); });
// Small steel things that circle the bent air.
const bits = [() => make(22, 22, (c) => { c.poly([[6, 1], [16, 1], [21, 10], [16, 20], [6, 20], [1, 10]], (i, j) => tone(STEEL, 4.6 - (i + j) / 14), { z: 8 }); c.disc(11, 10.5, 5, 5, null); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j < 22) c.a[(10 + j) * 22 + 11 + i] = 0; }),
  () => make(12, 34, (c) => { c.block(1, 0, 10, 8, STEEL, 4.4, { z: 10, edge: 2 }); c.block(4, 8, 5, 24, STEEL, 3.6, { z: 8, edge: 1 }); for (let j = 10; j < 31; j += 3) c.rect(3, j, 7, 1, STEEL[2], { z: 7 }); }),
  () => make(44, 16, (c) => { c.tube(12, 8, 36, 8, 2.4, 2.4, STEEL, 4, { z: 8 }); c.disc(9, 8, 8, 7, (i, j, d) => (d > 0.35 ? tone(STEEL, 4 - j / 6) : null), { z: 10 }); c.block(30, 9, 4, 6, STEEL, 4, { edge: 1 }); c.block(36, 9, 4, 5, STEEL, 4, { edge: 1 }); })];
// A pocket tape machine. Its two reels are separate pictures, so they can turn.
const tape = () => make(64, 46, (c) => { c.block(4, 10, 56, 34, VIOLET, 3, { z: 20, edge: 4, round: 4 }); c.block(18, 2, 28, 7, STEEL, 4, { z: 14, edge: 2 }); c.rect(10, 15, 44, 19, BLACK[1], { z: 12, round: 3 }); for (const x of [22, 42]) c.disc(x, 24, 8, 8, BLACK[3], { z: 14 }); for (let k = 0; k < 4; k++) c.block(12 + k * 9, 36, 7, 5, k ? STEEL : R.red, 4, { z: 26, edge: 1 }); c.disc(53, 38, 2, 2, hex("d6b8ff"), { z: 26, glow: 1 }); c.outline(INK); });
const reel = () => make(14, 14, (c) => { c.disc(6.5, 6.5, 6.5, 6.5, (i, j, d) => (d > 0.6 || Math.abs(i) < 1.2 || Math.abs(j) < 1.2 ? STEEL[5] : BLACK[0]), { z: 18 }); });
// The portrait of a voice nobody has a face for: a wave on a small dark screen.
const signalFace = () => make(148, 148, (c) => { c.block(6, 10, 136, 128, STEEL, 2.6, { z: 16, edge: 5, round: 8 }); c.rect(18, 22, 112, 92, (i, j) => (i % 16 === 0 || j % 16 === 0 ? hex("1c2468") : hex("0a0e34")), { round: 4 }); let y = 68; for (let i = 0; i < 112; i++) { const k = Math.sin(i / 112 * Math.PI), n = 68 + (Math.sin(i * 0.42) * 22 + Math.sin(i * 1.13) * 12) * k * (0.5 + noise(i >> 3, 4)); c.line(18 + i, y, 19 + i, n, hex("d6b8ff"), 3); y = n; } for (let j = 22; j < 114; j += 4) c.rect(18, j, 112, 1, hex("0a0e34"), { a: 0.5 }); for (let k = 0; k < 5; k++) c.ball(34 + k * 20, 126, 5, k ? STEEL : R.red, 4, { z: 20 }); c.outline(INK); });
export function all() {
  const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0));
  return { rim_left: cut(0, 1400), rim_right: cut(1400, 1400), late_big: glass(300, 172), late_small: glass(128, 84), compass_needle: needle(), metal1: bits[0](), metal2: bits[1](), metal3: bits[2](), bolt1: bolt(240, 430, 4), bolt2: bolt(200, 360, 9), bolt3: bolt(280, 300, 17), charge_light: charge(), near_wires: nearCables(), tape: tape(), reel: reel(), ui_signal: signalFace() };
}
