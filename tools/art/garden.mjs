// The glass garden: a greenhouse that has grown wild, with the city's sky
// behind the glass. Positions are in game units; one unit is two pixels.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK, tiles, stains, floor, pipe, door, lampBar, poster } from "./parts.mjs";
import { write } from "./letters.mjs";
const STEEL = ramp("15183a", "23295a", "36407c", "4e5c9e", "7282c0", "9fafe2", "dbe6ff");
const LEAF = ramp("0a2230", "0f3a40", "15564e", "1f7a5c", "3aa56a", "7ad27c", "cdf59a");
const DEEP = ramp("081626", "0b2432", "103540", "164a4c", "1f6256");
const BARK = ramp("1c1430", "33203e", "523148", "77484e", "a06a58", "c99a76");
const STONE = ramp("171a38", "272c56", "3c4478", "5a659c", "8290c4", "b3c0ea");
const BLOOM = [ramp("7a2a78", "d65bb8", "ff9fdc", "ffe3f6"), ramp("1a6a8c", "35bfe0", "9df2ff", "f0ffff"), ramp("8a5420", "e79a3c", "ffd584", "fff6d6")];
const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
export const ROOM_W = 2580, ROOM_H = 880, Y = (u) => 840 - u * 2, F = Y(64);

// A bush: hundreds of small leaves, darker at the bottom, lit from above.
function bush(c, x, y, rx, ry, seed, o = {}) {
  const q = random(seed), n = Math.round(rx * ry / (o.thin || 16)), leaves = [];
  for (let k = 0; k < n; k++) { const a = q(6.283), r = Math.sqrt(q(1)); leaves.push([Math.cos(a) * r, Math.sin(a) * r]); }
  leaves.sort((a, b) => b[1] - a[1]);
  for (const [i, j] of leaves) {
    const px = x + i * rx, py = y + j * ry, light = 2.4 - j * 1.9 - i * 0.7 + q(-0.8, 0.8) + (o.lift || 0), a = q(6.283), l = o.size || 5;
    c.tube(px, py, px + Math.cos(a) * l, py + Math.abs(Math.sin(a)) * l * 0.7, 2.6, 1.2, o.ramp || LEAF, light, { z: (o.z || 14) + (1 - j) * 3 });
  }
  for (let k = 0; k < (o.flowers || 0); k++) { const a = q(6.283), r = q(0.9), px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r; flower(c, px, py, BLOOM[Math.floor(q(3))], q(2, 3.4)); }
}
function flower(c, x, y, r, s) { for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 + x; c.ball(x + Math.cos(a) * s, y + Math.sin(a) * s, s * 0.8, r, 2, { z: 24, glow: 0.5 }); } c.ball(x, y, s * 0.55, BLOOM[2], 2.6, { z: 26, glow: 0.8 }); }
function vine(c, x, y, len, seed, o = {}) {
  const q = random(seed); let px = x, py = y;
  for (let k = 0; k < len; k += 5) { const nx = x + Math.sin(k * 0.05 + seed) * 5 * (k / len), ny = y + k; c.line(px, py, nx, ny, LEAF[1], 2, { z: 9 }); if (k % 10 < 5 || q(1) > 0.5) { const s = k % 10 < 5 ? 1 : -1; c.tube(nx, ny, nx + s * q(5, 9), ny + q(2, 6), 2.6, 1, o.ramp || LEAF, q(2, 4.6), { z: 12 }); } px = nx; py = ny; }
  if (o.bloom !== undefined) flower(c, px, py + 4, BLOOM[o.bloom], 3);
}
function tree(c, x, y, seed) {
  const q = random(seed);
  for (let k = 0; k < 9; k++) { const s = k % 2 ? 1 : -1, l = 40 + q(70); let px = x + s * 18, py = y - 34 + k * 2; for (let i = 1; i <= 8; i++) { const nx = x + s * (18 + l * i / 8), ny = y - 34 * (1 - i / 8) ** 1.6 + Math.sin(i + k) * 2; c.tube(px, py, nx, ny, 9 - i * 0.8, 8 - i * 0.8, BARK, 2.8, { z: 12 }); px = nx; py = ny; } }
  const limb = (px, py, a, l, w, depth) => {
    for (let i = 0; i < 6; i++) { const t = l / 6, nx = px + Math.sin(a) * t, ny = py - Math.cos(a) * t; c.tube(px, py, nx, ny, w, w * 0.93, BARK, 3 + (i % 2) * 0.3, { z: 10, fold: (u) => (noise(px + u * 9, py, 3) > 0.7 ? -1 : 0) }); px = nx; py = ny; w *= 0.93; a += q(-0.16, 0.16); }
    if (depth) for (const s of [-1, 1]) limb(px, py, a + s * q(0.35, 0.75), l * q(0.6, 0.8), w * 0.72, depth - 1); else ends.push([px, py]);
  };
  const ends = []; limb(x, y - 10, 0.05, 210, 27, 3);
  for (const [px, py] of ends) bush(c, px, py, 74, 46, Math.round(px * 7 + py), { ramp: DEEP, lift: 0.4, thin: 15, size: 6, z: 12 });
  for (const [px, py] of ends) bush(c, px + q(-16, 16), py - 12, 58, 34, Math.round(px + py * 3), { thin: 15, flowers: 3, z: 18 });
}
function planter(c, x, y, w, h, seed) {                                       // a stone box of plants
  for (let k = 0; k < w / 46; k++) bush(c, x + 24 + k * 46, y - h - 14, 34, 24, seed + k, { flowers: 3 });
  c.block(x, y - h, w, h, STONE, 2.4, { z: 20, edge: 4 }); c.block(x - 5, y - h - 8, w + 10, 13, STONE, 3.4, { z: 24, edge: 3 }); for (let i = 24; i < w - 10; i += 48) c.rect(x + i, y - h + 12, 2, h - 14, STONE[1], { z: 14 });
}
// Greenhouse glass, from pixel a to b: thin, tinted, some panes gone.
function glass(c, a, b, seed) {
  const top = 34, low = F - 96;
  for (let y = top; y < low; y++) for (let x = a; x < b; x++) {
    const u = (x - a) % 104, v = (y - top) % 118, bar = u < 7 || v < 6, pane = Math.floor((x - a) / 104) * 13 + Math.floor((y - top) / 118);
    if (bar) { c.dot(x, y, tone(STEEL, u < 2 || v < 2 ? 5 : u < 7 ? 2.6 : 2), 10); continue; }
    const broken = noise(pane, seed) > 0.74, edge = Math.min(u - 7, 103 - u, v - 6, 117 - v) < noise(x >> 3, y >> 3, 5) * 26;
    if (broken && !edge) continue;
    const shine = (u + v) % 90 < 16 || (u + v) % 90 > 78, dirt = clamp((v - 70) / 48) * smooth(x, y, 20, seed);
    c.dot(x, y, mix([92, 150, 200], LEAF[2], dirt), 2, 0, (shine ? 0.3 : 0.13) + dirt * 0.4);
  }
  c.block(a, top - 30, b - a, 32, STEEL, 3, { z: 14, edge: 4 }); for (let x = a + 20; x < b; x += 52) c.ball(x, top - 14, 3, STEEL, 5, { z: 18 });
  // a low wall under the glass
  c.rect(a, low, b - a, F - low, (i, j) => { const row = Math.floor(j / 22), o = (i + row * 34) % 68; return tone(STONE, (j % 22 < 2 || o < 2 ? 1 : 2.3 + (noise((i + row * 34) / 68 | 0, row, 4) - 0.5)) + (smooth(i, j, 30, 7) - 0.5)); }, { z: 5 }); c.block(a, low - 8, b - a, 14, STONE, 4, { z: 12, edge: 3 });
}
function gateWall(c, x) {                                                     // the wall a gate slides up into
  const top = Y(166); c.block(x - 24, 0, 48, top, STEEL, 2.6, { z: 20, edge: 5 }); c.block(x - 36, top - 16, 72, 22, STEEL, 3.6, { z: 24, edge: 4 }); for (let i = -34; i < 34; i++) for (let j = 0; j < 8; j++) c.dot(x + i, top - 8 + j, (i + j + 40) % 16 < 8 ? R.brass[4] : R.dark[1], 26);
  for (const y of [60, 180, 300, 420]) { c.ball(x - 14, y, 3, STEEL, 5, { z: 25 }); c.ball(x + 14, y, 3, STEEL, 5, { z: 25 }); } vine(c, x - 20, 40, 230, x, { bloom: 0 }); vine(c, x + 16, 120, 160, x + 2);
}
function sign(c, x, y, words) { const w = words.length * 12 + 26; c.block(x - w / 2, y, w, 26, STEEL, 2, { z: 15, edge: 3 }); write(c, x, y + 7, words, R.paper[3], 2, { centre: true }); }

