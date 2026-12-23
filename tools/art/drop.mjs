// The old lift shaft, where Dr Cole dropped things down two glass tubes.
// Positions are in game units; one unit is two pixels. A tube is 30 metres
// tall, and 7 units are a metre.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK, tiles, stains, floor, pipe, beam, door, lampBar, rivets, plant, poster, vent, shelf } from "./parts.mjs";
import { write } from "./letters.mjs";
const STEEL = ramp("15183a", "23295a", "36407c", "4e5c9e", "7282c0", "9fafe2", "dbe6ff");
const DEEP = ramp("080a1c", "0e1130", "161a44", "212860", "303a7e", "4a58a4");
const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
export const ROOM_W = 1960, ROOM_H = 800, Y = (u) => 760 - u * 2, F = Y(64), VAULT = 1520;

export function room() {
  const c = new Canvas(ROOM_W, ROOM_H);
  tiles(c, 0, 0, 500, F, { seed: 5, tw: 40, th: 40, broken: 0.72 }); tiles(c, 1290, 0, ROOM_W - 1290, F, { seed: 8, tw: 40, th: 40, broken: 0.75 });
  stains(c, 0, 10, 480, F - 170, 14, 6); stains(c, 1300, 10, 640, F - 170, 12, 9);
  // --- the shaft: deep, dark, and open at the top
  c.rect(480, 0, 830, F, (x, y) => {
    const rail = x % 208, rib = (y + 60) % 150, d = Math.abs(x - 415) / 415, t = 1.7 - d * 0.9 + (smooth(x, y, 60, 12) - 0.5) * 1.8 + (rib < 5 ? 1.9 : rib < 9 ? -1.4 : 0) + (rail < 3 ? 0.9 : 0) + (F - y) / F * -0.9;
    return tone(DEEP, t + dither(x, y) * 0.5);
  }, { z: 1 });
  c.poly([[800, 0], [1000, 0], [1160, F], [660, F]], (x, y) => null);
  for (let y = 0; y < F; y++) { const w = 90 + y * 0.42; for (let x = -w; x < w; x++) { const v = (1 - Math.abs(x) / w) * (0.34 - y / F * 0.16); if (v > 0.03) c.dot(895 + x, y, mix(c.at(Math.round(895 + x), y) ?? DEEP[1], [150, 140, 240], Math.round((v + dither(x, y) * 0.05) * 14) / 14 * 0.8), 1); } }   // evening light from above
  for (const x of [566, 1214]) { c.block(x, 0, 16, F, STEEL, 2, { z: 10, edge: 3 }); for (let y = 20; y < F; y += 60) c.block(x - 6, y, 28, 14, STEEL, 3, { z: 13, edge: 2 }); }
  for (const [x0, y0, x1, y1, sag] of [[640, -10, 690, 250, 10], [1130, -10, 1090, 180, 14], [990, -10, 1010, 96, 4]]) c.cable(x0, y0, x1, y1, sag, R.dark, 6, { base: 3 });
  c.block(866, -4, 60, 24, R.rust, 3, { z: 16, edge: 3 }); c.disc(896, 34, 24, 24, STEEL[1], { z: 12 }); c.disc(896, 34, 19, 19, (i, j) => tone(STEEL, 3 - j / 9), { z: 14 }); c.ball(896, 34, 6, STEEL, 4, { z: 18 }); c.cable(918, 40, 932, 108, 6, R.dark, 5, { base: 4 });   // the pulley, and what is left of the cable
  // --- frames where the walls end
  for (const x of [470, 1286]) c.block(x, 0, 30, F, STEEL, 3, { z: 18, edge: 5 }); for (const x of [485, 1301]) for (let y = 24; y < F; y += 48) c.ball(x, y, 3, STEEL, 5, { z: 22 });
  for (const [x, w] of [[0, 470], [1316, ROOM_W - 1316]]) { c.rect(x, F - 96, w, 96, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0)), { z: 5 }); }
  pipe(c, 0, 96, 470, 96, 11, R.rust, 130); pipe(c, 0, 128, 470, 128, 6, R.metal, 100); pipe(c, 1316, 110, ROOM_W, 110, 9, R.rust, 150);
  door(c, 52, F, 84, 178); lampBar(c, 70, F - 206, 48); write(c, 94, F - 226, "LABORATORY", R.paper[2], 1, { centre: true });
  // --- Dr Cole's corner: notes, a shelf, a stool with a mug
  shelf(c, 190, F - 190, 130, 14); poster(c, 206, F - 172, 52, 70, 3); poster(c, 268, F - 166, 44, 62, 5); poster(c, 336, F - 214, 72, 104, 1);
  c.rect(180, F - 86, 150, 8, (i, j) => tone(R.wood, 5 - j / 2), { z: 14 }); for (const x of [190, 314]) c.rect(x, F - 78, 8, 78, R.wood[2], { z: 9 }); c.block(204, F - 116, 40, 30, R.metal, 2, { z: 12, edge: 2 }); c.rect(209, F - 111, 30, 20, (i, j) => (j === 15 - Math.round(Math.sqrt(i) * 2) ? R.cyan[4] : R.cyan[0]), { z: 12, glow: 0.8 });
  for (let k = 0; k < 6; k++) c.rect(256 + k * 3, F - 92 - k * 2, 46 - k * 4, 3, R.paper[k % 3 + 1], { z: 15 }); plant(c, 440, F, 1.1, 8);
  // --- the chalkboard between the tubes
  c.block(706, F - 440, 348, 212, R.wood, 3, { z: 16, edge: 4 }); c.rect(718, F - 428, 324, 188, (i, j) => tone(R.board, 1.6 + (smooth(i, j * 1.6, 40, 5) - 0.5) * 1.6 + dither(i, j) * 0.4), { z: 10 }); c.rect(724, F - 236, 312, 7, (i, j) => tone(R.wood, 5 - j / 2), { z: 22 }); c.rect(760, F - 240, 20, 5, R.paper[4], { z: 24 }); c.rect(790, F - 240, 12, 5, hex("ffb27a"), { z: 24 });
  for (const x of [740, 1020]) c.line(x, F - 440, x, 0, STEEL[2], 3, { z: 8 });
  // --- the vault door's frame, set in the wall. Behind it, a green light.
  c.disc(VAULT, F - 128, 148, 148, (i, j) => tone(STEEL, 3 - j / 90), { z: 14 }); c.rect(VAULT - 132, F - 40, 264, 40, STEEL[2], { z: 10 });
  c.disc(VAULT, F - 128, 116, 116, (i, j) => mix(hex("0c1a2c"), hex("2f8f6a"), clamp(0.55 - Math.hypot(i, j * 0.8) / 190 + dither(i, j) * 0.05)), { z: 1 }); c.rect(VAULT - 62, F - 34, 124, 34, (i, j) => mix(hex("0c1a2c"), hex("2f8f6a"), 0.2 + dither(i, j) * 0.1), { z: 1 });
  for (let k = 0; k < 3; k++) c.rect(VAULT - 62 - k * 6, F - 12 + k * 4, 124 + k * 12, 4, STEEL[4 - k], { z: 8 + k });
  c.block(VAULT - 74, F - 318, 148, 28, STEEL, 2, { z: 14, edge: 3 }); write(c, VAULT, F - 310, "TRANSIT", R.paper[3], 2, { centre: true });
  vent(c, 1340, F - 390, 90, 60); plant(c, 1880, F, 1.4, 5); poster(c, 1740, F - 240, 88, 124, 2); lampBar(c, 1760, F - 266, 48);
  floor(c, 0, F, ROOM_W, ROOM_H - F, 4); for (const [a, b] of [[640, 40], [1000, 40]]) for (let i = 0; i < 120; i++) for (let j = 0; j < 9; j++) c.dot(a + i, F + 2 + j, (i + j) % 16 < 8 ? R.brass[4] : R.dark[1], 8);
  return c;
}
// A glass tube, back and front, with a mark for every 5 metres.
export const TUBE_W = 108, TUBE_H = 548;
export const tubeBack = () => make(TUBE_W, TUBE_H, (c) => {
  c.rect(16, 16, 76, 516, (i, j) => tone(DEEP, 1.4 + Math.abs(i - 38) / 26 + ((j % 14) < 1 ? 0.5 : 0)), { z: 1 });
  for (let m = 0; m <= 30; m += 5) { const y = 516 - m * 14; c.rect(18, y, 72, 2, m % 10 ? DEEP[4] : DEEP[5], { z: 2 }); }
  c.block(4, 0, 100, 20, R.rust, 3, { z: 18, edge: 3, round: 4 }); c.block(0, 518, 108, 30, STEEL, 3, { z: 20, edge: 4, round: 4 }); rivets(c, 12, 532, 84, 0, 21, STEEL);
});
export const tubeFront = () => make(TUBE_W, TUBE_H, (c) => {
  for (let j = 18; j < 520; j++) for (const [x, w, a] of [[16, 3, 0.75], [89, 3, 0.55], [24, 8, 0.22], [36, 3, 0.14], [80, 4, 0.12]]) for (let i = 0; i < w; i++) c.dot(x + i, j, [170, 214, 255], 0, 0, a * (0.85 + 0.15 * Math.sin(j / 60)));
  for (const y of [170, 320]) { c.rect(12, y, 84, 10, (i, j) => [...tone(STEEL, 4 - j * 0.4)], { z: 20 }); }
});
export const marks = () => make(44, 460, (c) => { for (let m = 5; m <= 30; m += 5) { const y = 440 - m * 14; write(c, 34 - (m > 9 ? 22 : 11), y - 7, String(m), hex("cfe0ff"), 2, { glow: 0.5 }); c.rect(36, y, 8, 2, hex("cfe0ff"), { glow: 0.5 }); } });
export const marksRight = () => make(44, 460, (c) => { for (let m = 5; m <= 30; m += 5) { const y = 440 - m * 14; write(c, 11, y - 7, String(m), hex("cfe0ff"), 2, { glow: 0.5 }); c.rect(0, y, 8, 2, hex("cfe0ff"), { glow: 0.5 }); } });
export const plate = () => make(76, 22, (c) => { c.block(8, 10, 60, 12, STEEL, 2, { z: 12, edge: 2 }); c.block(0, 0, 76, 12, R.brass, 3, { z: 16, edge: 3, round: 4 }); });
export const hook = () => make(24, 34, (c) => { c.rect(11, 0, 3, 14, R.metal[4], { z: 8 }); c.block(5, 12, 14, 8, R.red, 3, { z: 12, edge: 2 }); for (const s of [-1, 1]) c.line(12 + s * 4, 20, 12 + s * 7, 31, R.metal[5], 3, { z: 10 }); });
export const paper = () => make(40, 40, (c) => { const q = random(3); for (let k = 0; k < 26; k++) { const a = q(6.28), r = q(9); c.poly([[20 + Math.cos(a) * r, 20 + Math.sin(a) * r], [20 + Math.cos(a + 1.2) * 15, 20 + Math.sin(a + 1.2) * 15], [20 + Math.cos(a + 2.1) * 14, 20 + Math.sin(a + 2.1) * 14]], tone(R.paper, 1.6 + q(3)), { z: 8 + q(6) }); } c.outline(INK); });
export const tin = () => make(40, 44, (c) => { c.rect(7, 6, 26, 34, (i, j) => tone(R.metal, 5.4 - Math.abs(i - 7) / 4), { z: 10 }); c.rect(7, 14, 26, 18, (i, j) => tone(R.red, 4 - Math.abs(i - 7) / 7), { z: 11 }); c.rect(12, 20, 16, 5, R.paper[4], { z: 11 }); c.disc(20, 7, 13, 4, R.metal[2], { z: 12 }); c.disc(20, 7, 10, 2.6, R.dark[0], { z: 8 }); c.line(30, 4, 36, 1, R.metal[5], 3, { z: 12 }); c.outline(INK); });
export const steel = () => make(48, 48, (c) => { c.block(6, 10, 36, 34, STEEL, 3, { z: 16, edge: 4 }); write(c, 24, 21, "20", STEEL[6], 2, { centre: true }); c.line(18, 10, 18, 4, STEEL[5], 3); c.line(30, 10, 30, 4, STEEL[5], 3); c.line(18, 4, 30, 4, STEEL[6], 3); c.outline(INK); });
export const post = () => make(56, 100, (c) => { c.block(14, 30, 28, 70, STEEL, 2, { z: 14, edge: 3 }); c.block(6, 88, 44, 12, STEEL, 3, { z: 18, edge: 3 }); c.block(8, 6, 40, 34, R.rust, 3, { z: 18, edge: 3, round: 6 }); c.ball(28, 22, 6, STEEL, 4, { z: 24 }); });
export const bench = () => make(190, 88, (c) => { c.block(0, 14, 190, 74, STEEL, 2, { z: 14, edge: 4, round: 4 }); c.block(6, 4, 178, 14, R.rust, 3, { z: 20, edge: 3 }); write(c, 50, 66, "AIR", R.paper[3], 2, { centre: true }); write(c, 142, 70, "DROP", R.paper[3], 1, { centre: true }); rivets(c, 10, 80, 170, 0, 42, STEEL); c.rect(118, 24, 48, 40, R.dark[1], { z: 8, round: 4 }); });
export const valve = () => make(56, 56, (c) => { const m = 27.5; for (let k = 0; k < 400; k++) { const a = k / 400 * 6.283; c.dot(m + Math.cos(a) * 22, m + Math.sin(a) * 22, tone(R.red, 3)); for (let r = 19; r < 26; r += 0.7) c.dot(m + Math.cos(a) * r, m + Math.sin(a) * r, tone(R.red, 4.4 - Math.abs(r - 21) * 0.6 - Math.sin(a) * 0.9), 14); } for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; c.line(m, m, m + Math.cos(a) * 20, m + Math.sin(a) * 20, R.red[3], 5, { z: 12 }); } c.ball(m, m, 7, R.brass, 3, { z: 18 }); });
export const gauge = () => make(52, 52, (c) => { c.disc(25.5, 25.5, 25, 25, (i, j) => tone(R.brass, 3 - j / 14), { z: 16 }); c.disc(25.5, 25.5, 20, 20, hex("e9dcc0"), { z: 10, glow: 0.2 }); for (let k = 0; k < 9; k++) { const a = -2.3 + k / 8 * 4.6; c.line(25.5 + Math.sin(a) * 15, 25.5 - Math.cos(a) * 15, 25.5 + Math.sin(a) * 19, 25.5 - Math.cos(a) * 19, k < 2 ? hex("1f7fc4") : INK, 2, { z: 10 }); } });
export const vaultDoor = () => make(240, 240, (c) => {
  const m = 119.5; c.disc(m, m, 116, 116, (i, j, d) => tone(R.rust, 3.4 - (j * 0.8 + i * 0.4) / 80 + (d > 0.88 ? 1 : 0) + (smooth(i + 200, j + 200, 30, 6) - 0.5) * 1.4), { z: 18 }); c.disc(m, m, 88, 88, (i, j, d) => tone(STEEL, 2.6 - (j * 0.8 + i * 0.4) / 70 + (d > 0.93 ? -1.6 : 0)), { z: 14 });
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; c.ball(m + Math.cos(a) * 102, m + Math.sin(a) * 102, 5, STEEL, 4, { z: 24 }); } for (let k = 0; k < 4; k++) { const a = k / 4 * 6.283 + 0.785; c.tube(m, m, m + Math.cos(a) * 76, m + Math.sin(a) * 76, 9, 7, STEEL, 4, { z: 20 }); } c.ball(m, m, 26, R.brass, 3, { z: 26 }); c.ball(m, m, 12, STEEL, 4, { z: 34 });
});
export const bolt = () => make(84, 34, (c) => { c.block(0, 6, 60, 22, STEEL, 4, { z: 22, edge: 4, round: 4 }); c.block(54, 0, 30, 34, R.brass, 3, { z: 26, edge: 4, round: 4 }); });
export const clockLamp = () => make(16, 16, (c) => { c.disc(7.5, 7.5, 7.5, 7.5, STEEL[1], { z: 14 }); c.disc(7.5, 7.5, 5.4, 5.4, (i, j) => (i + j < -2 ? [255, 255, 255] : [205, 205, 205]), { z: 18, glow: 1 }); });
export const strobe = () => make(36, 8, (c) => { c.rect(0, 2, 36, 4, [190, 230, 255], { glow: 1, a: 0.9, round: 2 }); });

