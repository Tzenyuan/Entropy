// The tram hall: two platforms, a long drop between them, and one hover tram.
// Positions are in game units; one unit is two pixels. 24 units are a metre.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK, tiles, stains, pipe, door, lampBar, poster, plant, rivets, vent } from "./parts.mjs";
import { write } from "./letters.mjs";
const STEEL = ramp("15183a", "23295a", "36407c", "4e5c9e", "7282c0", "9fafe2", "dbe6ff");
const TEAL = ramp("0b2338", "123c54", "1c5f74", "2f8c96", "5cc4bc", "b2f2e0");
const CREAM = ramp("4a3a5c", "77608a", "a88fae", "d6bfcb", "f4e4dc", "fffaf0");
const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
export const ROOM_W = 3000, ROOM_H = 800, Y = (u) => 760 - u * 2, F = Y(64);
const EDGE_L = 1000, EDGE_R = 2240;                                           // where the platforms are broken off

function neon(c, x, y, words, col, size = 2) { const w = words.length * 6 * size + 24; c.block(x - w / 2, y, w, 14 + size * 8, INK.length ? STEEL : STEEL, 1.4, { z: 14, edge: 3 }); write(c, x, y + 8, words, col, size, { centre: true, glow: 1 }); }
function arch(c, x, w, top) {                                                 // a tall opening onto the sky
  const cx = x + w / 2, r = w / 2;
  for (let j = -16; j < F - top; j++) for (let i = -16; i < w + 16; i++) { const inn = j >= r ? i >= 0 && i < w : Math.hypot(i - r, j - r) < r, out = j >= r || Math.hypot(i - r, j - r) < r + 16; if (!out) continue; if (inn) { const k = (top + j) * c.w + x + i; c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; } else c.dot(x + i, top + j, tone(CREAM, 2.2 + (i < 0 ? 1 : j < r ? 0.6 : -0.8) + ((Math.floor((j + i * 0.3) / 26)) % 2 ? 0.3 : 0)), 16); }
}
function platform(c, a, b, seed) {
  // the edge people stand on, a yellow line, and the wall of the platform below
  for (let x = a; x < b; x++) { for (let j = 0; j < 12; j++) c.dot(x, F + j, tone(STEEL, j < 2 ? 5.4 : 3.6 + ((x + j) % 64 < 2 ? -1.4 : 0) + (noise(x >> 1, j, seed) - 0.5) * 0.8), 12); for (let j = 12; j < 20; j++) c.dot(x, F + j, (x % 24) < 18 ? R.brass[3 + (j < 14 ? 1 : 0)] : STEEL[1], 14); }
  c.rect(a, F + 20, b - a, 40, (i, j) => tone(STEEL, 0.9 - j / 60 + (i % 96 < 3 ? 0.7 : 0)), { z: 2 });                                   // the slot the tram runs in
  c.rect(a, F + 60, b - a, ROOM_H - F - 60, (i, j) => { const row = Math.floor(j / 24), o = (i + row * 30) % 60; return tone(R.wall, (j % 24 < 2 || o < 2 ? 0.6 : 1.7 + (noise((i + row * 30) / 60 | 0, row, seed) - 0.5)) - j / 90); }, { z: 5 });
  c.block(a, F + 56, b - a, 8, STEEL, 3, { z: 10, edge: 2 });
}
export function room() {
  const c = new Canvas(ROOM_W, ROOM_H);
  for (const [x, w, s] of [[0, EDGE_L + 60, 3], [EDGE_R - 60, ROOM_W - EDGE_R + 60, 12]]) {
    tiles(c, x, 0, w, F, { seed: s, tw: 32, th: 32, broken: 0.78 }); stains(c, x + 20, 90, w - 40, F - 260, 14, s);
    c.rect(x, F - 150, w, 16, (i, j) => tone(TEAL, 3.6 - j / 7), { z: 8 }); c.rect(x, F - 130, w, 5, TEAL[2], { z: 7 }); c.rect(x, F - 60, w, 60, (i, j) => tone(TEAL, j < 4 ? 4 : 1.8 + ((i % 32) < 2 || j % 30 < 2 ? -1 : 0) + (noise(i >> 5, j / 30 | 0, s) - 0.5) * 0.8), { z: 6 });
    c.block(x, 0, w, 60, STEEL, 2, { z: 14, edge: 4 }); for (let i = 24; i < w; i += 64) c.rect(x + i, 14, 26, 30, STEEL[1], { z: 10 }); rivets(c, x + 10, 52, w - 20, 0, 32, STEEL);
  }
  arch(c, 520, 190, 180); arch(c, 760, 190, 180); arch(c, 2310, 170, 190);
  for (const [x, w] of [[520, 190], [760, 190], [2310, 170]]) { for (const i of [w / 3, w * 2 / 3]) c.rect(x + i, 190, 5, F - 250, STEEL[2], { z: 8 }); c.rect(x, 330, w, 5, STEEL[2], { z: 8 }); c.block(x - 10, F - 66, w + 20, 10, CREAM, 3, { z: 18, edge: 2 }); }
  for (const x of [470, 726, 966, 2280, 2510]) { c.block(x, 60, 30, F - 60, CREAM, 1.7, { z: 20, edge: 5 }); c.block(x - 8, 60, 46, 22, CREAM, 3, { z: 24, edge: 4 }); c.block(x - 8, F - 24, 46, 24, CREAM, 2.4, { z: 24, edge: 4 }); }
  door(c, 52, F, 84, 178); lampBar(c, 70, F - 206, 48); neon(c, 94, F - 252, "GARDEN", hex("7affc0")); door(c, 2838, F, 84, 178); lampBar(c, 2856, F - 206, 48); neon(c, 2880, F - 252, "WORKSHOPS", hex("7df3ff"));
  // --- the timetable, a clock that has stopped, posters, snacks and a bench
  c.block(216, F - 262, 168, 118, STEEL, 2, { z: 18, edge: 4 }); c.rect(226, F - 252, 148, 98, hex("0a1428"), { z: 10 }); write(c, 300, F - 246, "LINE 3", hex("ffcf7a"), 2, { centre: true, glow: 0.9 }); ["UPPER CITY", "GARDENS", "WORKSHOPS", "SKY BRIDGE"].forEach((w, k) => { write(c, 232, F - 222 + k * 16, w, hex("8fd8ff"), 1, { glow: 0.7 }); write(c, 338, F - 222 + k * 16, k === 2 ? "7 DAYS" : "- - -", k === 2 ? hex("ff8a6a") : hex("56689c"), 1, { glow: 0.8 }); });
  c.tube(430, 60, 430, 130, 4, 4, STEEL, 3); c.disc(430, 160, 34, 34, (i, j) => tone(R.brass, 3 - j / 18), { z: 18 }); c.disc(430, 160, 28, 28, CREAM[4], { z: 14, glow: 0.4 }); for (let k = 0; k < 12; k++) { const a = k / 6 * Math.PI; c.line(430 + Math.sin(a) * 22, 160 - Math.cos(a) * 22, 430 + Math.sin(a) * 26, 160 - Math.cos(a) * 26, INK, 2); } c.line(430, 160, 430, 141, INK, 3); c.line(430, 160, 443, 168, INK, 3);
  c.block(806, F - 168, 84, 168, R.red, 2.6, { z: 22, edge: 5, round: 6 }); c.rect(816, F - 156, 48, 104, hex("0e2036"), { z: 12, glow: 0.35 }); for (let k = 0; k < 4; k++) c.rect(816, F - 132 + k * 26, 48, 3, STEEL[4], { z: 16 }); c.block(830, F - 116, 16, 9, CREAM, 3, { z: 16 }); c.rect(870, F - 150, 12, 40, hex("7df3ff"), { z: 18, glow: 0.8 }); c.rect(818, F - 38, 46, 16, INK, { z: 14 }); write(c, 848, F - 48, "SNACKS", CREAM[4], 1, { centre: true });
  for (const x of [620, 2600]) { c.block(x, F - 44, 150, 9, R.wood, 4, { z: 22, edge: 3 }); c.block(x, F - 78, 150, 8, R.wood, 3, { z: 18, edge: 3 }); c.block(x, F - 66, 150, 8, R.wood, 3, { z: 18, edge: 3 }); for (const i of [14, 128]) { c.block(x + i, F - 80, 8, 80, STEEL, 2, { z: 16 }); } }
  poster(c, 2570, F - 268, 84, 118, 2); poster(c, 2700, F - 262, 74, 104, 1); plant(c, 980, F, 1.2, 4); plant(c, 2790, F, 1.3, 6); vent(c, 1010, 120, 40, 60);
  for (const [x, l] of [[180, 90], [560, 60], [900, 70], [2420, 80], [2740, 90]]) { c.line(x, 60, x, 60 + l, STEEL[3], 3, { z: 10 }); c.poly([[x - 22, 72 + l], [x + 22, 72 + l], [x + 12, 58 + l], [x - 12, 58 + l]], (i, j, u) => tone(R.rust, 4 - u * 2), { z: 18 }); c.rect(x - 14, 72 + l, 28, 4, hex("ffe0a0"), { z: 14, glow: 1 }); }
  platform(c, 0, EDGE_L, 2); platform(c, EDGE_R, ROOM_W, 6);
  // --- broken edges over the drop: walls, roof and platform end in rubble
  const q = random(8);
  for (const [x, s] of [[EDGE_L, 1], [EDGE_R, -1]]) {
    const at = (y) => x + s * ((smooth(y, 3, 44, x) - 0.5) * 80 + (smooth(y, 5, 10, x) - 0.5) * 24 + (y < F ? 30 : -Math.min(60, (y - F) * 0.4)));
    for (let y = 0; y < ROOM_H; y++) { const e = Math.round(at(y)), end = s > 0 ? Math.min(ROOM_W, EDGE_L + 200) : Math.max(0, EDGE_R - 200); for (let i = s > 0 ? e : end; s > 0 ? i < end : i < e; i++) { const k = y * c.w + i; c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; } for (let k = 1; k < 9; k++) if (c.at(e - s * k, y)) c.dot(e - s * k, y, tone(R.brick, 3.4 - k / 3 + (noise(k, y >> 2) - 0.5) * 2), 14); }
    for (let k = 0; k < 10; k++) { const y = [18, 40, 90, 200, 330, F + 6, F + 26, F + 70, F + 100, F + 130][k], e = at(y), l = 14 + q(44); c.line(e - s * 10, y, e + s * l, y + q(-10, 22), k % 3 ? STEEL[4] : R.rust[4], k % 2 ? 3 : 4, { z: 14 }); }
    for (const [y, l, d] of [[56, 150, 40], [20, 100, 60], [F + 40, 90, 30]]) c.cable(at(y) - s * 8, y, at(y) + s * d, y + l, 14, R.dark, 5, { base: 3 });
  }
  return c;
}
// A tile of the light rail, a sensor post, the platform doors, and the tram.
export const rail = () => make(96, 26, (c) => { c.block(0, 6, 96, 12, STEEL, 2.6, { z: 14, edge: 3 }); c.rect(0, 9, 96, 4, (i) => mix(R.cyan[3], R.cyan[4], 0.5 + 0.5 * Math.sin(i / 96 * 6.283)), { z: 18, glow: 1 }); c.block(42, 2, 12, 22, STEEL, 4, { z: 22, edge: 3 }); });
export const stay = () => make(16, 666, (c) => { c.line(8, 0, 8, 666, STEEL[3], 3, { z: 6 }); c.line(7, 0, 7, 666, STEEL[5], 1, { z: 8 }); });
export const post = () => make(48, 230, (c) => { c.block(20, 40, 8, 190, STEEL, 2.6, { z: 10, edge: 2 }); c.block(0, 0, 48, 40, STEEL, 2.2, { z: 18, edge: 4, round: 4 }); c.rect(6, 7, 36, 26, hex("0a1428"), { z: 12 }); c.block(14, 200, 20, 16, R.brass, 3, { z: 16, edge: 2 }); });
export const banner = () => make(420, 44, (c) => { c.block(0, 0, 420, 44, STEEL, 2, { z: 16, edge: 4 }); write(c, 210, 14, "SPEED TEST: 8 M/S, HANDS OFF", hex("ffe59b"), 2, { centre: true, glow: 0.9 }); });
export const doorHalf = () => make(56, 190, (c) => { c.rect(0, 0, 56, 190, (i, j) => { const s = (i + j * 0.8) % 70; return mix([80, 130, 190], [190, 230, 255], s < 16 ? 0.5 : 0.1); }, { a: 0.42, z: 4 }); for (const x of [0, 50]) c.block(x, 0, 6, 190, STEEL, 4, { z: 14, edge: 2 }); c.block(0, 0, 56, 8, STEEL, 4, { z: 14, edge: 2 }); c.block(0, 92, 56, 8, STEEL, 3, { z: 14, edge: 2 }); c.block(0, 180, 56, 10, R.brass, 3, { z: 14, edge: 2 }); });
export const screenWall = (w) => make(w, 190, (c) => { for (let x = 0; x < w; x += 64) { const n = Math.min(64, w - x); c.rect(x, 0, n, 190, (i, j) => { const s = (x + i + j * 0.8) % 90; return mix([80, 130, 190], [190, 230, 255], s < 18 ? 0.5 : 0.08); }, { a: 0.3, z: 4 }); c.block(x, 0, 6, 190, STEEL, 3.4, { z: 14, edge: 2 }); } c.block(0, 0, w, 9, STEEL, 4, { z: 16, edge: 2 }); c.block(0, 182, w, 8, STEEL, 3, { z: 16, edge: 2 }); });
export const doorSign = () => make(130, 40, (c) => { c.block(0, 0, 130, 40, STEEL, 2.2, { z: 18, edge: 4, round: 4 }); c.rect(7, 7, 116, 26, hex("0a1428"), { z: 12 }); });
export const tramBack = () => make(236, 168, (c) => {                         // rails, lamp post, seat and lever stand
  c.block(4, 128, 228, 14, STEEL, 3, { z: 12, edge: 3 });
  for (const x of [8, 78, 150, 222]) c.tube(x, 132, x, 84, 3.4, 3.4, R.brass, 3.4, { z: 12 }); for (const y of [86, 106]) c.tube(8, y, 222, y, 3, 3, R.brass, 3.6, { z: 13 });
  for (const x of [14, 218]) { c.tube(x, 130, x, 26, 4, 3.4, STEEL, 3.4, { z: 14 }); c.block(x - 10, 6, 20, 22, R.brass, 3, { z: 18, edge: 3, round: 4 }); c.rect(x - 6, 10, 12, 14, hex("ffe6ac"), { z: 14, glow: 1 }); }
  c.block(26, 104, 62, 10, R.wood, 4, { z: 18, edge: 3 }); c.block(26, 114, 8, 18, R.wood, 2, { z: 14 }); c.block(78, 114, 8, 18, R.wood, 2, { z: 14 }); c.block(26, 78, 62, 8, R.wood, 3, { z: 15, edge: 2 });
  c.block(150, 104, 30, 28, R.rust, 3, { z: 20, edge: 3 }); c.rect(156, 110, 18, 10, INK, { z: 12 });
});
export const tramFront = () => make(244, 56, (c) => {
  c.block(0, 0, 244, 10, R.wood, 4, { z: 24, edge: 3 }); c.poly([[4, 10], [240, 10], [226, 40], [18, 40]], (x, y) => tone(R.red, 4 - (y - 10) / 12), { z: 22 }); c.rect(14, 18, 216, 4, CREAM[4], { z: 24 }); write(c, 122, 26, "AETHER TRAMS", CREAM[4], 1, { centre: true });
  for (const x of [40, 122, 204]) { c.block(x - 20, 38, 40, 10, STEEL, 3, { z: 20, edge: 2 }); c.rect(x - 16, 47, 32, 5, R.cyan[4], { z: 16, glow: 1 }); }
  for (const x of [6, 238]) c.ball(x, 26, 6, R.brass, 3.4, { z: 26, glow: 0.4 });
});
export const lever = () => make(16, 64, (c) => { c.line(8, 62, 8, 14, STEEL[5], 4, { z: 14 }); c.ball(8, 9, 7, R.red, 3, { z: 18 }); });
const FUR = ramp("5a2c22", "8e4a2c", "c97a3c", "f0ac5c", "ffd9a0");
export const cat = (k) => make(52, 34, (c) => {                               // 0 and 1 asleep, 2 awake
  const up = k === 1 ? 1 : 0, awake = k === 2; c.tube(16, 24 - up, 32, 24 - up, 9, 8, FUR, 2.4, { z: 10 }); for (const x of [16, 22, 28]) c.line(x, 15 - up, x + 2, 21 - up, FUR[1], 2, { z: 12 }); c.tube(8, 28, 20, 31, 3, 3, FUR, 2, { z: 13 }); c.tube(20, 31, 34, 31, 3, 2.4, FUR, 2.4, { z: 13 });
  const hx = awake ? 39 : 38, hy = awake ? 14 : 24; c.ball(hx, hy, 7, FUR, 3, { z: 16 }); for (const s of [-1, 1]) c.poly([[hx + s * 6, hy - 3], [hx + s * 5, hy - 11], [hx + s * 1, hy - 6]], FUR[2], { z: 18 });
  if (awake) { c.tube(34, 26, hx - 1, hy + 4, 5, 5, FUR, 2.6, { z: 12 }); for (const s of [-1, 1]) c.rect(hx + s * 3 - 1 + (s > 0 ? 0 : -1), hy - 2, 3, 3, hex("aaff9a"), { z: 20, glow: 0.8 }); } else for (const s of [-1, 1]) c.line(hx + s * 3 - 1, hy, hx + s * 3 + 1, hy, INK, 1, { z: 20 });
  c.rect(hx - 1, hy + 2, 2, 1, hex("ff9fb0"), { z: 21 }); c.outline(INK); });
export const wind = () => make(90, 3, (c) => { for (let x = 0; x < 90; x++) c.dot(x, 1, [170, 220, 255], 0, 0, Math.sin(x / 90 * Math.PI)); });
export function all() {
  const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0));
  const out = { hall_left: cut(0, 1200), hall_right: cut(2040, 960), rail: rail(), stay: stay(), sensor: post(), banner: banner(), pdoor: doorHalf(), pscreen_l: screenWall(300), pscreen_r: screenWall(92), door_sign: doorSign(), tram_back: tramBack(), tram_front: tramFront(), tram_lever: lever(), wind: wind() };
  for (let k = 0; k < 3; k++) out["cat" + (k + 1)] = cat(k); return out;
}
