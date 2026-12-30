// Beside the Energy Core: one long machine, a desk, and a window over the city.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, PLASTER, TEAL, IRON, GOLD, FROST, F, Y, ROOM_H, tall, make, wall, ledge, street, gate, sign } from "./aether.mjs";
import { rail, trestle, heightMarks, VIOLET } from "./machines.mjs";
import { hole } from "./post.mjs";
import { STEEL } from "./circuit.mjs";
import { frost, icicles, rough } from "./centre.mjs";
export const ROOM_W = 2840, WALL = 260;                                      // the right wall, wide enough for the storm shutter
const HILL = { foot: 440, y: 80, scale: 24, height: 7.7, track: 20.6, gap: 2.2 }, CX = 2000, CY = Y(188);
const WIN = { x: 2180, y: 170, w: 350, h: 330 };                               // the window over the city

function column(c, x, top) { c.block(x - 26, F - 30, 52, 30, STONE, 3, { z: 20, edge: 4 }); c.tube(x, top + 20, x, F - 30, 17, 19, STONE, 2.8, { z: 8, contrast: 2.6 }); for (const s of [-9, 0, 9]) c.rect(x + s - 1, top + 30, 2, F - top - 62, STONE[1], { z: 14 }); c.block(x - 30, top, 60, 22, STONE, 3.6, { z: 22, edge: 4 }); c.block(x - 24, top + 20, 48, 10, GOLD, 2, { z: 20, edge: 2 }); }
function gauge(c, x, y, r) { c.disc(x, y, r, r, (i, j, d) => (d > 0.76 ? tone(GOLD, 3 - (i + j) / r) : mix(hex("2a1c48"), hex("4a3468"), 1 - d)), { z: 16 }); for (let k = 0; k <= 10; k++) { const a = (-220 + k * 26) * Math.PI / 180; c.line(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, GOLD[4], 2, { z: 18 }); } c.ball(x, y, 4, GOLD, 3, { z: 22 }); }
function machine(c) {                                                          // two arms that hold the core, on a stepped base
  c.block(CX - 118, F - 26, 236, 28, IRON, 2.6, { z: 18, edge: 4 }); c.block(CX - 100, F - 52, 200, 28, IRON, 3, { z: 20, edge: 4 }); c.block(CX - 66, F - 116, 132, 66, IRON, 2.6, { z: 22, edge: 4 }); for (let k = 0; k < 5; k++) c.rect(CX - 48 + k * 21, F - 100, 12, 38, (i, j) => tone(GOLD, 1 + (j % 8 < 4 ? 1.2 : 0)), { z: 18, round: 3 });
  c.block(CX - 118, F - 62, 30, 40, GOLD, 2.4, { z: 26, edge: 3 }); c.rect(CX - 112, F - 54, 18, 24, R.dark[0], { z: 20 });                              // where the cart gives up its energy
  for (const s of [-1, 1]) { let px = CX + s * 58, py = F - 112; for (let t = 0; t <= 26; t++) { const a = (62 - t * 4.7) * Math.PI / 180, x = CX + s * Math.cos(a) * 128, y = CY + Math.sin(a) * 128; c.tube(px, py, x, y, 10 - t * 0.12, 10 - t * 0.12, IRON, 3, { z: 12 }); if (t % 5 === 2) c.ball(x, y, 6, GOLD, 3, { z: 24 }); px = x; py = y; } c.ball(px, py, 11, GOLD, 3, { z: 26 }); c.disc(px, py, 5, 5, R.cyan[3], { z: 38, glow: 0.8 }); }
  for (const s of [-1, 0, 1]) c.tube(CX + s * 26, 110, CX + s * 26, CY - 150, 7, 7, IRON, 2.4, { z: 9 }); c.block(CX - 56, CY - 160, 112, 20, GOLD, 2.6, { z: 22, edge: 3 }); c.block(CX - 40, 104, 80, 22, IRON, 3.4, { z: 20, edge: 4 });
}
function desk(c, x) {                                                          // it faces the window, and somebody left in a hurry
  c.block(x - 96, F - 82, 192, 12, R.wood, 4.6, { z: 28, edge: 3 }); c.block(x + 14, F - 70, 72, 66, R.wood, 3, { z: 20, edge: 3 }); c.block(x - 88, F - 70, 12, 68, R.wood, 3, { z: 18, edge: 2 }); c.rect(x - 76, F - 70, 90, 8, R.wood[1], { z: 14 });
  c.block(x + 20, F - 34, 60, 26, R.wood, 3.6, { z: 24, edge: 2 }); c.ball(x + 50, F - 21, 3, GOLD, 3, { z: 30 });
  c.tube(x + 66, F - 84, x + 66, F - 118, 2.6, 2.6, GOLD, 3, { z: 24 }); c.poly([[x + 48, F - 110], [x + 84, F - 110], [x + 76, F - 128], [x + 56, F - 128]], (i, j, u) => tone(R.green, 4 - u * 2), { z: 28 }); c.block(x + 54, F - 86, 24, 5, GOLD, 3, { z: 28, edge: 1 });
  for (const [i, a] of [[-70, 0.05], [-52, -0.1], [-20, 0.12]]) c.poly([[x + i, F - 86], [x + i + 26, F - 86 + a * 8], [x + i + 30, F - 82], [x + i + 4, F - 82]], R.paper[3], { z: 30 }); c.block(x - 6, F - 98, 14, 16, R.red, 3, { z: 28, edge: 2 }); c.disc(x + 11, F - 90, 5, 5, (i, j, d) => (d > 0.4 ? R.red[2] : null), { z: 28 }); for (let k = 0; k < 4; k++) c.block(x - 72 + (k % 2) * 3, F - 92 - k * 6, 34, 6, [R.cloth, R.brass, TEAL, R.red][k], 3, { z: 28, edge: 1 });
}
function chair(c, x) { c.block(x - 24, F - 48, 50, 9, R.red, 2.6, { z: 26, edge: 2, round: 3 }); c.block(x - 28, F - 108, 9, 66, R.red, 3, { z: 24, edge: 2, round: 4 }); c.tube(x, F - 40, x, F - 14, 4, 4, IRON, 3, { z: 20 }); for (const s of [-1, 1]) { c.tube(x, F - 14, x + s * 22, F - 5, 3, 3, IRON, 3, { z: 20 }); c.ball(x + s * 22, F - 4, 4, IRON, 2, { z: 22 }); } }
// The city, from up here. Street by street it can light up: pass "part" to get
// only the lights that belong to that part.
function town(part) {
  return make(WIN.w + 20, WIN.h + 20, (c) => {
    const w = c.w, h = c.h, lit = part !== undefined;
    if (!lit) c.rect(0, 0, w, h, (i, j) => { const t = j / h, k = t * 6 + dither(i, j) * 0.8; return [hex("2a1650"), hex("4c2264"), hex("7c3070"), hex("b84c68"), hex("e87e58"), hex("ffb45e"), hex("ffd48a")][clamp(Math.floor(k), 0, 6)]; });
    if (!lit) { for (let r = 0; r < 3; r++) c.disc(64, 118, 60 - r * 17, 60 - r * 17, (i, j, d) => (d > 0.86 && noise(Math.floor(Math.atan2(j, i) * 4), r) > 0.25 ? hex("6a3068") : null)); c.rect(61, 20, 6, 180, (i, j) => mix(hex("ffd48a"), hex("fff6d8"), 1 - Math.abs(i - 2.5) / 3), { glow: 0.6 }); }
    for (let row = 0; row < 4; row++) {
      const base = 128 + row * 44, body = [hex("7a3a70"), hex("5c2c62"), hex("422254"), hex("2c1842")][row]; let x = -10 - row * 13, n = 0;
      while (x < w) { const bw = 30 + noise(n, row, 1) * 34 + row * 5, bh = 34 + noise(n, row, 2) * 66 + row * 6, top = base + 40 - bh; if (!lit) { c.rect(x, top, bw - 3, h - top, (i, j) => mix(body, hex("ff9c60"), i < 3 ? 0.4 : j < 3 ? 0.3 : dither(i, j) * 0.05 + 0.02)); if (noise(n, row, 3) > 0.5) c.rect(x + bw * 0.3, top - 9, 7, 9, body); else c.poly([[x, top], [x + bw - 3, top], [x + bw / 2, top - 15]], body); }
        const sx = 4 + row, sy = 5 + row; for (let wy = top + 8; wy < h - 6; wy += sy * 2.3) for (let wx = x + 6; wx < x + bw - sx - 5; wx += sx * 2.1) { const q = noise(Math.round(wx), Math.round(wy), row), mine = Math.floor(noise(n, row, 7) * 2.99) === 0 ? (3 - row + 1) % 4 : 3 - row; if (!lit) { if (q > 0.12) c.rect(wx, wy, sx, sy, mix(body, hex("140a28"), 0.55)); } else if (mine === part && q > 0.44) { const col = q > 0.93 ? hex("8ff0ff") : q > 0.74 ? hex("ffe9a8") : hex("ffbe58"); c.rect(wx, wy, sx, sy, col, { glow: 1 }); } }
        x += bw; n++; }
      if (lit && 3 - row === part) for (let i = 4; i < w; i += 26 - row * 2) { const y = base + 42; for (let b = -5; b <= 5; b++) for (let a = -5; a <= 5; a++) { const k = clamp(1 - Math.hypot(a, b) / 5.5) ** 1.5; if (k > 0.05) c.dot(i + a, y + b, [255 * k, 206 * k, 120 * k], 0, 1); } }                                     // the street lamps
    }
  });
}
export const SHUTTER = 2720;
function wayOut(c, x) {                                                        // the back of a storm shutter's frame, and the night beyond it
  c.block(x - 66, F - 214, 132, 214, STEEL, 2.6, { z: 20, edge: 5 }); c.rect(x - 48, F - 180, 96, 180, (i, j) => mix(hex("2b2f9c"), hex("070a26"), clamp(Math.abs(i - 48) / 54 + (180 - j) / 420)), { z: 2, glow: 0.35 });
  for (let k = 0; k < 4; k++) c.rect(x - 34 + k * 5, F - 16 - k * 30, 68 - k * 10, 3, hex("5f74ff"), { z: 3, glow: 0.7 });                            // lamps along the walkway
  for (const s of [-1, 1]) for (let j = 22; j < 200; j += 44) c.ball(x + s * 58, F - j, 3, STEEL, 5, { z: 26 }); c.block(x - 60, F - 208, 120, 24, STEEL, 3.6, { z: 26, edge: 3 });
}
const stormShutter = () => make(100, 184, (c) => { for (let y = 0; y < 184; y += 23) { c.block(0, y, 100, 23, STEEL, 2.8 + (y / 23 % 2) * 0.4, { z: 14, edge: 3 }); c.rect(6, y + 10, 88, 3, STEEL[1], { z: 8 }); } c.rect(0, 168, 100, 12, (i, j) => ((i + j) % 24 < 12 ? GOLD[3] : R.dark[1]), { z: 16 }); });
export function room() {
  tall(800); const c = new Canvas(ROOM_W, ROOM_H), a = 190, b = ROOM_W - WALL;
  wall(c, a, 96, b - a, F - 96, { bw: 60, bh: 30, seed: 51, base: 1.9 }); c.rect(a, F - 104, b - a, 104, (i, j) => tone(IRON, 1.6 + (j < 6 ? 2.2 : j < 10 ? -0.8 : 0) + (i % 90 < 4 ? -1 : i % 90 < 7 ? 1 : 0) + dither(i, j) * 0.5), { z: 7 }); c.rect(a, F - 108, b - a, 5, GOLD[2], { z: 16 });
  c.rect(a, 0, b - a, 96, (i, j) => tone(IRON, 1.3 + j / 60), { z: 4 }); for (let x = a + 14; x < b - 60; x += 150) hole(c, x, 0, 130, 78, (i, j) => (i - 65) ** 2 / 4225 + (j - 78) ** 2 / 6400 < 1); c.block(a, 80, b - a, 30, IRON, 3.4, { z: 22, edge: 4 }); for (let x = a + 12; x < b; x += 40) c.ball(x, 95, 3, GOLD, 3, { z: 28 }); c.shade(a, 110, b - a, 50, (i, j) => 0.55 + 0.45 * (j - 110) / 50);
  for (const x of [270, 900, 1680, 2130, 2570]) column(c, x, 110);
  // every cable in the city ends here
  for (let k = 0; k < 6; k++) { const y = 134 + k * 11; c.cable(a, y, 900, y + 6, 14 + k * 4, k % 2 ? IRON : GOLD, 6, { base: k % 2 ? 3 : 1.6 }); c.cable(900, y + 6, CX - 60, 128 + k * 5, 26 + k * 6, k % 2 ? IRON : GOLD, 6, { base: k % 2 ? 3 : 1.6 }); }
  gauge(c, 1762, 330, 36); gauge(c, 1836, 366, 26); gauge(c, 1786, 430, 22); sign(c, 1790, 250, "CITY SUPPLY", { w: 154 });
  // the window
  c.block(WIN.x - 16, WIN.y - 16, WIN.w + 32, WIN.h + 32, GOLD, 2, { z: 18, edge: 5 }); c.block(WIN.x - 8, WIN.y - 8, WIN.w + 16, WIN.h + 16, IRON, 3, { z: 14, edge: 3 }); hole(c, WIN.x, WIN.y, WIN.w, WIN.h); for (const i of [1, 2]) c.rect(WIN.x + WIN.w * i / 3 - 3, WIN.y, 6, WIN.h, (q) => tone(IRON, 4.4 - q * 0.5), { z: 12 }); c.rect(WIN.x, WIN.y + 96, WIN.w, 6, (i, q) => tone(IRON, 4.4 - q * 0.5), { z: 12 }); ledge(c, WIN.x - 26, WIN.y + WIN.h + 14, WIN.w + 52, 14, GOLD, 3);
  wall(c, 0, 0, 190, F, { seed: 53, bw: 52, bh: 26, base: 2.4 }); c.block(170, 0, 24, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 206, 16); gate(c, 94, "CENTRE"); wall(c, b, 0, WALL, F, { seed: 55, bw: 52, bh: 26, base: 2.2 }); c.block(b - 2, 0, 22, F, STONE, 3.2, { z: 16, edge: 4 }); wayOut(c, SHUTTER);
  frost(c, a, 110, 340, 260, ["top", "left"], 0.72, 11); frost(c, 1860, F - 230, 330, 230, ["bottom"], 0.8, 13); frost(c, 1240, 110, 420, 210, ["top"], 0.7, 15); icicles(c, 1870, 2120, F - 52, 5, 18); icicles(c, 420, 880, 110, 5, 26);
  street(c, 0, ROOM_W, 37); c.rect(a, F - 10, b - a, 34, (i, j) => tone(STONE, 2.2 + (j % 17 < 1 ? 1.4 : 0) + ((Math.floor((i + Math.floor(j / 17) * 40) / 80)) % 2 ? 0.7 : 0) + ((i + Math.floor(j / 17) * 40) % 80 < 2 ? -1 : 0) + dither(i, j) * 0.5), { z: 6 });
  c.shade(500, 0, 400, F, (i, j) => (j < F - 2 * (440 - i / 2) - 10 ? 1 : 0.72)); trestle(c, HILL); rail(c, HILL); heightMarks(c, { ...HILL, height: 6 }, 1); rough(c, HILL); machine(c); chair(c, 2262); desk(c, 2370);
  return c;
}
const ball = () => make(172, 172, (c) => { c.disc(85.5, 85.5, 84, 84, (i, j, d) => { const s = smooth(i + 90, j + 90, 26, 4), k = Math.sqrt(1 - d); return d > 0.93 ? GOLD[3] : mix(mix(hex("22123e"), hex("5a3a80"), s), hex("e8d4ff"), clamp((-(i + j) / 150) * 0.5 + (1 - k) * 0.35)); }, { z: 14 }); c.disc(55, 48, 17, 11, hex("f6ecff"), { z: 18, a: 0.6 }); });
const ring = (w) => make(248, 248, (c) => { const m = 123.5; c.disc(m, m, 120, 120, (i, j, d) => { const q = Math.sqrt(d) * 120, a = Math.atan2(j, i); return q > 120 - w && (Math.floor((a + 3.2) * 6) % 5) ? tone(GOLD, 3 - (i + j) / 110 + (q > 117 || q < 123 - w ? 1 : 0)) : null; }, { z: 16 }); for (let k = 0; k < 4; k++) { const a = k * 1.5708 + 0.4; c.ball(m + Math.cos(a) * 113, m + Math.sin(a) * 113, 7, IRON, 4, { z: 24 }); c.disc(m + Math.cos(a) * 113, m + Math.sin(a) * 113, 3, 3, R.cyan[4], { z: 32, glow: 1 }); } });
const needle = () => make(56, 12, (c) => { c.poly([[26, 3], [54, 5.5], [26, 8]], R.red[3], { z: 8 }); c.ball(28, 5.5, 4, GOLD, 3, { z: 12 }); });
const light = (n, col, power) => make(n, n, (c) => { const m = n / 2 - 0.5; c.disc(m, m, m, m, (i, j, d) => { const k = (1 - Math.sqrt(d)) ** power; return k > 0.02 ? col.map((v, q) => clamp(v * k * (1.25 - q * 0.05), 0, 255)) : null; }); });
const drawer = (open) => make(76, open ? 54 : 40, (c) => { if (open) { c.rect(8, 4, 60, 22, R.wood[0], { z: 10 }); c.poly([[14, 2], [60, 2], [64, 22], [10, 22]], (x, y, u) => tone(GOLD, 3.6 - u), { z: 18 }); c.rect(16, 0, 18, 4, GOLD[4], { z: 18 }); c.rect(24, 8, 26, 9, R.paper[4], { z: 20 }); for (const y of [10, 13]) c.rect(27, y, 20, 1, INK, { z: 21 }); } const y = open ? 22 : 8; c.block(2, y, 72, 31, R.wood, 4.2, { z: 30, edge: 3 }); c.ball(38, y + 15, 4, GOLD, 3.4, { z: 38 }); if (!open) c.rect(6, 4, 64, 5, R.wood[0], { z: 8 }); c.outline(INK); });
export function all() { const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0)); return { energy_left: cut(0, 1340), energy_right: cut(1340, 1500), storm_shutter: stormShutter(), core_city: town(), core_lit1: town(0), core_lit2: town(1), core_lit3: town(2), core_lit4: town(3), ecore_ball: ball(), ecore_ring1: ring(12), ecore_ring2: ring(8), ecore_heart: light(180, [255, 214, 130], 1.1), ecore_glow: light(420, [255, 170, 90], 2), gauge_hand: needle(), drawer_ajar: drawer(false), drawer_open: drawer(true) }; }