// Small chalk pictures for the board: which weight, and was there any air.
const chalk = (w, h, f) => make(w, h, (c) => f(c, hex("f0ede4")));
export const smallPaper = () => chalk(16, 16, (c, p) => { for (let a = 0; a < 6.2; a += 0.45) c.line(8 + Math.cos(a) * (5 + noise(a * 9, 1) * 2), 8 + Math.sin(a) * 6, 8 + Math.cos(a + 0.6) * 6, 8 + Math.sin(a + 0.6) * (5 + noise(1, a * 9) * 2), p, 1.2); c.line(5, 6, 9, 9, p, 1.2); c.line(9, 9, 11, 5, p, 1.2); });
export const smallTin = () => chalk(16, 16, (c, p) => { for (const [a, b, d, e] of [[3, 3, 3, 13], [12, 3, 12, 13], [3, 13, 12, 13], [3, 3, 12, 3], [3, 7, 12, 7]]) c.line(a, b, d, e, p, 1.4); });
export const smallSteel = () => chalk(16, 16, (c, p) => { c.rect(2, 6, 12, 9, p); c.line(5, 6, 5, 2, p, 1.6); c.line(10, 6, 10, 2, p, 1.6); c.line(5, 2, 10, 2, p, 1.6); });
export const airMark = () => chalk(24, 16, (c) => { for (const y of [4, 8, 12]) for (let x = 2; x < 22; x++) c.dot(x, Math.round(y + Math.sin(x * 0.7 + y) * 1.4), hex("ffcc8c")); });
export const noAirMark = () => chalk(24, 16, (c) => c.line(6, 8, 18, 8, hex("99ebff"), 2));

export function all() { return { drop_room: room(), tube_back: tubeBack(), tube_front: tubeFront(), tube_marks: marks(), tube_marks_r: marksRight(), plate: plate(), hook: hook(), w_paper: paper(), w_tin: tin(), w_steel: steel(), winch_post: post(), drop_bench: bench(), valve: valve(), air_gauge: gauge(), vault: vaultDoor(), bolt: bolt(), clock_lamp: clockLamp(), strobe: strobe(), s_paper: smallPaper(), s_tin: smallTin(), s_steel: smallSteel(), air_mark: airMark(), no_air_mark: noAirMark() }; }
