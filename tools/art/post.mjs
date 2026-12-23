// The post office: a grand hall with its glass roof half gone, letters nobody
// collected, and two shafts that carry parcels up to trays near the roof.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK, plant } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, PLASTER, TEAL, IRON, GOLD, AMBER, F, Y, ROOM_H, tall, make, wall, ledge, person, street, gate, sign } from "./aether.mjs";
import { VIOLET } from "./machines.mjs";
export const ROOM_W = 3100;
const LATCH = 112, METRE = 24;                                                 // where a parcel sits, and game units for each metre
const WOOD = R.wood;

// An opening onto the sky, with thin old glass in it.
export function hole(c, x, y, w, h, inside = () => true) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inside(i, j)) { const k = (y + j) * c.w + x + i; c.a[k] = c.z[k] = c.glow[k] = 0; const s = (i + j * 0.6) % 70; c.dot(x + i, y + j, hex("ffcf9a"), 2, 0, s < 12 ? 0.26 : s > 20 && s < 24 ? 0.2 : 0.1); }
}
function bigWindow(c, x, y, w, h) {                                            // round-topped, in an iron frame
  const m = w / 2, inside = (i, j) => j > m || (i - m) ** 2 + (j - m) ** 2 < m * m;
  c.rect(x - 14, y - 14, w + 28, h + 14, (i, j) => { const q = Math.hypot(i - m - 14, Math.min(0, j - m - 14)); return q < m + 14 ? tone(STONE, 4 - (j / h) * 1.4 + (Math.floor((j > m ? j / 26 : Math.atan2(j - m, i - m - 14) * 5)) % 2 ? 0.5 : 0)) : null; }, { z: 12 });
  hole(c, x, y, w, h, inside);
  for (let i = 1; i < 4; i++) for (let j = 0; j < h; j++) if (inside(w * i / 4, j)) c.rect(x + w * i / 4 - 2, y + j, 4, 1, (q) => tone(IRON, 4 - q), { z: 8 });
  for (let j = m; j < h; j += 52) c.rect(x, y + j, w, 5, (i, q) => tone(IRON, 4 - q * 0.6), { z: 9 }); ledge(c, x - 20, y + h, w + 40, 12);
}
function letter(c, x, y, a, seed) { const w = 13 + noise(seed, 1) * 6, h = 8 + noise(seed, 2) * 3, col = noise(seed, 3) > 0.8 ? R.brass : R.paper; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) c.dot(x + i * Math.cos(a) - j * Math.sin(a), y + i * Math.sin(a) + j * Math.cos(a), j < 1 || i < 1 ? tone(col, 4) : (Math.abs(i - w / 2) - (h * 0.7 - j) * 1.2) ** 2 < 0.7 ? tone(col, 1) : tone(col, 3), 14); if (noise(seed, 4) > 0.4) c.rect(x + 2, y + 2, 3, 3, noise(seed, 5) > 0.5 ? R.red[3] : TEAL[4], { z: 15 }); }
function pigeonholes(c, x, y, cols, rows) {                                    // a shelf for every street in the city, all of them full
  const s = 25; c.block(x - 10, y - 26, cols * s + 20, rows * s + 40, WOOD, 3, { z: 14, edge: 4 }); sign(c, x + cols * s / 2, y - 46, "LETTERS", { w: 116 });
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) { const px = x + q * s, py = y + r * s, n = Math.floor(noise(q, r, 4) * 6); c.rect(px + 2, py + 2, s - 4, s - 4, (i, j) => tone(WOOD, 0.4 + j / 14), { z: 6 }); for (let k = 0; k < n; k++) letter(c, px + 3 + noise(k, q, r) * 3, py + s - 12 - k * 2.2, (noise(k, q + 9, r) - 0.5) * 0.3, q * 31 + r * 7 + k); c.rect(px, py + s - 3, s, 3, WOOD[4], { z: 16 }); }
}
function counter(c, x, w) {                                                    // a brass grille with somebody still behind it
  c.block(x - 6, F - 262, w + 12, 18, WOOD, 4, { z: 20, edge: 3 }); c.rect(x, F - 246, w, 150, (i, j) => tone(WOOD, 0.6 + j / 120 + dither(i, j) * 0.4), { z: 3 });
  const s = new Canvas(96, 146); person(s, 44, 186, 1.9, "read", { hat: true }); c.paste(s, x + 4, F - 244);
  for (let i = 0; i < 104; i += 13) c.tube(x + 4 + i, F - 244, x + 4 + i, F - 100, 1.6, 1.6, GOLD, 3, { z: 14 }); for (const y of [F - 200, F - 150]) c.rect(x, y, 106, 4, GOLD[3], { z: 15 });
  for (const q of [x - 6, x + 106, x + w - 8]) c.block(q, F - 246, 14, 150, WOOD, 3.4, { z: 18, edge: 3 }); sign(c, x + w / 2, F - 298, "STAMPS & PARCELS", { w: w + 16 });
  c.block(x - 12, F - 98, w + 24, 14, WOOD, 5, { z: 26, edge: 3 }); for (let i = 0; i < w; i += 44) { c.block(x + i, F - 84, 42, 84, WOOD, 2.6, { z: 18, edge: 3 }); c.block(x + i + 8, F - 74, 26, 60, WOOD, 3.2, { z: 20, edge: 2 }); }
}
export function postcards(c, x) {                                              // forty copies of the same view
  c.tube(x, F - 176, x, F - 6, 4, 5, IRON, 3, { z: 8 }); c.block(x - 26, F - 10, 52, 10, IRON, 3, { z: 14, edge: 2 }); c.ball(x, F - 180, 7, GOLD, 3, { z: 16 });
  for (let r = 0; r < 4; r++) for (const q of [-1, 0, 1]) { const px = x + q * 27 - 12, py = F - 168 + r * 36; c.block(px - 1, py - 1, 26, 30, IRON, 3, { z: 12, edge: 1 }); c.rect(px + 1, py + 2, 22, 24, (i, j) => (j < 1 || i < 1 || i > 20 || j > 22 ? R.paper[4] : j > 15 ? STONE[2] : (i > 4 && i < 9 && j > 6) || (i > 12 && i < 16 && j > 9) ? STONE[3] : mix(hex("5a2a6e"), hex("ffb25c"), j / 15)), { z: 15 }); }
}
function shaft(c, x, top, metres, cap) {                                       // two brass rails, glass between them, and a ruler
  const y0 = Y(LATCH), yt = Y(top);
  c.rect(x - 42, yt, 84, F - yt - 26, (i, j) => mix(hex("2c1d4e"), hex("9a78b8"), 0.1 + (i < 10 ? 0.4 - i * 0.03 : 0) + (i > 74 ? 0.2 : 0)), { z: 4, a: 0.66 });
  for (const s of [-1, 1]) { c.tube(x + s * 46, yt, x + s * 46, F - 6, 5, 5, GOLD, 2.6, { z: 16 }); for (let y = yt + 30; y < F - 40; y += 96) c.block(x + s * 46 - 9, y, 18, 12, IRON, 3.6, { z: 24, edge: 2 }); }
  c.block(x - 92, y0 - metres * METRE * 2 - 16, 34, metres * METRE * 2 + 32, WOOD, 4, { z: 14, edge: 3 });
  for (let m = 0; m <= metres * 2; m++) { const y = y0 - m * METRE, whole = m % 2 === 0; c.rect(x - 62 - (whole ? 12 : 7), y - 1, whole ? 12 : 7, 2, INK, { z: 18 }); if (whole) write(c, x - 82, y - 4, String(m / 2), INK, 1, { centre: true, z: 18 }); }
  if (cap) { c.block(x - 60, yt - 26, 120, 28, IRON, 3.2, { z: 26, edge: 4 }); for (const s of [-44, -15, 15, 44]) c.ball(x + s, yt - 12, 3.4, GOLD, 3, { z: 32 }); for (let i = -56; i < 56; i++) for (let j = 0; j < 6; j++) c.dot(x + i, yt - 4 + j, (i + j + 60) % 20 < 10 ? R.brass[4] : R.dark[1], 30); }
  else c.block(x - 54, yt - 8, 108, 12, GOLD, 3, { z: 24, edge: 3 });
}
function cableTo(c, x0, x1, u) { const y = Y(u); for (const x of [x0, x1]) { c.tube(x, y - 30, x, y, 4, 4, IRON, 3, { z: 14 }); c.disc(x, y, 13, 13, (i, j, d) => tone(IRON, d > 0.6 ? 4.6 - (i + j) / 14 : 2), { z: 18 }); c.disc(x, y, 3, 3, GOLD[3], { z: 22 }); } c.tube(x0, y - 13, x1, y - 13, 2, 2, IRON, 5, { z: 16 }); }
function doorway(c, x) {                                                       // a stone pier with a shutter in it
  c.block(x - 88, 130, 176, F - 130, STONE, 2.8, { z: 13, edge: 4 }); wall(c, x - 84, 134, 168, F - 134, { seed: x, bw: 48, bh: 24, base: 2.9, z: 14 }); ledge(c, x - 96, 122, 192, 16);
  c.block(x - 50, F - 190, 100, 190, IRON, 3.4, { z: 20, edge: 4 }); c.rect(x - 42, F - 182, 84, 182, (i, j) => tone(R.dark, 0.6 + j / 180 + dither(i, j) * 0.4), { z: 1 });
}
export function room() {
  tall(800); const c = new Canvas(ROOM_W, ROOM_H), a = 200, b = ROOM_W - 200;
  wall(c, a, 96, b - a, F - 96, { ramp: PLASTER, bw: 46, bh: 22, seed: 31, base: 2.7, plaster: 0.62 });
  c.rect(a, 0, b - a, 96, (i, j) => tone(IRON, 1.4 + j / 60), { z: 4 }); for (let x = a + 14; x < b - 60; x += 118) hole(c, x, 0, 100, 84, (i, j) => noise(x, 3) > 0.2 || (i + j) % 100 > 20);
  for (let x = a; x < b; x += 118) c.block(x - 6, 0, 18, 100, IRON, 3.4, { z: 18, edge: 3 }); c.block(a, 84, b - a, 26, IRON, 3.6, { z: 22, edge: 4 }); for (let x = a + 12; x < b; x += 40) c.ball(x, 97, 3, GOLD, 3, { z: 28 }); c.shade(a, 110, b - a, 40, (i, j) => 0.6 + 0.4 * (j - 110) / 40);
  c.rect(a, F - 120, b - a, 120, (i, j) => { const u = i % 74; return tone(WOOD, 2 + (j < 8 ? 2.4 : j < 12 ? -1 : 0) + (u < 4 ? -1.4 : u < 7 ? 1 : 0) + (u > 14 && u < 66 && j > 26 && j < 104 ? 0.7 : 0) + (smooth(i * 0.3, j * 2, 9, 4) - 0.5) + dither(i, j) * 0.4); }, { z: 7 });
  for (const x of [984, 1262, 2310, 2574]) bigWindow(c, x, 176, 132, 330);
  // the tube the letters used to fly through
  c.rect(a, 152, b - a, 26, (i, j) => mix(hex("4a2f68"), hex("d8a8c8"), 0.14 + (j < 6 ? 0.5 - j * 0.07 : 0) + (j > 22 ? 0.15 : 0)), { z: 8, a: 0.6 }); for (let x = a + 30; x < b; x += 156) c.block(x, 146, 14, 38, GOLD, 2.6, { z: 20, edge: 2 });
  wall(c, 0, 0, 200, F, { seed: 33, bw: 52, bh: 26, base: 2.4 }); c.block(178, 0, 24, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 212, 16); gate(c, 94, "YARD");
  wall(c, b, 0, 200, F, { seed: 35, bw: 52, bh: 26, base: 2.5 }); c.block(b - 2, 0, 24, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, b - 10, F - 300, 216, 16); gate(c, 3000, "CENTRE");
  street(c, 0, ROOM_W, 23); c.rect(a, F - 10, b - a, 34, (i, j) => { const k = (j + 26) / 60, u = Math.floor((i - (b - a) / 2) / (46 * (1 + k * 0.25)) + 900), v = Math.floor(j / 11); return tone((u + v) % 2 ? PLASTER : TEAL, ((u + v) % 2 ? 3.4 : 1.6) + (j % 11 < 1 ? 1 : 0) + (smooth(i, j, 30, 7) - 0.5) + dither(i, j) * 0.4); }, { z: 6 });
  doorway(c, 1760); doorway(c, 2840);
  shaft(c, 880, LATCH + 5.6 * METRE, 5, false); shaft(c, 1580, LATCH + 5 * METRE + 25, 5, true); shaft(c, 2160, LATCH + 8 * METRE + 22, 8, true);
  cableTo(c, 1580, 1760, 306); cableTo(c, 2160, 2840, 352);
  counter(c, 236, 170); pigeonholes(c, 446, F - 330, 9, 8); postcards(c, 1920); plant(c, 1410, F, 1.1, 5); plant(c, 2490, F, 1, 8);
  c.block(1996, F - 34, 60, 34, WOOD, 3.4, { z: 20, edge: 3 }); c.block(2006, F - 62, 40, 28, WOOD, 4, { z: 22, edge: 3 }); c.rect(2022, F - 62, 6, 28, R.paper[2], { z: 26 });
  for (let k = 0; k < 34; k++) { const x = a + 30 + noise(k, 61) * (b - a - 60); letter(c, x, F - 3 + noise(k, 62) * 14, (noise(k, 63) - 0.5) * 2, k + 300); }
  return c;
}
// ------------------------------------------------------------ the Spring Launcher
const spring = () => make(52, 96, (c) => { const n = 7; for (const back of [true, false]) for (let k = 0; k < n; k++) for (let t = 0; t <= 60; t++) { const a = (t / 60 + (back ? 1 : 0)) * 3.1416, x = 25.5 + Math.cos(a) * 21, y = 4 + (k + (t / 60 + (back ? 1 : 0)) / 2) * 88 / n; c.ball(x, y, 2.9, back ? VIOLET : IRON, back ? 0.8 : 4 + Math.cos(a) * -1.4, { z: back ? 2 : 14 }); } });
const foot = () => make(64, 16, (c) => { c.block(0, 0, 64, 10, IRON, 4, { z: 14, edge: 2 }); c.block(22, 8, 20, 8, GOLD, 2.6, { z: 16, edge: 2 }); c.outline(INK); });
const plate = () => make(76, 18, (c) => { c.block(2, 2, 72, 10, GOLD, 3.4, { z: 20, edge: 2 }); for (const x of [2, 66]) c.block(x, 0, 8, 14, GOLD, 2.6, { z: 24, edge: 2 }); c.block(26, 11, 24, 6, IRON, 3, { z: 16, edge: 2 }); c.outline(INK); });
const launcher = () => make(100, 76, (c) => { for (const s of [0, 1]) { const x = s ? 84 : 4; c.block(x, 2, 12, 72, IRON, 3.4, { z: 22, edge: 3 }); c.rect(x + 4, 12, 4, 50, VIOLET[3], { z: 28, glow: 0.7 }); c.block(x - 2, 0, 16, 8, GOLD, 3, { z: 26, edge: 2 }); } c.block(2, 64, 96, 12, IRON, 3, { z: 24, edge: 3 }); for (const x of [30, 50, 70]) c.ball(x, 70, 2.6, GOLD, 3, { z: 30 }); c.outline(INK); });
export const socket = () => make(108, 32, (c) => { c.block(2, 10, 104, 22, IRON, 2.6, { z: 16, edge: 4 }); c.block(12, 0, 84, 12, IRON, 3.6, { z: 20, edge: 3 }); c.rect(22, 3, 64, 5, R.cyan[3], { z: 22, glow: 1 }); c.rect(30, 4, 48, 3, R.cyan[4], { z: 22, glow: 1 }); for (const x of [10, 97]) c.ball(x, 21, 3, GOLD, 3, { z: 26 }); c.outline(INK); });
const found = () => make(100, 98, (c) => { const s = spring(); for (let y = 0; y < 48; y++) for (let x = 0; x < 52; x++) { const k = y * 2 * 52 + x; if (s.a[k]) c.dot(24 + x, 22 + y, [s.rgb[k * 3], s.rgb[k * 3 + 1], s.rgb[k * 3 + 2]], s.z[k]); } c.paste(foot(), 18, 68); c.paste(launcher(), 0, 22); c.paste(plate(), 12, 8); });
const dial = () => make(76, 76, (c) => { const m = 37.5; c.disc(m, m, 36, 36, (i, j, d) => (d > 0.78 ? tone(GOLD, 3 - (i + j) / 30) : tone(R.paper, 3.4 - d)), { z: 16 }); for (let k = 0; k <= 8; k++) { const a = (-215 + k * 31.25) * Math.PI / 180, q = k % 2 ? 24 : 21; c.line(m + Math.cos(a) * q, m + Math.sin(a) * q, m + Math.cos(a) * 28, m + Math.sin(a) * 28, k > 6 ? R.red[3] : INK, 2, { z: 18 }); } write(c, m + 1, 50, "N", INK, 1, { centre: true, z: 18 }); });
const hand = () => make(62, 8, (c) => { c.poly([[31, 1], [58, 3], [58, 5], [31, 7]], R.red[2], { z: 24 }); c.ball(31, 3.5, 3.6, GOLD, 2, { z: 28 }); });
const parcel = (kg, w, h) => make(w, h, (c) => { c.block(1, 1, w - 2, h - 2, WOOD, 4.6, { z: 16, edge: 3 }); c.rect(w * 0.24, 1, 4, h - 2, R.paper[3], { z: 22 }); c.rect(1, h * 0.28, w - 2, 3, R.paper[3], { z: 22 }); const tw = 6 * 2 + 8; c.rect(w * 0.58 - tw / 2 + 3, h * 0.44, tw, 16, R.paper[4], { z: 24 }); write(c, w * 0.58 + 4, h * 0.44 + 3, String(kg), INK, 1, { centre: true, z: 25 }); c.rect(w - 9, 4, 5, 6, R.red[3], { z: 24 }); c.outline(INK); });
const tray = () => make(116, 60, (c) => { c.block(0, 22, 14, 38, GOLD, 3, { z: 22, edge: 3 }); c.block(102, 22, 14, 38, GOLD, 3, { z: 22, edge: 3 }); c.block(0, 14, 116, 10, IRON, 3.6, { z: 24, edge: 3 }); c.disc(58, 8, 8, 8, (i, j, d) => (d > 0.4 ? tone(GOLD, 3) : null), { z: 20 }); c.outline(INK); });
const flap = () => make(44, 10, (c) => { c.block(0, 1, 44, 8, GOLD, 3.4, { z: 24, edge: 2 }); c.ball(4, 4.5, 4, IRON, 4, { z: 28 }); });
const shutter = () => make(84, 184, (c) => { for (let y = 0; y < 184; y += 15) c.block(0, y, 84, 15, TEAL, 2.6 + (y / 15 % 2) * 0.4, { z: 12, edge: 3 }); c.disc(42, 78, 24, 24, (i, j, d) => (d > 0.7 ? GOLD[3] : tone(TEAL, 1.4)), { z: 20 }); c.block(28, 68, 28, 20, GOLD, 4, { z: 22, edge: 2 }); c.line(28, 68, 42, 80, GOLD[1], 2, { z: 26 }); c.line(56, 68, 42, 80, GOLD[1], 2, { z: 26 }); c.block(0, 172, 84, 12, GOLD, 2.4, { z: 20, edge: 3 }); });
const box = () => make(124, 196, (c) => { c.block(0, 0, 124, 196, WOOD, 3, { z: 24, edge: 5 }); c.block(12, 14, 100, 164, WOOD, 3.8, { z: 26, edge: 3 }); for (let y = 30; y < 90; y += 14) c.rect(26, y, 72, 5, WOOD[1], { z: 22 }); sign(c, 62, 106, "PARCELS", { w: 100 }); c.block(0, 184, 124, 12, GOLD, 2.6, { z: 30, edge: 3 }); });
const capsule = () => make(48, 20, (c) => { c.tube(12, 9.5, 36, 9.5, 8, 8, GOLD, 3, { z: 14, lx: 0.1 }); c.rect(16, 4, 16, 11, (i, j) => tone(R.paper, 3.4 - j / 5), { z: 20 }); for (const x of [4, 40]) c.rect(x, 1, 4, 18, R.red[3], { z: 20 }); });
const post = (k) => make(24, 16, (c) => letter(c, 3, 3, 0.1 * k, 40 + k));
export function all() { const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0)); return { post_left: cut(0, 1550), post_right: cut(1550, 1550), spring_coil: spring(), spring_foot: foot(), spring_plate: plate(), launcher: launcher(), launcher_found: found(), socket: socket(), force_dial: dial(), force_hand: hand(), parcel2: parcel(2, 36, 30), parcel5: parcel(5, 50, 40), tray: tray(), tray_flap: flap(), roll_shutter: shutter(), shutter_box: box(), capsule: capsule(), letter1: post(1), letter2: post(-2), letter3: post(3) }; }
