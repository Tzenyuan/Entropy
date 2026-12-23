// The Gravity Core's shaft: a round well through the middle of the city, and
// the platform that falls down it. The platform stays still on the screen
// while the wall slides past, so the wall is made of pieces that repeat.
// Positions are in game units; one unit is two pixels, and 24 units are a metre.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK, tiles, stains, floor, pipe, door, lampBar, rivets, plant, poster } from "./parts.mjs";
import { write } from "./letters.mjs";

const W = 1640, T = 576, MID = 960, RADIUS = 668;                             // the shaft's middle is at 480 units
const WALL = ramp("0e1030", "181b45", "242a5e", "333c7c", "46529b", "6070ba", "8797d8", "b9c6f2");
const STEEL = ramp("15183a", "23295a", "36407c", "4e5c9e", "7282c0", "9fafe2", "dbe6ff");
const CORE = ramp("0f3f7a", "1f7fc4", "46c8ff", "a8f0ff", "ffffff");
const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };

// Cloudy noise that joins up with itself, so the pieces of wall stack.
const cloud = (x, y, size, seed) => { const t = y / T; return smooth(x, y + T, size, seed) * (1 - t) + smooth(x, y, size, seed) * t; };

// One 12 metre piece of the round wall. "round" turns a place across the
// picture into a place along the curved wall, so panels get narrower at the sides.
export function wall(kind) {
  const c = new Canvas(W, T), wrap = (v, n) => ((v % n) + n) % n;
  const hole = (x, y) => { const dx = (x - 1010) / 236, dy = (y - 292) / 190, r = Math.hypot(dx, dy); return r + (smooth(x, y, 46, 21) - 0.5) * 0.62 + (smooth(x, y, 13, 22) - 0.5) * 0.24; };
  for (let y = 0; y < T; y++) for (let x = 0; x < W; x++) {
    const s = (x - MID) / RADIUS;
    if (Math.abs(s) >= 1) {                                                   // the shaft's edge, cut through
      const e = Math.min(Math.abs(x - (s < 0 ? MID - RADIUS : MID + RADIUS)), 200);
      c.dot(x, y, tone(STEEL, e < 5 ? 5 : e < 22 ? 2.4 : e < 26 ? 0 : 0.7 + (cloud(x, y, 40, 3) - 0.5) * 1.6 + dither(x, y) * 0.4), e < 24 ? 12 : 3); continue;
    }
    const angle = Math.asin(s), round = angle * RADIUS + 2112, face = Math.cos(angle), v = wrap(y - face * 26, T);
    const rib = round % 528, u = round % 132, q = v % 144, col = Math.floor(round / 132), row = Math.floor(v / 144);
    if (kind === 2) { const h = hole(x, y); if (h < 0.82) continue; if (h < 0.94) { c.dot(x, y, tone(R.brick, 1.4 + (0.94 - h) * 22 + (noise(x >> 3, y >> 2) - 0.5) * 1.6), 6); continue; } }
    let t, z = 4;
    if (rib < 40) { t = rib < 4 ? 5.6 : rib > 35 ? 0.6 : rib > 12 && rib < 27 ? 1.6 : 3.4; z = rib > 12 && rib < 27 ? 9 : 14; if (q < 6 && rib > 4) t += 1.2; }
    else if (q < 4) { t = 0.2; z = 1; } else if (u < 3) { t = 0.4; z = 1; }
    else {
      t = 2.6 + (noise(col, row, kind) - 0.5) * 1.3 + (cloud(round, v, 90, 5) - 0.5) * 2.2 + (q < 9 ? 1.5 : q > 138 ? -1.1 : 0) + (u < 7 ? 0.8 : u > 128 ? -0.9 : 0);
      if (noise(col, row, 6 + kind) > 0.72 && u > 22 && u < 112 && q > 34 && q < 116) { const l = Math.floor((q - 34) / 9); t = (q - 34) % 9 < 5 ? 0.3 : 4; z = (q - 34) % 9 < 5 ? 2 : 7; if (l === 9) t = 1; }   // slotted vents
      if (cloud(round, v, 26, 9) > 0.73) t -= 1.1;
    }
    c.dot(x, y, tone(WALL, t * (0.36 + 0.64 * face ** 0.7) + dither(x, y) * 0.55), z);
  }
  const at = (round) => MID + Math.sin((round - 2112) / RADIUS) * RADIUS, bow = (round) => Math.cos((round - 2112) / RADIUS) * 26;
  for (const round of [1386, 1914, 2442, 2970]) {                             // tall lamps between the ribs
    const x = at(round), w = 10 * Math.cos((round - 2112) / RADIUS) + 2; if (kind === 2 && Math.abs(x - 1010) < 270) continue;
    for (const top of [54, 342]) { const y = top + bow(round); c.block(x - w - 5, y - 8, w * 2 + 10, 136, STEEL, 2, { z: 12, edge: 3 }); c.rect(x - w + 2, y, w * 2 - 4, 120, STEEL[0], { z: 9 }); }
  }
  if (kind === 2) {                                                           // torn steel round the hole
    const q = random(31); for (let k = 0; k < 26; k++) { const a = k / 26 * 6.283 + q(-0.1, 0.1); let r = 0.7; while (hole(1010 + Math.cos(a) * r * 236, 292 + Math.sin(a) * r * 190) < 0.86 && r < 2) r += 0.02; const x = 1010 + Math.cos(a) * r * 236, y = 292 + Math.sin(a) * r * 190, l = 18 + q(44); if (y < 20 || y > T - 20) continue; c.line(x, y, x - Math.cos(a) * l + q(-8, 8), y - Math.sin(a) * l + q(-4, 14), k % 3 ? R.rust[3] : STEEL[4], k % 2 ? 3 : 4, { z: 10 }); }
    c.cable(860, 142, 930, 300, 46, R.dark, 6, { base: 3 }); c.cable(1130, 160, 1190, 330, 40, R.dark, 5, { base: 3 });
  }
  if (kind === 3) {                                                           // pumps and pipes
    for (const [x, r, rm] of [[700, 17, R.rust], [748, 11, STEEL], [1176, 13, STEEL], [1214, 20, R.rust]]) { c.tube(x, -20, x, T + 20, r, r, rm, 2.6, { z: 16, lx: 0.7, contrast: 2.6 }); for (const y of [96, 384]) c.tube(x, y, x, y + 14, r + 5, r + 5, rm, 3.4, { z: 20 }); }
    for (const [x, r] of [[700, 17], [748, 11], [1176, 13], [1214, 20]]) for (const y of [0, T - 26]) { c.block(x - r - 12, y, r * 2 + 24, 26, STEEL, 2, { z: 26, edge: 3, round: 4 }); rivets(c, x - r - 5, y + 13, r * 2 + 10, 0, r + 4, STEEL); }   // where they go into the wall
    c.disc(960, 288, 118, 118, (i, j) => tone(STEEL, 3 + (i * 0.4 - j) / 60), { z: 14 }); c.disc(960, 288, 102, 102, STEEL[0], { z: 4 });
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283; c.poly([[960 + Math.cos(a) * 14, 288 + Math.sin(a) * 14], [960 + Math.cos(a + 0.12) * 98, 288 + Math.sin(a + 0.12) * 98], [960 + Math.cos(a + 0.62) * 96, 288 + Math.sin(a + 0.62) * 96]], (x, y, u) => tone(STEEL, 1.4 + u * 2.4), { z: 9 }); }
    c.ball(960, 288, 22, STEEL, 3, { z: 16 }); for (let k = 0; k < 12; k++) c.ball(960 + Math.cos(k / 12 * 6.283) * 110, 288 + Math.sin(k / 12 * 6.283) * 110, 3.4, STEEL, 5, { z: 18 });
    for (const x of [724, 1194]) { c.block(x - 34, 470, 68, 54, R.rust, 2, { z: 24, round: 6, edge: 3 }); c.disc(x, 497, 15, 15, hex("d9c7a2"), { z: 24, glow: 0.15 }); c.line(x, 497, x + 7, 488, hex("a3353c"), 2, { z: 26 }); }
  }
  return c;
}
// The light inside a tall lamp. It is white, so the game can turn it orange or green.
export const shaftLamp = () => make(20, 120, (c) => { c.rect(0, 0, 20, 120, (i, j) => (j % 24 < 3 ? [70, 70, 70] : i > 2 && i < 17 ? [255, 255, 255] : [190, 190, 190]), { z: 13, glow: 1 }); });
// A docking ring seen a little from above: the far half is behind the platform
// and the near half in front of it.
const RX = 590, RY = 58, RING_W = 1300, RING_H = 210;
function collar(c, near) {
  const cx = RING_W / 2, cy = 88;
  for (let k = 0; k < 3000; k++) {
    const a = k / 3000 * Math.PI, x = cx + Math.cos(a) * RX, y = cy + (near ? 1 : -1) * Math.sin(a) * RY, seg = Math.floor(a / Math.PI * 26), tall = near ? 46 : 30, light = Math.sin(a);
    const stripe = seg % 2 === 0, gap = (a / Math.PI * 26) % 1 < 0.05;
    for (let j = 0; j < tall; j++) for (let i = 0; i < 2; i++) {
      const t = j < 4 ? 6 : j < 7 ? 1 : j > tall - 4 ? 0.6 : gap ? 0.4 : 2.2 + light * 1.4 - j / tall;
      const band = j > 11 && j < (near ? 25 : 19) && stripe && !gap;
      c.dot(x + i, y + j, band ? (near ? R.brass[4] : R.brass[2]) : tone(STEEL, t), near ? 12 + light * 8 - (j < 4 ? 0 : 3) : 7);
    }
    if (near) for (let j = 0; j < 9; j++) c.dot(x, y - 9 + j, tone(STEEL, 5 - j * 0.4), 14);
  }
}
export const ringBack = () => make(RING_W, RING_H, (c) => { collar(c, false); });
export const ringFront = () => make(RING_W, RING_H, (c) => { collar(c, true); });
export const ringLamp = () => make(28, 20, (c) => { c.block(0, 4, 28, 16, STEEL, 2, { z: 10, round: 4 }); c.rect(4, 0, 20, 11, (i, j) => (j < 4 || (i > 3 && i < 13) ? [255, 255, 255] : [206, 206, 206]), { z: 14, glow: 1, round: 4 }); });
// The clamps: heavy steel hands that close on the platform's edges.
export const jaw = () => make(120, 88, (c) => {
  c.block(0, 26, 62, 38, R.rust, 3, { z: 14, edge: 4, round: 6 }); for (let x = 8; x < 58; x += 12) c.rect(x, 34, 5, 22, R.rust[1], { z: 10 });
  c.tube(58, 45, 92, 45, 10, 10, STEEL, 4, { z: 16 }); c.poly([[78, 14], [112, 4], [118, 18], [96, 30], [96, 60], [118, 72], [112, 86], [78, 76]], (x, y, u) => tone(STEEL, 5 - u * 2.6), { z: 20 });
  for (let j = 0; j < 4; j++) for (const y of [6, 74]) c.line(98 + j * 5, y, 102 + j * 5, y + 9, R.brass[4], 2, { z: 22 }); c.ball(86, 45, 7, R.brass, 3, { z: 24 }); c.outline(INK);
});
// The marks painted above each ring, in metres.
export const ruler = () => make(92, 610, (c) => {
  c.rect(30, 0, 34, 610, (i, j) => tone(STEEL, i < 3 ? 5 : i > 30 ? 0.6 : 1.6 + dither(i, j) * 0.5), { z: 12 });
  for (let m = 0; m <= 12; m++) { const y = 588 - m * 48, big = m % 3 === 0; c.rect(big ? 22 : 40, y - 2, big ? 50 : 24, big ? 5 : 3, big ? R.paper[4] : R.paper[1], { z: 14, glow: big ? 0.7 : 0.3 }); if (big) { c.block(0, y - 38, 56, 28, R.dark, 2, { z: 16, edge: 2, round: 4 }); write(c, 28, y - 31, String(m), m ? hex("ffe59b") : hex("8df0b0"), 2, { centre: true, glow: 1 }); } }
});
// The top of the shaft, where the bridge comes out. It slides up and away.
export function gallery() {
  const H = 1200, c = new Canvas(640, H), Y = (u) => 800 - u * 2, F = Y(64);     // from -200 to 400
  tiles(c, 0, 0, 300, F, { seed: 23, tw: 40, th: 40, broken: 0.72 }); stains(c, 0, 20, 300, F - 160, 14, 8);
  c.rect(0, F - 92, 300, 92, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0)), { z: 5 });
  pipe(c, 0, 118, 300, 118, 11, R.rust, 130); pipe(c, 0, 150, 300, 150, 6, R.metal, 100);
  door(c, 52, F, 84, 178); lampBar(c, 70, F - 206, 48); write(c, 94, F - 226, "SKY BRIDGE", R.paper[2], 1, { centre: true });
  c.block(176, F - 128, 88, 58, R.brass, 3, { z: 14, edge: 3 }); write(c, 220, F - 118, "GRAVITY CORE", R.brass[0], 1, { centre: true }); write(c, 220, F - 104, "DESIGNED BY", R.brass[1], 1, { centre: true });
  for (let k = 0; k < 16; k++) c.line(186 + noise(k, 1) * 20, F - 92 + noise(k, 2) * 12, 236 + noise(k, 3) * 20, F - 92 + noise(k, 4) * 12, k % 3 ? R.brass[1] : R.brass[5], 1.4, { z: 11 });
  c.block(288, 0, 26, F, STEEL, 3, { z: 16, edge: 4 }); for (let y = 20; y < F; y += 44) c.ball(301, y, 3, STEEL, 5, { z: 20 });
  c.block(276, F - 262, 50, 26, STEEL, 4, { z: 22, edge: 3 });
  floor(c, 0, F, 598, 92, 9); c.rect(300, F + 88, 298, 8, STEEL[0], { z: 4 });
  for (let i = 0; i < 40; i++) for (let j = 0; j < 14; j++) c.dot(556 + i, F + 1 + j, (i + j) % 16 < 8 ? R.brass[4] : R.dark[1], 8);
  for (let k = 0; k < 4; k++) c.line(310, F + 210 - k * 6, 560 - k * 6, F + 84, STEEL[3 - (k >> 1)], 6, { z: 10 });
  c.rect(0, F + 92, 300, H - F - 92, (i, j) => tone(R.dark, 1.4 + (smooth(i, j, 34, 4) - 0.5) * 2 + ((j % 96) < 3 ? -1 : 0) + (i > 294 ? 2 : 0)), { z: 5 }); c.block(286, F + 92, 28, H - F - 92, STEEL, 2, { z: 14, edge: 4 });
  for (const [x, l] of [[330, 60], [420, 96], [510, 44]]) c.cable(x, F + 78, x + 22, F + 78 + l, 20, R.dark, 5, { base: 3 });
  c.tube(330, F - 74, 470, F - 74, 4, 4, R.brass, 3.4, { z: 14 }); for (const x of [336, 400, 464]) { c.tube(x, F - 72, x, F - 4, 3, 3.4, STEEL, 3, { z: 9 }); }
  return c;
}
// The platform: a heavy deck with an engine under it and the core on top.
export const DECK_W = 720;
export const deck = () => make(DECK_W, 190, (c) => {
  const w = DECK_W, F = 8;
  c.rect(6, 0, w - 12, 20, (i, j) => { const s = (((i - j * 0.9) % 88) + 88) % 88; return j > 15 ? tone(STEEL, 6 - (j - 15) * 0.6) : s < 2 ? STEEL[1] : tone(STEEL, 3.2 + j * 0.05 + (smooth(i * 0.4, j * 3, 20, 5) - 0.5) * 2); }, { z: 6 });
  c.block(0, F + 12, w, 42, STEEL, 3, { z: 16, edge: 4 }); for (let i = 0; i < w; i++) for (let j = 0; j < 15; j++) c.dot(i, F + 25 + j, (i + j) % 34 < 17 ? R.brass[4] : R.dark[1], 18); rivets(c, 14, F + 18, w - 28, 0, 34, STEEL);
  for (const s of [0, 1]) { const x = s ? w - 34 : 0; c.block(x, F + 4, 34, 60, R.rust, 3, { z: 22, edge: 3, round: 6 }); c.ball(x + 17, F + 34, 11, STEEL, 3.6, { z: 24 }); c.ball(x + 17, F + 34, 4, STEEL, 1, { z: 28 }); }
  c.poly([[60, F + 54], [w - 60, F + 54], [w - 150, F + 92], [150, F + 92]], (x, y, u) => tone(STEEL, 2.6 - (y - F - 54) / 22 + ((x % 60) < 3 ? 1.4 : 0)), { z: 10 });
  for (const x of [w / 2 - 168, w / 2, w / 2 + 168]) {                          // three engine bells
    c.block(x - 32, F + 72, 64, 30, R.rust, 3, { z: 20, edge: 3 }); c.poly([[x - 24, F + 102], [x + 24, F + 102], [x + 44, F + 158], [x - 44, F + 158]], (i, j, u) => tone(STEEL, 4.8 - u * 3.8 - ((j - F) % 14 < 3 ? 1 : 0)), { z: 18 });
    c.rect(x - 40, F + 152, 80, 6, (i) => mix(CORE[2], CORE[3], Math.sin(i / 80 * 3.14)), { z: 16, glow: 0.9 }); c.rect(x - 26, F + 80, 52, 4, R.rust[5], { z: 24 });
  }
  c.cable(100, F + 66, 200, F + 96, 26, R.dark, 7, { base: 3 }); c.cable(w - 100, F + 66, w - 200, F + 96, 26, R.dark, 7, { base: 3 });
});
// The frame that holds the core, and the core itself, turning.
export const cradle = () => make(240, 236, (c) => {
  const m = 120, y0 = 104;
  c.block(m - 84, 206, 168, 30, STEEL, 3, { z: 14, edge: 4, round: 4 }); c.block(m - 58, 184, 116, 24, R.rust, 3, { z: 16, edge: 3 }); for (let i = -48; i < 50; i += 16) c.rect(m + i, 190, 7, 12, i === 0 ? CORE[3] : R.rust[1], { z: 14, glow: i === 0 ? 1 : 0 });
  for (const s of [-1, 1]) { for (let k = 0; k < 60; k++) { const a = -0.72 + k / 60 * 2.05; c.tube(m + s * Math.cos(a) * 98, y0 + Math.sin(a) * 98, m + s * Math.cos(a + 0.04) * 98, y0 + Math.sin(a + 0.04) * 98, 9 - Math.abs(a - 0.2) * 1.6, 9 - Math.abs(a - 0.2) * 1.6, STEEL, 3.4, { z: 14 }); } c.ball(m + s * 98, y0, 12, R.brass, 3, { z: 24 }); c.ball(m + s * 98, y0, 5, CORE, 3, { z: 30, glow: 1 }); }
  c.outline(INK);
});
export const core = (n, count = 16) => make(200, 200, (c) => {
  const m = 99.5, p = n / count * Math.PI * 2;
  const hoop = (r, tilt, turn, near, col, wide) => { for (let k = 0; k < 900; k++) { const a = k / 900 * 6.283, x = Math.cos(a) * r, d = Math.sin(a), y = d * r * tilt; if ((d > 0) !== near) continue; const i = x * Math.cos(turn) - y * Math.sin(turn), j = x * Math.sin(turn) + y * Math.cos(turn); for (let q = -wide; q <= wide; q++) c.dot(m + i, m + j + q, tone(col, (near ? 4.4 : 2) - q * 0.7 - (k % 75 < 4 ? 2 : 0)), near ? 14 : 2, k % 75 > 30 && k % 75 < 46 && Math.abs(q) < 2 ? 1 : 0); } };
  hoop(88, 0.22 + 0.1 * Math.sin(p), 0.5 + 0.12 * Math.sin(p), false, STEEL, 4); hoop(76, 0.3 + 0.12 * Math.cos(p), -0.6 + 0.1 * Math.cos(p), false, R.brass, 3);
  c.disc(m, m, 52, 52, (i, j, d) => {
    const z = Math.sqrt(Math.max(0, 1 - d)), long = Math.atan2(i / 52, z) + p / 2, lat = j / 52, swirl = Math.sin(long * 4 + Math.sin(lat * 5 + p) * 1.6 + lat * 3) * 0.5 + Math.sin(long * 2 - lat * 7) * 0.4;
    return tone(CORE, 1.3 + z * 2.1 + swirl * 0.9 + dither(i, j) * 0.6);
  }, { z: 8, glow: 1 });
  c.disc(m - 15, m - 19, 11, 7, [255, 255, 255], { a: 0.7, glow: 1 });
  hoop(88, 0.22 + 0.1 * Math.sin(p), 0.5 + 0.12 * Math.sin(p), true, STEEL, 4); hoop(76, 0.3 + 0.12 * Math.cos(p), -0.6 + 0.1 * Math.cos(p), true, R.brass, 3);
});
// The control post: a big lever in a toothed arc, and a pen recorder above it.
export const quadrant = () => make(150, 96, (c) => {
  c.block(26, 72, 98, 24, STEEL, 3, { z: 14, edge: 3 }); c.block(44, 40, 62, 36, R.rust, 3, { z: 16, edge: 3, round: 5 });
  for (let k = 0; k <= 80; k++) { const a = -0.95 + k / 80 * 1.9; c.tube(75 + Math.sin(a) * 62, 74 - Math.cos(a) * 62, 75 + Math.sin(a) * 62 + 0.1, 74 - Math.cos(a) * 62, 5, 5, R.brass, 3, { z: 12 }); }
  for (let k = -2; k <= 2; k++) { const a = k * 0.42; c.line(75 + Math.sin(a) * 56, 74 - Math.cos(a) * 56, 75 + Math.sin(a) * 70, 74 - Math.cos(a) * 70, k ? R.paper[3] : hex("8df0b0"), 3, { z: 18, glow: k ? 0.2 : 1 }); }
  c.outline(INK);
});
export const lever = () => make(32, 148, (c) => { c.tube(16, 28, 16, 132, 4.4, 6, STEEL, 4.4, { z: 18 }); c.tube(16, 60, 16, 84, 7, 7, R.dark, 3, { z: 20 }); c.ball(16, 16, 14, R.red, 2.8, { z: 26 }); c.ball(16, 132, 10, R.brass, 3, { z: 24 }); c.outline(INK); });
export const panel = () => make(276, 132, (c) => {
  for (const x of [22, 242]) c.block(x, 112, 12, 20, STEEL, 3, { z: 8 });
  c.block(0, 0, 276, 116, STEEL, 3, { z: 14, round: 8, edge: 4 }); rivets(c, 10, 9, 256, 98, 64, STEEL);
  c.rect(14, 16, 142, 84, (i, j) => (j === 56 ? hex("3f9c6a") : i % 24 === 0 || j % 14 === 0 ? hex("12304a") : hex("08182a")), { z: 6, glow: 0.8 });       // the pen's screen: green is standing still
  write(c, 20, 21, "SPEED", hex("6fb4d8"), 1, { glow: 1 }); write(c, 20, 77, "STILL", hex("7be8a4"), 1, { glow: 1 });
  c.rect(164, 16, 98, 84, (i, j) => (j === 42 ? hex("1c3f5c") : j % 3 ? hex("08182a") : hex("0b2036")), { z: 6, glow: 0.7 });
  write(c, 170, 21, "SPEED", hex("6fb4d8"), 1, { glow: 1 }); write(c, 170, 64, "NEXT RING", hex("6fb4d8"), 1, { glow: 1 });
});
export const railEnd = () => make(56, 84, (c) => { for (const x of [8, 46]) c.tube(x, 8, x, 80, 3, 3.6, STEEL, 3.4, { z: 9 }); c.tube(6, 8, 48, 8, 4, 4, R.brass, 3.4, { z: 14 }); for (const y of [24, 48]) { c.block(4, y, 48, 17, STEEL, 2, { z: 14, edge: 2 }); for (let i = 6; i < 50; i++) for (let j = 2; j < 15; j++) c.dot(i, y + j, (i + j) % 20 < 10 ? R.brass[4] : R.dark[1], 15); } c.outline(INK); });
export const pointer = () => make(40, 22, (c) => { c.poly([[0, 11], [18, 0], [18, 7], [40, 7], [40, 15], [18, 15], [18, 22]], hex("ffe59b"), { z: 16, glow: 1 }); });
export const flame = (n) => make(84, 220, (c) => { for (let j = 0; j < 220; j++) { const t = j / 220, w = 36 * (1 - t) ** 0.7 * (0.82 + 0.18 * Math.sin(j * 0.13 - n * 2.1)); for (let i = -42; i < 42; i++) { const d = Math.abs(i + Math.sin(j * 0.09 - n * 1.57) * t * 7) / Math.max(1, w); if (d < 1) { const a = (1 - d) ** 0.8 * (1 - t) ** 1.1; c.dot(42 + i, j, d < 0.35 && t < 0.5 ? [225, 252, 255] : d < 0.7 ? CORE[2] : [96, 96, 255], 0, 1, Math.round(a * 12 + dither(i, j) * 0.8) / 12); } } } });
export const streak = () => make(4, 160, (c) => { for (let j = 0; j < 160; j++) c.rect(0, j, 4, 1, [190, 215, 255], { glow: 1, a: Math.max(0.01, Math.sin(j / 160 * Math.PI) * 0.6) }); });
// Pieces of broken rings and wall, falling a little slower than we do.
export const wreck = (n) => make(150, 110, (c) => {
  const q = random(n + 40);
  if (n < 3) { for (let k = 0; k < 90; k++) { const a = -0.5 - n * 0.3 + k / 90 * (1 + n * 0.25), r = 116; c.tube(20 + Math.cos(a) * r, 78 + Math.sin(a) * r, 21 + Math.cos(a) * r, 78 + Math.sin(a) * r, 13, 13, STEEL, 3 + (k % 18 < 3 ? -2 : 0), { z: 8 }); if (k % 18 < 9) c.dot(20 + Math.cos(a) * r, 78 + Math.sin(a) * r, R.brass[4], 22); } for (let k = 0; k < 4; k++) c.line(110, 60 + k * 9, 128 + q(16), 66 + k * 10 + q(8), R.rust[3], 3, { z: 8 }); }
  else { const p = Array.from({ length: 8 }, (_, k) => { const a = k / 8 * 6.283, r = 26 + q(22); return [75 + Math.cos(a) * r * 1.25, 55 + Math.sin(a) * r]; }); c.poly(p, (x, y, u) => tone(WALL, 4.6 - u * 2.6 + (noise(x >> 2, y >> 2, n) - 0.5) * 1.6), { z: 10 }); c.line(75, 55, 118, 24, R.rust[3], 4, { z: 12 }); }
  c.outline(INK);
});
export const nearPipes = () => make(120, 760, (c) => { c.tube(34, -20, 34, 780, 25, 25, R.dark, 1, { z: 6, lx: 0.8 }); c.tube(88, -20, 88, 780, 13, 13, R.dark, 0.6, { z: 6 }); for (const y of [90, 470]) { c.tube(34, y, 34, y + 22, 32, 32, R.dark, 1.6, { z: 10 }); c.tube(88, y + 120, 88, y + 136, 18, 18, R.dark, 1.4, { z: 10 }); } c.shade(0, 0, 120, 760, () => 0.55); });
// The bottom: broken girders over open sky.
export const bottom = () => make(W, 420, (c) => {
  for (let k = 0; k < 9; k++) { const y = 60 + (k % 3) * 60, x0 = 280 + k * 20, x1 = W - 300 + (k % 4) * 30; c.line(x0, y + 40 + k * 14, x1, y + (k % 2 ? 130 : 10) + k * 6, STEEL[1 + (k % 3)], 16 - k, { z: 8 }); }
  c.rect(280, 40, 1360, 60, (i, j) => ((i + j) % 72 < 36 ? R.red[j < 6 ? 4 : 2] : R.dark[1]), { z: 14 }); c.rect(280, 34, 1360, 8, STEEL[5], { z: 16 });
  for (let x = 330; x < 1620; x += 128) { c.block(x, 6, 40, 32, STEEL, 2, { z: 14 }); c.rect(x + 6, 0, 28, 14, hex("ff6a4a"), { z: 16, glow: 1 }); }
  write(c, 960, 58, "END OF SHAFT", [255, 235, 215], 3, { centre: true, glow: 1 });
  for (let j = 100; j < 420; j++) for (let i = 280; i < W; i++) if (!c.a[j * W + i] && dither(i, j) + 0.5 > (j - 100) / 320 * 1.3) c.dot(i, j, STEEL[0], 1);
});

export function all() {
  const out = { shaft1: wall(1), shaft2: wall(2), shaft3: wall(3), gallery: gallery(), ring_back: ringBack(), ring_front: ringFront(), ring_lamp: ringLamp(), shaft_lamp: shaftLamp(), rail_end: railEnd(), jaw: jaw(), ruler: ruler(), deck: deck(), cradle: cradle(), quadrant: quadrant(), lever: lever(), core_panel: panel(), pointer: pointer(), streak: streak(), near_pipes: nearPipes(), shaft_end: bottom() };
  const name = (n, i) => n + String(i + 1).padStart(2, "0");
  for (let i = 0; i < 16; i++) out[name("core", i)] = core(i);
  for (let i = 0; i < 4; i++) out[name("flame", i)] = flame(i);
  for (let i = 0; i < 5; i++) out["wreck" + (i + 1)] = wreck(i);
  return out;
}