export function room() {
  const c = new Canvas(ROOM_W, ROOM_H), a = 356, b = 2300;
  glass(c, a, b, 4);
  // --- plain walls at each end
  for (const [x, w, s] of [[0, a, 5], [b, ROOM_W - b, 9]]) { tiles(c, x, 0, w, F, { seed: s, tw: 40, th: 40, broken: 0.7 }); stains(c, x, 20, w, F - 160, 10, s); c.rect(x, F - 92, w, 92, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0)), { z: 5 }); }
  for (const x of [a, b]) { c.block(x - 14, 0, 30, F, STEEL, 3, { z: 20, edge: 5 }); for (let y = 24; y < F; y += 48) c.ball(x, y, 3, STEEL, 5, { z: 24 }); }
  pipe(c, 0, 130, a - 14, 130, 10, R.rust, 130); pipe(c, b + 16, 130, ROOM_W, 130, 10, R.rust, 130);
  door(c, 52, F, 84, 178); lampBar(c, 70, F - 206, 48); poster(c, 176, F - 250, 78, 108, 1); vine(c, 300, 0, 260, 3, { bloom: 1 }); vine(c, 326, 0, 190, 5);
  // --- the garden, back to front
  for (let k = 0; k < 14; k++) { const x = a + 60 + k * 140 + noise(k, 2) * 60; bush(c, x, F - 80, 74, 50, 40 + k, { ramp: DEEP, thin: 14, size: 7, z: 6 }); }
  tree(c, 1900, F, 21);
  planter(c, 640, F, 170, 40, 60); planter(c, 960, F, 110, 46, 70); planter(c, 2080, F, 120, 40, 90);
  for (const [x, l, s, f] of [[420, 190, 1, 0], [470, 120, 2], [620, 250, 3, 1], [700, 150, 4], [1010, 210, 6, 2], [1230, 150, 7], [1290, 260, 8, 0], [1420, 120, 9], [1700, 180, 11, 1], [2200, 240, 12, 2], [2250, 140, 13]]) vine(c, x, 34, l, s, { bloom: f });
  // --- the fountain's basin
  const fx = 1340; c.block(fx - 14, F - 96, 28, 96, STONE, 3, { z: 18, edge: 4 }); c.disc(fx, F - 98, 40, 9, STONE[4], { z: 22 }); c.disc(fx, F - 101, 34, 6, R.cyan[2], { z: 18, glow: 0.4 });
  c.block(fx - 96, F - 34, 192, 34, STONE, 3, { z: 24, edge: 4, round: 6 }); c.rect(fx - 86, F - 36, 172, 6, (i, j) => mix(R.cyan[2], R.cyan[4], dither(i, j) * 0.7), { z: 16, glow: 0.4 });
  // --- the high ledge, 70 units up: a stone terrace, too tall to jump at normal gravity
  const lx = 1540, lw = 260, ly = Y(204); c.rect(lx, ly, lw, F - ly, (i, j) => { const row = Math.floor(j / 34), o = (i + row * 42) % 84; return tone(STONE, (j % 34 < 3 || o < 3 ? 0.8 : 2.4 + (noise((i + row * 42) / 84 | 0, row, 9) - 0.5) * 1.4) + (smooth(i, j, 26, 3) - 0.5) - i / lw * 0.5); }, { z: 24 });
  c.block(lx - 8, ly, lw + 16, 16, STONE, 4, { z: 30, edge: 4 }); for (const [x, l, s] of [[1550, 120, 21], [1590, 70, 22], [1690, 96, 23], [1770, 150, 24], [1792, 60, 25]]) vine(c, x, ly + 10, l, s, { bloom: s % 3 });
  write(c, lx + lw / 2, ly + 60, "HEAVY LOADS", STONE[5], 2, { centre: true }); c.poly([[lx + 116, ly + 90], [lx + 144, ly + 90], [lx + 130, ly + 112]], STONE[5], { z: 25 });
  gateWall(c, 1120); gateWall(c, 2260);
  // --- the way down to the trams
  door(c, 2428, F, 84, 178); lampBar(c, 2446, F - 206, 48); sign(c, 2470, F - 250, "TRAMS");
  // --- the path: stone, with moss
  floor(c, 0, F, ROOM_W, ROOM_H - F, 7);
  for (let x = a; x < b; x++) { const d = 4 + smooth(x, 3, 40, 2) * 16 + noise(x, 1) * 4; for (let j = 0; j < d; j++) if (dither(x, j) < 1.1 - j / d) c.dot(x, F + 1 + j, tone(LEAF, 4.2 - j / d * 2.6 + noise(x, j) * 0.8), 8); if (noise(x, 8) > 0.84) c.line(x, F + 1, x + noise(x, 9) * 6 - 3, F - 3 - noise(x, 4) * 9, tone(LEAF, 2.4 + noise(x, 5) * 2.4), 1.6, { z: 10 }); }
  for (const x of [196, 1120]) { c.block(x * 2 - 7, F - 8, 14, 12, STEEL, 4, { z: 20, edge: 3 }); }
  return c;
}
// The post at each end of the marked zone, and the line of light between them.
export const emitter = () => make(36, 190, (c) => { c.block(8, 20, 20, 170, STEEL, 3, { z: 16, edge: 4 }); c.block(2, 172, 32, 18, STEEL, 3.4, { z: 20, edge: 3 }); c.ball(18, 16, 14, R.cyan, 2.6, { z: 24, glow: 1 }); for (let y = 44; y < 160; y += 24) { c.poly([[12, y], [24, y], [18, y + 9]], R.cyan[3], { z: 17, glow: 0.9 }); } c.block(4, 24, 28, 8, R.brass, 3, { z: 22, edge: 2 }); });
export const cradle = () => make(84, 96, (c) => { c.poly([[26, 40], [58, 40], [68, 96], [16, 96]], (x, y, u) => tone(STEEL, 4 - u * 3), { z: 14 }); c.block(10, 28, 64, 16, R.rust, 3, { z: 20, edge: 3, round: 4 }); for (const s of [-1, 1]) { c.tube(42 + s * 26, 30, 42 + s * 30, 10, 3, 3, R.brass, 4, { z: 18 }); c.tube(42 + s * 30, 10, 42 + s * 22, 2, 3, 2, R.brass, 4, { z: 18 }); } c.rect(24, 60, 36, 14, hex("0a1c2c"), { z: 14, glow: 0.4 }); write(c, 42, 64, "WELCOME", hex("7df3ff"), 1, { centre: true, glow: 1 }); });
export const glove = () => make(44, 44, (c) => { const D = ramp("0a0c1e", "1c2142", "2b315c", "414a80"), G = ramp("0c3a55", "13698a", "25b4cf", "5ef0ff", "d8ffff"); c.tube(22, 38, 22, 24, 9, 8, D, 2.4, { z: 10 }); for (const y of [36, 29]) c.tube(16, y, 28, y, 2.6, 2.6, STEEL, 4, { z: 16 }); c.ball(22, 18, 9, G, 2, { z: 14 }); for (const [x, y] of [[13, 9], [18, 4], [24, 4], [30, 8]]) c.tube(22 + (x - 22) * 0.5, 16, x, y, 3, 2.2, G, 1.8, { z: 12 }); c.tube(29, 21, 36, 16, 2.8, 2, G, 1.8, { z: 12 }); c.ball(22, 18, 4, G, 4, { z: 22, glow: 1 }); c.outline(INK); });
const crate = (size, words, band) => make(size, size, (c) => { c.block(0, 0, size, size, R.wood, 3, { z: 16, edge: 4 }); for (let j = 13; j < size - 6; j += 12) c.rect(5, j, size - 10, 2, R.wood[1], { z: 12 }); c.block(0, 0, 9, size, band, 3, { z: 20, edge: 2 }); c.block(size - 9, 0, 9, size, band, 3, { z: 20, edge: 2 }); c.block(8, size / 2 - 12, size - 16, 24, R.paper, 2.6, { z: 18, edge: 1 }); write(c, size / 2, size / 2 - 7, words, INK, 2, { centre: true }); c.outline(INK); });
export const crateSmall = () => crate(56, "60", R.brass), crateBig = () => crate(72, "120", ramp("3a1c5e", "5a2f8c", "8a4fc4", "b57df0", "e0c2ff"));
export const swBase = () => make(124, 30, (c) => { c.block(0, 10, 124, 20, STEEL, 2.6, { z: 20, edge: 4 }); c.rect(10, 6, 104, 8, INK, { z: 8 }); for (let i = 4; i < 120; i++) for (let j = 0; j < 7; j++) c.dot(i, 20 + j, (i + j) % 16 < 8 ? R.brass[4] : R.dark[1], 22); });
export const swPlate = () => make(104, 16, (c) => { c.block(0, 0, 104, 16, STEEL, 4, { z: 20, edge: 4 }); });
export const swClamp = () => make(28, 44, (c) => { c.tube(6, 42, 8, 14, 5, 4, STEEL, 3, { z: 18 }); c.tube(8, 14, 24, 8, 5, 4, R.brass, 3, { z: 22 }); });
export const scale = () => make(120, 128, (c) => { c.block(52, 66, 16, 62, STEEL, 3, { z: 12, edge: 3 }); c.block(34, 118, 52, 10, STEEL, 3, { z: 16, edge: 2 }); c.block(0, 0, 120, 70, STEEL, 2.4, { z: 20, edge: 5, round: 6 }); c.rect(10, 10, 100, 36, hex("0a1428"), { z: 14 }); c.rect(10, 50, 100, 10, hex("0a1428"), { z: 14 }); });
export const gate = () => make(44, 212, (c) => { c.block(0, 0, 44, 212, STEEL, 2.8, { z: 18, edge: 5 }); for (let y = 16; y < 200; y += 38) { c.block(8, y, 28, 28, STEEL, 1.6, { z: 12, edge: 2 }); c.line(10, y + 2, 34, y + 26, STEEL[3], 3, { z: 16 }); } c.block(6, 92, 32, 28, R.rust, 3, { z: 22, edge: 3 }); c.ball(22, 106, 7, R.red, 3, { z: 26, glow: 0.8 }); });
export const board = () => make(236, 132, (c) => { c.block(0, 0, 236, 132, R.wood, 3, { z: 14, edge: 4 }); c.rect(9, 9, 218, 114, (i, j) => tone(R.board, 1.6 + (smooth(i, j * 1.6, 40, 5) - 0.5) * 1.6 + dither(i, j) * 0.4), { z: 8 }); });
export const streak = () => make(4, 72, (c) => { for (let y = 0; y < 72; y++) c.dot(1, y, [150, 220, 255], 0, 0, y / 72), c.dot(2, y, [150, 220, 255], 0, 0, y / 72); });
export const drop = () => make(8, 12, (c) => { c.ball(4, 8, 3, R.cyan, 3.4, { glow: 0.5 }); c.line(4, 1, 4, 6, R.cyan[4], 1.6); });
export const leaf = () => make(14, 10, (c) => { c.tube(3, 6, 10, 4, 3, 1.4, LEAF, 4.4); c.line(1, 7, 11, 4, LEAF[6], 1); });
export const petal = () => make(10, 8, (c) => { c.tube(3, 4, 7, 4, 2.8, 2, BLOOM[0], 2.4, { glow: 0.4 }); });
export const pot = () => make(44, 56, (c) => { bush(c, 22, 16, 17, 13, 5, { flowers: 2 }); c.poly([[6, 28], [38, 28], [32, 55], [12, 55]], (x, y, u) => tone(R.rust, 4.4 - u * 3), { z: 14 }); c.block(3, 24, 38, 8, R.rust, 4, { z: 18, edge: 2 }); });
export const can = () => make(60, 40, (c) => { c.block(16, 10, 28, 28, R.metal, 3, { z: 16, round: 4, edge: 3 }); c.line(44, 30, 56, 10, R.metal[4], 4, { z: 14 }); c.disc(56, 9, 4, 4, R.metal[5]); c.line(16, 14, 5, 18, R.metal[3], 3); c.line(5, 18, 8, 32, R.metal[3], 3); c.line(8, 32, 16, 32, R.metal[3], 3); });
export const seat = () => make(56, 60, (c) => { c.block(4, 4, 48, 10, R.wood, 4, { z: 18, edge: 3 }); for (const x of [10, 40]) c.block(x, 14, 7, 46, R.wood, 2, { z: 12 }); c.rect(14, 36, 30, 5, R.wood[2]); });
// Flowers in the grass, drawn from the ground up so they can lean over.
export const tuft = (k) => make(44, 52, (c) => { const q = random(k * 7 + 3); for (let i = 0; i < 9; i++) { const x = 8 + q(28), h = 16 + q(20), d = q(-7, 7); c.tube(x, 51, x + d * 0.4, 51 - h * 0.6, 1.8, 1.6, LEAF, 2 + q(1.5), { z: 8 }); c.tube(x + d * 0.4, 51 - h * 0.6, x + d, 51 - h, 1.6, 0.8, LEAF, 3.4 + q(1.5), { z: 9 }); } for (let i = 0; i < 2 + k % 2; i++) { const x = 12 + q(20), h = 30 + q(12); c.line(x, 50, x + 1, 51 - h, LEAF[3], 1.8, { z: 10 }); flower(c, x + 1, 51 - h, BLOOM[(k + i) % 3], 3); } });
// A frog: sitting, puffing its throat, and in the air.
export const frog = (pose) => make(48, 36, (c) => { const G = ramp("0c3340", "146052", "2f9c62", "7fdc72", "e0ffa0"), up = pose === 2 ? -6 : 0;
  if (pose === 2) { c.tube(16, 20, 4, 30, 4, 2.6, G, 2, { z: 8 }); c.tube(4, 30, 1, 34, 2.4, 1.6, G, 2.6); c.tube(32, 20, 42, 26, 2.8, 2, G, 2.4, { z: 10 }); } else { c.tube(12, 26, 20, 32, 6, 4, G, 1.8, { z: 8 }); c.tube(32, 26, 35, 33, 2.8, 2.4, G, 2.2, { z: 12 }); c.line(10, 34, 24, 34, G[1], 3); }
  c.tube(17, 23 + up, 31, 18 + up, 9, 8, G, 2.4, { z: 12 }); if (pose === 1) c.ball(35, 23, 6, G, 3.6, { z: 14 }); c.ball(31, 10 + up, 4.4, G, 3, { z: 18 }); c.rect(31, 8 + up, 4, 4, hex("ffe59b"), { z: 20, glow: 0.4 }); c.rect(33, 9 + up, 2, 3, INK, { z: 21 }); c.line(30, 21 + up, 39, 19 + up, G[0], 1.4, { z: 20 }); c.outline(INK); });
