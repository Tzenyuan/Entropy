// The first room: a laboratory with its middle torn away, open to the sky.
// Positions are in game units from the bottom left; one unit is two pixels.
import { Canvas, hex, noise, smooth, tone, clamp, random } from "./canvas.mjs";
import { R, INK, tiles, stains, gloom, floor, pipe, beam, door, lampBar, vent, poster, shelf, plant, toolboard } from "./parts.mjs";
import { write } from "./letters.mjs";
import { nova } from "./screens.mjs";

const H = 720, X = (u) => u * 2, Y = (u) => H - u * 2, F = Y(64);
const GAP = [512, 1152];                                                   // where the floor is missing

function pod(c, x, y) {                                                    // where you slept
  c.block(x, y - 30, 210, 30, R.metal, 3, { z: 13, edge: 3 }); c.block(x + 8, y - 44, 194, 16, R.wall, 4, { z: 15, edge: 3 });
  c.rect(x + 18, y - 58, 170, 16, (i, j) => tone(R.cloth, 3 - j * 0.12 + (smooth(i, j * 2, 16, 3) - 0.5) * 2), { z: 16, round: 6 }); c.rect(x + 20, y - 66, 44, 20, (i, j) => tone(R.paper, 3 - j * 0.12), { z: 18, round: 8 });
  c.line(x + 186, y - 52, x + 214, y - 6, R.cloth[2], 13, { z: 14 });
  for (let k = 0; k < 90; k++) { const a = Math.PI * (0.5 + k / 89 * 0.62), i = x + 206 + Math.cos(a) * 200, j = y - 44 + Math.sin(-a) * 92; c.line(i, j, i, j + 5, R.metal[5], 3, { z: 18 }); }   // the open lid
  c.rect(x + 22, y - 22, 50, 10, R.dark[0], { z: 11 }); for (let k = 0; k < 4; k++) c.rect(x + 26 + k * 11, y - 19, 6, 4, k === 1 ? R.red[4] : R.cyan[3], { glow: 1 });
  write(c, x + 140, y - 22, "SUBJECT 01", R.metal[5], 1, { centre: true });
}
function desk(c, x, y) {
  c.block(x + 6, y - 72, 12, 72, R.metal, 2, { z: 11 }); c.block(x + 222, y - 72, 12, 72, R.metal, 2, { z: 11 }); c.block(x + 160, y - 70, 60, 56, R.metal, 3, { z: 12 });
  for (const j of [62, 44, 26]) c.block(x + 166, y - j - 4, 48, 15, R.metal, 4, { z: 14 }); c.block(x, y - 82, 240, 12, R.wall, 5, { z: 16, edge: 3 });
  const t = y - 82;
  c.block(x + 26, t - 64, 92, 58, R.dark, 3, { z: 15, round: 5, edge: 3 }); c.block(x + 64, t - 8, 16, 8, R.dark, 2);
  c.rect(x + 32, t - 58, 80, 46, (i, j) => { const w = Math.abs(j - 23 - Math.sin(i * 0.22) * 9 - Math.sin(i * 0.9) * 3) < 1.6; return w ? hex("ffb86b") : j % 4 === 0 ? hex("3a1c2e") : hex("4a2234"); }, { z: 12, glow: 0.8 });
  c.block(x + 128, t - 34, 44, 34, R.dark, 3, { z: 14, round: 3 }); c.rect(x + 133, t - 29, 34, 22, (i, j) => (noise(i >> 1, j >> 1, 5) > 0.7 ? hex("8fe9ff") : hex("123a52")), { z: 12, glow: 0.7 });
  c.block(x + 184, t - 14, 13, 14, R.red, 2, { z: 14, round: 2 }); for (const k of [1, 2]) c.block(x + 202, t - k * 6, 32, 6, k > 1 ? R.green : R.cloth, 2.5, { z: 13, edge: 1 });
  c.block(x + 40, t + 1, 60, 4, R.metal, 4, { z: 18 });
}
function eyeHousing(c, x, y) {                                             // NOVA's place on the wall
  for (const [i, j] of [[-150, -40], [-150, 20], [110, -40], [110, 20]]) { c.block(x + i, y + j, 40, 34, R.metal, 3, { z: 12 }); c.rect(x + i + 6, y + j + 6, 28, 20, (a, b) => (noise(a >> 2, b >> 1, i + j) > 0.55 ? R.cyan[2] : R.cyan[0]), { z: 9, glow: 0.6 }); }
  for (const i of [-130, 130]) { c.cable(x + i, y - 54, x + i * 0.4, y - 180, -20, R.dark, 9); c.cable(x + i, y + 60, x + i * 0.9, F - 90, 10, R.dark, 8); }
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; c.tube(x + Math.cos(a) * 88, y + Math.sin(a) * 88, x + Math.cos(a) * 104, y + Math.sin(a) * 104, 9, 6, R.metal, 3, { z: 12 }); }
  c.disc(x, y, 95, 95, (i, j) => tone(R.metal, 3.2 - (j * 0.8 + i * 0.5) / 44), { z: 16 }); c.disc(x, y, 82, 82, (i, j) => tone(R.dark, 2 + (j * 0.8 + i * 0.5) / 50), { z: 8 }); c.disc(x, y, 72, 72, (i, j, d) => tone(R.dark, d * 1.6), { z: 2 });
  for (let k = 0; k < 1500; k++) { const a = k / 1500 * 6.283; if (Math.floor(k / 50) % 3) for (let r = 85; r < 89; r++) c.dot(x + Math.cos(a) * r, y + Math.sin(a) * r, R.cyan[3], 14, 1); }
  c.block(x - 46, y + 108, 92, 20, R.dark, 2, { z: 14 }); write(c, x, y + 111, "NOVA", R.cyan[3], 2, { centre: true, glow: 1 });
}
export function room() {
  const c = new Canvas(3200, H);
  tiles(c, 0, 0, c.w, F, { seed: 21, tw: 40, th: 40, broken: 0.72 });
  c.rect(0, F - 92, c.w, 92, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0) + (smooth(i, j, 40, 2) - 0.5) * 1.4), { z: 5 });
  c.rect(0, 0, c.w, 22, (i, j) => tone(R.metal, j > 18 ? 4 : 1.4), { z: 12 }); stains(c, 0, 22, c.w, F - 120, 50, 3);
  pipe(c, 0, 54, X(560), 54, 9, R.rust, 140); pipe(c, 0, 80, X(470), 80, 6, R.metal, 110); pipe(c, X(1130), 54, c.w, 54, 9, R.rust, 140); pipe(c, X(1190), 80, c.w, 80, 6, R.metal, 120);
  // left side: the sleeping pod and somebody's desk
  c.block(0, 0, 26, F, R.metal, 1, { z: 14, edge: 4 }); beam(c, X(180), 0, 28, F); beam(c, X(430), 0, 28, F);
  pod(c, X(44), F); vent(c, X(60), 130, 120, 60); poster(c, X(40), Y(236), 66, 90, 2); poster(c, X(80), Y(222), 46, 60, 3); shelf(c, X(118), Y(190), 100, 4);
  for (let k = 0; k < 5; k++) c.line(X(140) + k * 11, Y(236), X(140) + k * 11 + 2, Y(236) + 22, R.paper[4], 2, { z: 8 }); c.line(X(140) - 4, Y(236) + 20, X(140) + 50, Y(236) + 3, R.paper[4], 2, { z: 8 });   // someone kept count
  desk(c, X(216), F); toolboard(c, X(216), Y(212), 112, 66); shelf(c, X(280), Y(200), 230, 9); shelf(c, X(290), Y(240), 180, 14); plant(c, X(356), F, 1.2, 8);
  poster(c, X(378), Y(214), 64, 100, 1); lampBar(c, X(238), 120, 130);
  c.block(X(386), F - 128, 74, 128, R.metal, 3, { z: 13, edge: 3 }); for (let j = 0; j < 4; j++) { c.rect(X(386) + 8, F - 120 + j * 30, 58, 22, R.dark[1], { z: 9 }); for (let i = 0; i < 6; i++) c.rect(X(386) + 13 + i * 9, F - 112 + j * 30, 5, 4, noise(i, j, 3) > 0.6 ? R.red[4] : R.cyan[2], { glow: noise(i, j) > 0.3 ? 1 : 0 }); }
  // right side: NOVA and the way out
  beam(c, X(1200), 0, 28, F); beam(c, X(1396), 0, 28, F); shelf(c, X(1226), Y(206), 250, 23); shelf(c, X(1240), Y(166), 200, 31); vent(c, X(1230), 116, 110, 56); poster(c, X(1352), Y(236), 60, 84, 5);
  c.block(X(1296), Y(96), 128, 64, R.metal, 3, { z: 16, edge: 4 }); for (let i = 0; i < 128; i++) for (let j = 0; j < 8; j++) if ((i + j) % 22 < 11) c.dot(X(1296) + i, Y(96) + 5 + j, R.brass[4], 17); vent(c, X(1296) + 20, Y(96) + 22, 88, 32);
  eyeHousing(c, X(1470), Y(164)); c.block(X(1420), F - 66, 120, 66, R.metal, 2, { z: 13, edge: 3 }); c.rect(X(1420) + 8, F - 58, 104, 20, R.dark[0]); for (let i = 0; i < 9; i++) c.rect(X(1420) + 13 + i * 11, F - 53, 6, 9, [R.cyan[3], R.brass[4], R.dark[4]][Math.floor(noise(i, 9) * 3)], { glow: 0.8 });
  door(c, X(1566) - 34, F, 68, 178); lampBar(c, X(1566) - 24, F - 206, 48); write(c, X(1566) - 6, F - 226, "WORKSHOP 3", R.paper[2], 1, { centre: true });
  floor(c, 0, F, c.w, H - F, 7);
  gloom(c, 0, 0, c.w, F - 8, (u, v) => 0.8 + 0.22 * Math.min(1, v * 2.4) - (v > 0.93 ? (v - 0.93) * 3 : 0)); gloom(c, 0, F + 18, c.w, H - F - 18, (u, v) => 0.95 - v * 0.6);
  // tear the middle out
  for (let j = 0; j < H; j++) {
    const below = j > F - 6, l = below ? X(GAP[0]) - 4 - Math.max(0, j - F) * 0.35 + smooth(3, j, 9, 5) * 12 - 8 : X(470) + smooth(3, j, 44, 31) * 110 + smooth(9, j, 11, 32) * 20 - j * 0.05;
    const r = below ? X(GAP[1]) + 4 + Math.max(0, j - F) * 0.35 - smooth(4, j, 9, 6) * 12 + 8 : X(1194) - smooth(4, j, 44, 33) * 110 - smooth(8, j, 11, 34) * 20 + j * 0.05;
    for (let i = Math.floor(l) - 12; i < r + 12; i++) {
      const top = 26 + smooth(i, 5, 50, 35) * 66 + smooth(i, 7, 9, 36) * 14, k = j * c.w + i;
      if (i > l && i < r && j > top) { c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; }
      else if (i > l - 11 && i < r + 11 && j > top - 11 && !(below && j > F + 18)) c.dot(i, j, below ? R.metal[1] : R.brick[2 + (noise(i >> 2, j >> 2) > 0.5 ? 1 : 0) + (j < top ? 1 : 0)], 8);
    }
  }
  for (const [x, l, s] of [[560, 110, 10], [640, 60, -6], [770, 150, 14], [905, 80, -9], [1010, 120, 8], [1120, 170, -12]]) c.cable(X(x), 40, X(x) + s, 60 + l, 3, R.dark, 5, { base: 2 });
  for (const [x, w] of [[600, 5], [700, -7], [860, 8], [990, -5], [1090, 6]]) c.line(X(x), 50, X(x) + w, 120 + noise(x, 1) * 30, R.rust[3], 3, { z: 9 });
  for (let k = 0; k < 4; k++) { c.line(X(512) - 14, F + 14 + k * 22, X(512) + 14 + noise(k, 2) * 26, F + 18 + k * 22 + noise(k, 3) * 14, R.rust[3], 4, { z: 9 }); c.line(X(1152) + 14, F + 12 + k * 22, X(1152) - 14 - noise(k, 5) * 26, F + 20 + k * 22, R.rust[3], 4, { z: 9 }); }
  return c;
}
export function slab(w, h, seed) {                                          // a floating piece of floor; its top is 12 pixels down
  const c = new Canvas(w + 12, h + 60), x = 6, y = 12;
  for (let i = 0; i < w; i++) {
    const u = i / w, d = (h - 22) * (0.25 + 0.75 * Math.sin(clamp(u) * Math.PI) ** 0.7) * (0.6 + smooth(i, seed, 14, seed) * 0.6);
    for (let j = 0; j < d; j++) c.dot(x + i, y + 22 + j, tone(R.wall, 2.8 - j / d * 2.4 + (smooth(i, j, 9, seed) - 0.5) * 2.8), 4 + smooth(i, j, 9, seed) * 6);
  }
  c.rect(x, y - 7, w, 14, (i, j) => { const s = ((i - j * 0.9) % 60 + 60) % 60; return s < 1.5 ? R.metal[1] : tone(R.metal, 3.6 + j * 0.07 + (smooth(i * 0.35, j * 3, 22, seed) - 0.5) * 2.4); }, { z: 8 });
  c.rect(x, y + 7, w, 5, (i, j) => tone(R.metal, 6 - j), { z: 10 }); c.block(x, y + 12, w, 12, R.metal, 2, { z: 8 });
  for (let i = 12; i < w; i += 32) c.ball(x + i, y + 17, 2, R.metal, 4, { z: 10 });
  for (let k = 0; k < 2; k++) c.tube(x + w * (0.25 + k * 0.45), y + 24, x + w * (0.25 + k * 0.45) + 4 - k * 8, y + h + 14 + k * 12, 3, 2.4, R.rust, 3, { z: 9 });
  c.outline(INK); return c;
}
export function iris() {                                                    // the part of NOVA's eye that moves
  const s = nova(), c = new Canvas(80, 80); for (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) { const k = (y + 34) * s.w + x + 34, d = Math.hypot(x - 39.5, y - 39.5); if (d < 38.5) c.dot(x, y, [s.rgb[k * 3], s.rgb[k * 3 + 1], s.rgb[k * 3 + 2]], 6, d < 30 ? 0.9 : 0.4); }
  return c;
}
