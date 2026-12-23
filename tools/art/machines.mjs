// Machines that more than one room of Chapter 2 uses: the magnetic rail and
// its carts, winches, gates that wait for a switch, boards and speed signs.
import { Canvas, hex, mix, tone, noise, clamp, dither, ramp } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, IRON, GOLD, F, Y, make } from "./aether.mjs";
export const VIOLET = ramp("33205c", "5d3aa0", "9468dc", "c9a4ff", "f3e4ff");

// The rail has a hill at 45 degrees and then a level track. Its corner is
// rounded the same way as in rig/rail.lua, so carts sit on it exactly.
export function railPath(o) {                                                  // foot, y and scale are in the game's units
  const raw = (s) => (s < 0 ? [o.foot + s * Math.SQRT1_2 * o.scale, o.y - s * Math.SQRT1_2 * o.scale] : [o.foot + s * o.scale, o.y]), r = o.round ?? 1.6;
  return (s) => { let x = 0, y = 0; for (let k = 0; k <= 8; k++) { const p = raw(s - r + k * r / 4); x += p[0] / 9; y += p[1] / 9; } const a = raw(s - r), b = raw(s + r); return [x * 2, Y(y), Math.atan2(Y(b[1]) - Y(a[1]), (b[0] - a[0]) * 2)]; };
}
export function trestle(c, o) {                                                // what holds the hill up
  const at = railPath(o), long = o.height / Math.SQRT1_2, gap = o.gap || 4; let last;
  for (let s = -long; s < 0.5; s += gap) { const [x, y] = at(s); if (F - y < 30) break;
    c.tube(x, y, x, F - 4, 5, 6, IRON, 2.4, { z: 9 }); c.block(x - 12, F - 12, 24, 14, STONE, 3, { z: 12, edge: 2 });
    if (last) { for (let j = F - 14; j - 74 > y - 40; j -= 74) { const t = Math.max(j - 74, last[1] + 12, 0); c.line(last[0], j, x, Math.max(j - 74, y + 4), IRON[2], 3, { z: 7 }); if (j - 74 > last[1]) c.line(last[0], j - 74, x, j, IRON[2], 3, { z: 7 }); if (j - 74 > y) c.block(last[0], j - 78, x - last[0], 6, IRON, 2, { z: 8, edge: 1 }); } }
    last = [x, y]; }
}
export function rail(c, o) {
  const at = railPath(o), from = -o.height / Math.SQRT1_2 - 0.6, to = o.track;
  for (let s = 0.6; s < to; s += 3.2) { const [x] = at(s); c.block(x - 5, Y(o.y), 10, F - Y(o.y), IRON, 2, { z: 8, edge: 2 }); }
  for (let s = from; s < to; s += 0.05) { const [x, y, a] = at(s), nx = -Math.sin(a), ny = Math.cos(a);
    for (let k = 0; k < 13; k++) c.disc(x + nx * k, y + ny * k, 1.4, 1.4, k < 2 ? mix(VIOLET[3], VIOLET[4], noise(Math.round(s * 4), 2)) : tone(IRON, k < 5 ? 5 : k > 10 ? 1.4 : 3), { z: 12 + (k < 5 ? 4 : 0), glow: k < 2 ? 0.75 : 0 }); }
  for (let s = from + 0.5; s < to; s += 1.4) { const [x, y, a] = at(s), nx = -Math.sin(a), ny = Math.cos(a), tx = Math.cos(a), ty = Math.sin(a); for (let q = -4; q <= 4; q++) for (let k = 2; k < 16; k++) c.disc(x + tx * q + nx * k, y + ty * q + ny * k, 1, 1, tone(GOLD, q < -2 ? 4 : q > 2 ? 1 : (q & 1 ? 3 : 2)), { z: 20 }); }
}
export function heightMarks(c, o, every, big) {                                // how high each part of the hill is
  const at = railPath(o); for (let h = every; h <= o.height; h += every) { const [x, y] = at(-h / Math.SQRT1_2), w = h > 9 ? 40 : 30; c.line(x - 8, y + 10, x - 24, y + 26, GOLD[3], 2, { z: 18 }); c.block(x - 24 - w, y + 18, w, 22, GOLD, 1, { z: 20, edge: 2, round: 3 }); write(c, x - 24 - w / 2, y + 22, String(h), GOLD[5], 2, { centre: true, z: 22, glow: 0.5 }); }
}
const crate = (c, x, y) => { c.block(x, y, 26, 24, R.wood, 3.4, { z: 18, edge: 3 }); c.line(x + 4, y + 4, x + 21, y + 19, R.wood[1], 2, { z: 20 }); c.line(x + 21, y + 4, x + 4, y + 19, R.wood[1], 2, { z: 20 }); write(c, x + 13, y + 9, "40", GOLD[5], 1, { centre: true, z: 24 }); };
// A small cart with a surprisingly friendly front. "load" is how many crates.
export const cart = (load) => make(76, 84, (c) => {
  if (load > 0) crate(c, load > 1 ? 10 : 25, 17); if (load > 1) crate(c, 40, 17); if (load > 0) { c.line(8, 46, 38, 13, R.rope?.[3] || GOLD[2], 2, { z: 26 }); c.line(38, 13, 68, 46, GOLD[2], 2, { z: 26 }); }
  c.poly([[3, 44], [73, 44], [66, 74], [10, 74]], (x, y, u) => tone(R.red, 3.6 - u * 1.5 - (y - 44) / 22 + dither(x, y) * 0.4), { z: 20 }); c.block(0, 40, 76, 8, R.red, 3.4, { z: 26, edge: 2, round: 3 }); for (const x of [6, 38, 69]) c.ball(x, 44, 2, GOLD, 4, { z: 30 });
  for (const x of [26, 50]) { c.disc(x, 57, 7, 7, (i, j) => tone(IRON, 4 - (i + j) / 7), { z: 28 }); c.disc(x, 57, 5, 5, hex("fff3c4"), { z: 26, glow: 0.8 }); c.disc(x + 1, 58, 2, 2, INK, { z: 27 }); } c.line(30, 67, 34, 69, INK, 2, { z: 27 }); c.line(34, 69, 42, 69, INK, 2, { z: 27 }); c.line(42, 69, 46, 67, INK, 2, { z: 27 });
  for (const x of [8, 52]) { c.block(x, 73, 17, 7, IRON, 3, { z: 24, edge: 2 }); c.rect(x + 2, 80, 13, 2, VIOLET[4], { glow: 1 }); } c.outline(INK);
});
export const winch = () => make(92, 104, (c) => {                              // the wheel is a separate picture, so it can turn
  c.poly([[26, 40], [66, 40], [78, 104], [14, 104]], (x, y, u) => tone(IRON, 4.2 - u * 2.6), { z: 12 }); c.block(8, 92, 76, 12, IRON, 3, { z: 16, edge: 3 }); c.block(18, 58, 56, 8, GOLD, 2, { z: 18, edge: 2 }); c.tube(46, 22, 46, 46, 15, 15, R.rust, 2.4, { z: 14 }); for (let y = 12; y < 46; y += 5) c.line(32, y, 60, y + 1, GOLD[3], 2, { z: 26 });
  c.rect(37, 74, 18, 10, INK, { z: 12 }); c.rect(39, 76, 14, 6, hex("ffd98c"), { glow: 0.9 }); c.outline(INK);
});
export const winchWheel = () => make(72, 72, (c) => { const m = 35.5; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; c.tube(m, m, m + Math.cos(a) * 27, m + Math.sin(a) * 27, 3, 2.4, GOLD, 2.6, { z: 12 }); c.tube(m + Math.cos(a) * 30, m + Math.sin(a) * 30, m + Math.cos(a) * 35, m + Math.sin(a) * 35, 2.6, 2.6, R.wood, 3, { z: 14 }); } c.disc(m, m, 30, 30, (i, j, d) => (d > 0.74 ? tone(GOLD, 3 - (i + j) / 24) : null), { z: 18 }); c.ball(m, m, 9, IRON, 3, { z: 20 }); c.disc(m, m, 5, 5, R.cyan[3], { z: 28, glow: 1 }); c.disc(m, m, 2.4, 2.4, R.cyan[4], { z: 28, glow: 1 }); });
export const topPulley = () => make(64, 74, (c) => { c.tube(32, 24, 32, 72, 5, 6, IRON, 3, { z: 8 }); c.disc(32, 24, 22, 22, (i, j, d) => tone(IRON, d > 0.72 ? 4.6 - (i + j) / 22 : 2), { z: 14 }); c.disc(32, 24, 5, 5, GOLD[3], { z: 20 }); c.outline(INK); });
export const slate = (w = 260, h = 170) => make(w, h, (c) => { c.block(0, 0, w, h, R.wood, 3, { z: 14, edge: 4 }); c.rect(10, 10, w - 20, h - 26, (i, j) => tone(R.board, 1.4 + noise(i >> 3, j >> 2, 6) * 0.7 + (noise(i >> 5, j >> 5, 2) > 0.6 ? 0.5 : 0) + dither(i, j) * 0.3), { z: 8 }); c.block(20, h - 15, w - 40, 8, R.wood, 4.4, { z: 22, edge: 2 }); for (const [x, col] of [[34, "fff8e8"], [54, "ffe27a"], [w - 60, "ff8f7a"]]) c.rect(x, h - 18, 12, 4, hex(col), { z: 24 }); });
export const speedSign = () => make(196, 92, (c) => { for (const x of [36, 154]) c.tube(x, 0, x, 14, 2.4, 2.4, IRON, 2, { z: 6 }); c.block(0, 10, 196, 82, IRON, 3, { z: 16, edge: 4, round: 5 }); c.rect(9, 19, 178, 64, (i, j) => tone(R.board, 0.6 + (j % 4 < 1 ? 0.6 : 0)), { z: 8 }); for (const [x, y] of [[5, 15], [191, 15], [5, 87], [191, 87]]) c.ball(x, y, 2, GOLD, 3, { z: 24 }); });
export const paddle = () => make(28, 92, (c) => { c.tube(14, 82, 14, 30, 4, 4, IRON, 4, { z: 12 }); c.block(2, 2, 24, 40, R.red, 3, { z: 18, edge: 3, round: 4 }); for (const y of [8, 20, 32]) c.rect(5, y, 18, 5, R.paper[3], { z: 20 }); c.ball(14, 82, 7, GOLD, 3, { z: 20 }); c.outline(INK); });
export const bigGate = () => make(64, 300, (c) => { for (let x = 6; x < 64; x += 13) c.tube(x, 8, x, 282, 3.6, 3.6, IRON, 3.4, { z: 14 }); for (const x of [6, 19, 32, 45, 58]) c.poly([[x - 5, 280], [x + 5, 280], [x, 299]], GOLD[2], { z: 14 }); for (let y = 20; y < 280; y += 62) { c.block(0, y, 64, 14, IRON, 3.6, { z: 22, edge: 3 }); for (let x = 6; x < 64; x += 13) c.ball(x, y + 7, 2.4, GOLD, 3, { z: 28 }); } c.block(8, 138, 48, 40, GOLD, 1.6, { z: 26, edge: 4, round: 5 }); c.line(32, 147, 32, 168, GOLD[5], 4, { z: 30 }); c.line(24, 157, 32, 147, GOLD[5], 4, { z: 30 }); c.line(40, 157, 32, 147, GOLD[5], 4, { z: 30 }); c.outline(INK); });
export const bumper = () => make(44, 68, (c) => { c.block(26, 0, 18, 68, IRON, 3, { z: 14, edge: 3 }); for (let k = 0; k < 5; k++) c.line(10 + k * 4, 20, 12 + k * 4, 44, GOLD[k % 2 ? 4 : 2], 3, { z: 16 }); c.block(0, 12, 9, 40, R.red, 3, { z: 20, edge: 2, round: 3 }); c.outline(INK); });
export const dot = () => make(8, 8, (c) => c.rect(0, 0, 8, 8, [255, 255, 255]));
export const cable = () => make(64, 6, (c) => { for (let x = 0; x < 64; x++) for (let y = 0; y < 6; y++) c.dot(x, y, tone(IRON, 5 - y * 0.7 - ((x + y * 2) % 8 < 2 ? 1.5 : 0)), 6); });
export function all() { return { cart0: cart(0), cart1: cart(1), cart2: cart(2), winch: winch(), winch_wheel: winchWheel(), top_pulley: topPulley(), slate: slate(), slate_wide: slate(312, 170), speed_sign: speedSign(), paddle: paddle(), big_gate: bigGate(), bumper: bumper(), dot_white: dot(), wire_rope: cable() }; }