export const butterfly = (k) => make(22, 18, (c) => { const w = [9, 6, 2.5, 6][k], B = BLOOM[1]; for (const s of [-1, 1]) { c.poly([[11, 9], [11 + s * w, 2], [11 + s * w, 9]], (x, y, u) => tone(B, 2.6 - u), { z: 6, glow: 0.7 }); c.poly([[11, 9], [11 + s * w * 0.8, 15], [11 + s * w * 0.3, 14]], B[1], { z: 5, glow: 0.7 }); } c.line(11, 5, 11, 14, INK, 1.6, { z: 9 }); });
export const bigLeaf = () => make(300, 220, (c) => { const q = random(4); for (let k = 0; k < 11; k++) { const a = -1.35 + k * 0.26, l = 120 + q(90); let px = 150, py = 216; for (let i = 1; i <= 14; i++) { const t = i / 14, nx = 150 + Math.sin(a) * l * t, ny = 216 - Math.cos(a) * l * t + 60 * t * t * Math.abs(Math.sin(a)); c.tube(px, py, nx, ny, 13 * Math.sin(Math.PI * (0.12 + t * 0.86)), 12 * Math.sin(Math.PI * (0.16 + t * 0.84)), ramp("04060f", "070b1a", "0b1226", "101a33"), 1 + (k % 2) * 0.8); px = nx; py = ny; } } });

export function all() {
  const out = { garden_room: room(), emitter: emitter(), glove_stand: cradle(), glove: glove(), crate_60: crateSmall(), crate_120: crateBig(), sw_base: swBase(), sw_plate: swPlate(), sw_clamp: swClamp(), scale_post: scale(), garden_gate: gate(), garden_board: board(), g_streak: streak(), water: drop(), leaf: leaf(), petal: petal(), pot: pot(), can: can(), seat: seat(), big_leaf: bigLeaf() };
  for (const [n, x] of [[1, 1120], [2, 2260]]) out["gate_wall" + n] = make(48, Y(166) + 8, (c) => c.paste(out.garden_room, 24 - x, 0));   // the gate slides up behind these
  for (let k = 0; k < 4; k++) { out["tuft" + (k + 1)] = tuft(k); out["butterfly0" + (k + 1)] = butterfly(k); }
  ["frog_sit", "frog_puff", "frog_jump"].forEach((n, k) => { out[n] = frog(k); });
  return out;
}
