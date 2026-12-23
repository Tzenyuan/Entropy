// The lift room: a workshop with a test rig below, and the open city above.
// Room positions are in game units, counted from the bottom left. One unit is
// two pixels, so X() and the room's height turn units into picture pixels.
import { Canvas, hex, noise, smooth, tone, clamp, random, mix } from "./canvas.mjs";
import { R, INK, tiles, stains, gloom, floor, pipe, rivets, beam, door, lampBar, vent, poster, shelf, plant, dial, screen, toolboard } from "./parts.mjs";
import { write } from "./letters.mjs";

export const DIALS = { motor: { min: 0, max: 3000, step: 100, big: 500 }, speedup: { min: -6, max: 6, step: 1, big: 2 }, lift: { min: 0, max: 4000, step: 200, big: 1000 } };
const thousands = (v) => (v % 1000 ? "" : v / 1000 + "k");

function shaft(c, x, w, y0, y1, zero) {                                     // measured in metres: 64 pixels each
  c.rect(x, y0, w, y1 - y0, (i, j) => {
    const v = (y0 + j) % 48;
    return tone(R.wall, 1.6 + (v < 2 ? -1.6 : v < 4 ? 1 : 0) + (smooth(i, y0 + j, 50, 3) - 0.5) * 2 - Math.abs(i / w - 0.5) * 1.6);
  }, { z: 0 });
  for (const rx of [x + 14, x + w - 26]) { c.rect(rx, y0, 12, y1 - y0, (i) => tone(R.metal, i < 2 ? 5 : i > 9 ? 1 : i > 3 && i < 7 ? 1 : 3), { z: 7 }); }
  for (let j = y0 + ((zero - y0) % 64 + 64) % 64; j < y1; j += 64) {
    c.rect(x + 14, j - 3, w - 28, 7, (i, q) => tone(R.metal, q < 2 ? 4 : 1.6), { z: 5 });
    const m = Math.round((zero - j) / 64); if (m > 0) write(c, x + w - 50, j - 20, m + "m", R.metal[5], 2);
  }
  for (let j = y0; j < y1; j++) for (const [i, s] of [[0, 1], [w - 1, -1]]) for (let q = 0; q < 9; q++) c.dot(x + i + q * s, j, R.dark[q < 7 ? 0 : 1], 0);
}
// An arched window with broken panes. The wall is cut away, so the city shows.
function bigWindow(c, x, y, w, h) {
  const arch = 60, inside = (i, j) => j >= arch || ((i - w / 2) / (w / 2)) ** 2 + ((j - arch) / arch) ** 2 <= 1;
  for (let j = -14; j < h + 14; j++) for (let i = -14; i < w + 14; i++) if (inside((i + 14) * w / (w + 28), (j + 14) * h / (h + 28))) c.dot(x + i, y + j, tone(R.brick, 3 + (noise(i >> 3, j >> 3) - 0.5) * 1.6 + (i < -8 || j < 0 ? 1 : 0)), 7);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (inside(i, j)) {
    const k = (y + j) * c.w + x + i, u = i % 56, v = (j + 20) % 60, bar = u < 6 || v < 6 || i > w - 6 || j > h - 6;
    const pane = Math.floor(i / 56) + Math.floor((j + 20) / 60) * 7, whole = noise(pane, 3) > 0.42;
    if (bar) c.dot(x + i, y + j, tone(R.metal, u < 2 || v < 2 ? 5 : 2), 9);
    else { c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; const shard = Math.min(u - 6, 55 - u, v - 6, 59 - v) < noise(i >> 3, j >> 3, 5) * 12; if (whole || shard) { c.a[k] = whole ? 0.16 + ((u + v) % 40 < 9 ? 0.2 : 0) : 0.34; const g = R.cyan[2]; for (let q = 0; q < 3; q++) c.rgb[k * 3 + q] = g[q]; } }
  }
  c.block(x - 22, y + h + 8, w + 44, 14, R.metal, 4, { z: 14 });
}
function workbench(c, x, y) {
  c.block(x + 8, y - 66, 12, 66, R.wood, 2, { z: 10 }); c.block(x + 158, y - 66, 12, 66, R.wood, 2, { z: 10 }); c.block(x + 20, y - 26, 138, 7, R.wood, 2, { z: 9 });
  c.block(x + 104, y - 62, 50, 36, R.wood, 3, { z: 11 }); c.block(x + 122, y - 47, 14, 5, R.brass, 4, { z: 14 });
  c.block(x + 30, y - 52, 40, 27, R.metal, 3, { z: 11 }); c.rect(x + 38, y - 44, 24, 10, R.dark[1]); c.block(x + 78, y - 42, 18, 17, R.red, 2, { z: 11 });
  c.block(x, y - 76, 178, 12, R.wood, 5, { z: 15, edge: 3 });
  for (let i = 0; i < 9; i++) c.rect(x + 10 + i * 19, y - 72 + (i % 3) * 2, 13, 1, R.wood[3]);
  const t = y - 76;                                                          // clutter
  c.block(x + 12, t - 40, 52, 40, R.metal, 3, { z: 14, round: 4 }); c.rect(x + 17, t - 35, 42, 27, (i, j) => (j % 6 === 2 && i > 4 && i < 34 - noise(j, 2) * 20 ? hex("ffd08a") : hex("4c2430")), { z: 12, glow: 0.85 });
  c.block(x + 74, t - 13, 12, 13, R.paper, 2, { z: 14, round: 2 }); c.line(x + 87, t - 9, x + 89, t - 5, R.paper[2], 2);
  for (const [i, k] of [[96, 1], [101, 2], [99, 3]]) c.block(x + i, t - k * 5, 34, 5, [R.cloth, R.green, R.brass][k - 1], 2.5, { z: 14, edge: 1 });
  c.line(x + 150, t, x + 146, t - 28, R.metal[4], 3, { z: 14 }); c.line(x + 146, t - 28, x + 158, t - 46, R.metal[4], 3, { z: 14 }); c.block(x + 138, t - 1, 24, 4, R.metal, 3);
  c.poly([[x + 152, t - 52], [x + 166, t - 48], [x + 168, t - 36], [x + 148, t - 40]], (i, j, u) => tone(R.red, 3.6 - u * 2), { z: 16 }); c.line(x + 150, t - 38, x + 166, t - 35, [255, 240, 200], 3, { glow: 1 });
}
function rigFrame(c, x, y) {                                                // the moving cage is drawn separately
  c.rect(x - 92, y - 520, 184, 520, (i, j) => tone(R.dark, 1.5 + (smooth(i, j, 34, 6) - 0.5) + ((i + j) % 40 < 2 ? 0.8 : 0)), { a: 0.72 });
  for (let j = y - 470; j < y - 40; j += 92) { c.line(x - 88, j, x + 88, j + 92, R.metal[1], 5, { z: 4 }); c.line(x + 88, j, x - 88, j + 92, R.metal[1], 5, { z: 4 }); }
  for (const i of [-104, 84]) { beam(c, x + i, y - 536, 20, 536); for (let m = 0; m < 5; m++) c.rect(x + i + 4, y - 60 - m * 64, 12, 3, R.brass[4], { z: 15 }); }
  c.block(x - 124, y - 14, 248, 16, R.metal, 3, { z: 15, edge: 3 }); for (let i = -120; i < 118; i++) if (((i % 24) + 24) % 24 < 12) c.rect(x + i, y - 10, 1, 7, R.brass[4], { z: 16 });
  c.block(x - 124, y - 560, 248, 28, R.metal, 3, { z: 15, edge: 3 }); rivets(c, x - 112, y - 554, 224, 16, 28);
  c.block(x - 58, y - 612, 116, 54, R.rust, 3, { z: 18, round: 8, edge: 3 }); for (let i = -40; i < 44; i += 12) c.rect(x + i, y - 604, 5, 38, R.rust[1], { z: 14 }); // the motor
  c.block(x - 74, y - 602, 18, 34, R.metal, 4, { z: 17 }); c.block(x + 56, y - 602, 18, 34, R.metal, 4, { z: 17 }); write(c, x, y - 556, "TEST RIG  150 KG MAX", R.brass[5], 1, { centre: true });
  c.cable(x + 74, y - 588, x + 180, y - 420, 30, R.rust, 6);
}
function pedestal(c, x, y) {
  c.block(x - 24, y - 10, 48, 12, R.metal, 3, { z: 13 }); c.poly([[x - 14, y - 82], [x + 14, y - 82], [x + 19, y - 10], [x - 19, y - 10]], (i, j, u) => tone(R.metal, 4.4 - u * 3.4), { z: 13 });
  c.block(x - 18, y - 88, 36, 14, R.brass, 3, { z: 15 }); c.rect(x - 7, y - 58, 14, 26, R.dark[1], { z: 11 }); c.ball(x, y - 50, 3, R.cyan, 3, { glow: 1 }); c.ball(x, y - 40, 3, R.brass, 3);
}
function panel(c, x, y, w, h) { c.rect(x + 5, y + 7, w, h, INK, { a: 0.4 }); c.block(x, y, w, h, R.wall, 3, { z: 9, round: 6, edge: 3 }); rivets(c, x + 9, y + 9, w - 18, h - 18, w - 18); }

export function lower() {
  const H = 800, c = new Canvas(2560, H), X = (u) => u * 2, Y = (u) => H - u * 2, F = Y(64);
  tiles(c, 0, 0, X(912), F, { seed: 3, tw: 40, th: 40, broken: 0.76 });
  c.rect(0, F - 92, X(912), 92, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0) + (smooth(i, j, 40, 2) - 0.5) * 1.4), { z: 5 });   // dado
  c.rect(0, 0, X(912), 20, (i, j) => tone(R.metal, j > 16 ? 4 : 1.4), { z: 12 });
  stains(c, 0, 20, X(912), F - 120, 46, 7);
  pipe(c, 0, 52, X(196), 52, 9, R.rust, 130); pipe(c, 0, 78, X(180), 78, 6, R.metal, 100); pipe(c, X(362), 46, X(912), 46, 9, R.metal, 150); pipe(c, X(362), 68, X(790), 68, 5, R.rust, 110);
  pipe(c, X(776), 68, X(776), F - 92, 5, R.rust, 120);
  door(c, X(26), F, 84, 178); lampBar(c, X(26) + 18, F - 206, 48);
  write(c, X(47), F - 226, "WORKSHOP 3", R.paper[2], 1, { centre: true });
  toolboard(c, X(92), Y(214), 112, 66); shelf(c, X(90), Y(168), 172, 6); shelf(c, X(152), Y(212), 60, 19); poster(c, X(152), Y(260), 58, 78, 2);
  workbench(c, X(88), F); plant(c, X(188) + 6, F, 1.15, 5);
  bigWindow(c, X(206), Y(300), 286, 330);
  vent(c, X(356), 104, 76, 46);
  rigFrame(c, X(424), F);
  panel(c, X(490), Y(232), 252, 190); for (const u of [523, 583]) screen(c, X(u), Y(156));
  dial(c, X(523), Y(192), 54, { ...DIALS.motor, name: "MOTOR", unit: "N", label: thousands });
  dial(c, X(583), Y(192), 54, { ...DIALS.speedup, name: "SPEEDS UP", unit: "M/S²", good: 2, width: 0.32 });
  pedestal(c, X(553), F);
  // chalkboard, with years of rubbed-out work behind today's
  c.block(X(632), Y(236), 276, 204, R.wood, 4, { z: 13, edge: 5 });
  c.rect(X(632) + 10, Y(236) + 10, 256, 184, (i, j) => tone(R.board, 1.6 + (smooth(i, j * 2, 44, 9) - 0.4) * 2.6), { z: 6 });
  for (let k = 0; k < 26; k++) c.line(X(640) + noise(k, 1) * 220, Y(228) + noise(k, 2) * 160, X(640) + noise(k, 1) * 220 + 24, Y(228) + noise(k, 2) * 160 + noise(k, 3) * 8, R.board[4], 1);
  c.block(X(632) - 4, Y(236) + 202, 284, 8, R.wood, 5, { z: 17 }); c.rect(X(650), Y(236) + 198, 14, 4, R.paper[4], { z: 18 }); c.rect(X(664), Y(236) + 198, 9, 4, R.cloth[4], { z: 18 });
  poster(c, X(716), Y(290), 64, 100, 1); poster(c, X(640), Y(282), 44, 58, 3); poster(c, X(672), Y(292), 50, 64, 4); vent(c, X(560), 96, 90, 40);
  c.block(X(636), F - 54, 62, 54, R.metal, 3, { z: 12 }); c.block(X(642), F - 82, 40, 28, R.wood, 3, { z: 12 }); c.block(X(738), F - 60, 44, 60, R.rust, 3, { z: 13, round: 6 }); c.rect(X(738), F - 42, 44, 4, R.rust[5], { z: 15 }); c.rect(X(738), F - 20, 44, 4, R.rust[1], { z: 14 });
  beam(c, X(786), 0, 30, F);
  panel(c, X(806), Y(252), 144, 252); screen(c, X(842), Y(174));                                        // the real lift's controls
  dial(c, X(842), Y(212), 56, { ...DIALS.lift, name: "MOTOR", unit: "N", label: thousands });
  c.block(X(842) - 58, Y(160), 116, 56, R.brass, 3, { z: 14, edge: 2 });
  write(c, X(842), Y(160) + 7, "EMPTY CAGE 140 KG", R.brass[0], 1, { centre: true }); c.rect(X(842) - 46, Y(160) + 18, 92, 1, R.brass[1]);
  write(c, X(842), Y(160) + 24, "START IT AT", R.brass[0], 1, { centre: true }); write(c, X(842), Y(160) + 36, "2 M/S² UP", hex("8c2f36"), 2, { centre: true });
  pedestal(c, X(842), F);
  shaft(c, X(912), 256, 0, H, F);
  c.block(X(912) - 16, 0, 18, F - 190, R.metal, 3, { z: 14 }); c.block(X(912) - 26, F - 208, 34, 20, R.brass, 3, { z: 16 }); lampBar(c, X(896) - 40, F - 212, 40);
  floor(c, 0, F, X(912), H - F, 2);
  c.rect(X(1040), 0, 480, H, (i, j) => { const e = smooth(i, j, 36, 4); return tone(R.dark, 1.2 + e * 2 + (i < 6 ? 2.4 : 0) - i / 220); }, { z: 5 });
  for (let k = 0; k < 9; k++) c.block(X(1040) + 10 + (k % 2) * 60, k * 92 + 8, 120, 70, R.dark, 2.4, { z: 8, edge: 3 });
  for (let i = 0; i < 256; i++) for (let j = 0; j < 20; j++) if ((i + j) % 32 < 16) c.dot(X(912) + i, H - 22 + j, R.red[j < 3 ? 4 : 3], 8); else c.dot(X(912) + i, H - 22 + j, R.dark[0], 8);
  for (const i of [52, 180]) { c.block(X(912) + i, H - 52, 26, 32, R.metal, 2, { z: 9 }); for (let j = 0; j < 5; j++) c.rect(X(912) + i - 4, H - 74 + j * 6, 34, 3, R.metal[5 - (j % 2) * 2], { z: 11 }); }
  gloom(c, 0, 0, c.w, F - 8, (u, v) => 0.82 + 0.2 * Math.min(1, v * 2.4) - (v > 0.93 ? (v - 0.93) * 3 : 0));
  gloom(c, 0, F + 18, c.w, H - F - 18, (u, v) => 0.95 - v * 0.6);
  return c;
}
export const UPPER_X = 540, UPPER_Y = 400;
export function upper() {
  const H = 720, c = new Canvas((1280 - UPPER_X) * 2, H), X = (u) => (u - UPPER_X) * 2, Y = (u) => H - (u - UPPER_Y) * 2, F = Y(576);
  tiles(c, 0, 0, X(912), H, { seed: 8, tw: 40, th: 40, broken: 0.68 }); stains(c, 0, 0, X(912), H, 30, 9);
  for (const x of [600, 760]) beam(c, X(x), 0, 30, H);
  pipe(c, 0, 120, X(912), 120, 11, R.rust, 150); pipe(c, 0, 160, X(912), 160, 7, R.metal, 120); pipe(c, 0, 430, X(912), 430, 9, R.metal, 140); vent(c, X(660), 240, 130, 70); vent(c, X(820), 520, 110, 60); poster(c, X(700), 250, 70, 96, 2);
  gloom(c, 0, 0, X(912), H, (u) => 0.45 + u * 0.5);
  shaft(c, X(912), 256, 0, H, Y(64));
  // upstairs: the wall has been ripped away
  tiles(c, X(1040), 0, 480, F, { seed: 12, tw: 40, th: 40, broken: 0.6 });
  for (let j = 0; j < F - 6; j++) for (let i = 0; i < 480; i++) {
    const rough = smooth(i, j, 26, 14) * 60 + smooth(i, j, 8, 15) * 18, left = 46 + rough + Math.max(0, 80 - j) * 0.6, top = 46 + smooth(i, 3, 34, 16) * 60, low = F - 34 - smooth(i, 9, 22, 17) * 40;
    const k = j * c.w + X(1040) + i; if (i > left && j > top && j < low) { c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; } else if (i > left - 9 && j > top - 9 && j < low + 9) c.dot(X(1040) + i, j, R.brick[3 + (noise(i >> 2, j >> 2) > 0.6 ? 1 : 0)], 8);
  }
  for (const [x, l, s] of [[1066, 90, 8], [1100, 130, -9], [1168, 70, 6], [1226, 120, 10]]) c.cable(X(x), 40, X(x) + s, 40 + l, 4, R.dark, 4, { base: 2 });
  for (let k = 0; k < 8; k++) { const x = X(1062) + k * 52; c.line(x, 58 + noise(k, 5) * 30, x + 6, 108 + noise(k, 6) * 40, R.rust[3], 3, { z: 9 }); }   // bent steel
  c.block(X(1040), F - 46, 14, 46, R.metal, 3, { z: 12 }); for (let i = 60; i < 400; i += 62) c.block(X(1040) + i, F - 58, 8, 58, R.metal, 3, { z: 12 }); c.block(X(1040), F - 62, 400, 8, R.metal, 4, { z: 14 });
  door(c, X(1236), F, 80, 176);
  floor(c, X(1040), F, 480, H - F, 5);
  for (const i of [44, 186]) { for (let j = 0; j < 6; j++) c.rect(X(912) + i - 5, 86 + j * 6, 36, 3, R.metal[5 - (j % 2) * 2], { z: 11 }); c.block(X(912) + i - 8, 120, 42, 8, R.red, 3, { z: 12 }); }
  c.block(X(912) - 14, 60, 284, 26, R.metal, 3, { z: 14, edge: 3 }); rivets(c, X(912) - 4, 67, 264, 12, 33);
  return c;
}
const sprite = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
export function props() {
  const out = {};
  out.crate = sprite(52, 52, (c) => {
    c.block(1, 1, 50, 50, R.wood, 3, { z: 10, edge: 3 });
    for (const j of [12, 24, 36]) c.rect(5, j + 1, 42, 1, R.wood[1], { z: 6 });
    c.line(8, 43, 43, 8, R.wood[2], 7, { z: 13 }); c.line(8, 41, 41, 8, R.wood[5], 2, { z: 15 });
    for (const [x, y] of [[1, 1], [41, 1], [1, 41], [41, 41]]) { c.block(x, y, 10, 10, R.metal, 4, { z: 16 }); c.ball(x + 5, y + 5, 1.6, R.metal, 5, { z: 18 }); }
    c.block(13, 18, 26, 16, R.paper, 3, { z: 17, edge: 1 }); write(c, 26, 23, "50KG", hex("5a2030"), 1, { centre: true });
  });
  out.rig_cage = sprite(148, 122, (c) => {                                   // 74 units wide, floor 8 px above the bottom
    c.rect(8, 10, 132, 100, R.dark[2], { a: 0.35 }); for (let i = 22; i < 132; i += 18) c.rect(i, 14, 2, 94, R.metal[2], { z: 5 });
    c.block(4, 4, 140, 10, R.brass, 3, { z: 12 }); c.block(4, 8, 8, 104, R.brass, 3, { z: 12 }); c.block(136, 8, 8, 104, R.brass, 3, { z: 12 });
    c.block(0, 106, 148, 14, R.metal, 4, { z: 14, edge: 3 }); for (let i = 6; i < 142; i += 24) c.rect(i, 111, 12, 5, R.brass[4], { z: 15 });
    c.block(62, 0, 24, 8, R.metal, 4, { z: 15 });
  });
  out.chain = sprite(10, 24, (c) => { for (let j = 0; j < 24; j += 12) { c.rect(2, j, 6, 7, (i, q) => (i > 1 && i < 4 && q > 1 && q < 5 ? null : tone(R.metal, 5 - i * 0.7)), { z: 6 }); c.rect(4, j + 6, 2, 7, R.metal[3], { z: 7 }); } });
  out.wheel = sprite(76, 76, (c) => {
    const m = 37.5; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; c.tube(m, m, m + Math.cos(a) * 30, m + Math.sin(a) * 30, 3, 2.6, R.metal, 3.6, { z: 8 }); }
    for (let k = 0; k < 90; k++) { const a = k / 90 * 6.283, b = a + 0.08; c.tube(m + Math.cos(a) * 31, m + Math.sin(a) * 31, m + Math.cos(b) * 31, m + Math.sin(b) * 31, 4.4, 4.4, R.red, 2.6, { z: 10 }); }
    c.ball(m, m, 8, R.brass, 3.4, { z: 12 }); c.ball(m + 31, m, 6, R.brass, 4, { z: 13 }); c.outline(INK);
  });
  out.needle = sprite(12, 92, (c) => { c.poly([[5, 2], [7, 2], [9, 46], [3, 46]], hex("c22d3f"), { z: 14, glow: 0.35 }); c.rect(4, 46, 4, 14, hex("5a1d2b"), { z: 14 }); c.ball(5.5, 46, 5, R.brass, 3, { z: 16 }); });
  out.lift_back = sprite(236, 184, (c) => {                                    // 118 units wide; floor surface at 160
    c.rect(6, 8, 224, 152, (i, j) => tone(R.wood, 1.7 + (i % 28 < 2 ? -1.4 : i % 28 < 4 ? 0.9 : 0) - (j < 30 ? (30 - j) / 26 : 0) + (smooth(i, j, 24, 8) - 0.5)), { z: 2 });
    c.block(18, 100, 200, 8, R.brass, 3, { z: 8 }); c.rect(60, 24, 116, 56, (i, j) => tone(R.wall, 1 + (i + j) % 50 / 26), { z: 1 }); for (const i of [58, 116, 174]) c.block(i, 22, 5, 60, R.wood, 4, { z: 7 }); c.block(56, 20, 125, 5, R.wood, 5, { z: 8 }); c.block(56, 78, 125, 6, R.wood, 5, { z: 8 });
    c.block(196, 66, 20, 42, R.metal, 3, { z: 9 }); c.rect(201, 74, 10, 24, R.dark[0], { z: 5 });
    c.block(0, 158, 236, 24, R.metal, 3, { z: 14, edge: 3 }); for (let i = 0; i < 236; i++) for (let j = 0; j < 9; j++) if ((i + j) % 24 < 12) c.dot(i, 167 + j, R.brass[4], 15);
  });
  out.lift_front = sprite(236, 184, (c) => {
    c.block(0, 0, 236, 14, R.brass, 3, { z: 16, edge: 3 }); c.block(0, 8, 12, 156, R.brass, 3, { z: 16, edge: 3 }); c.block(224, 8, 12, 156, R.brass, 3, { z: 16, edge: 3 }); c.block(96, 0, 44, 9, R.metal, 4, { z: 18 });
    c.rect(92, 14, 52, 6, (i, j) => (j < 3 ? [255, 250, 225] : hex("ffd98f")), { z: 16, glow: 1 }); rivets(c, 14, 6, 208, 0, 26, R.brass);
    for (let k = 0; k < 6; k++) { c.line(12, 14 + k * 5, 22 - k * 2, 14, R.brass[4], 2, { z: 15 }); c.line(224, 14 + k * 5, 214 + k * 2, 14, R.brass[2], 2, { z: 15 }); }
  });
  out.gate = sprite(12, 146, (c) => { for (let j = 0; j < 146; j++) for (const s of [0, 1]) { const u = Math.abs(((j + s * 12) % 24) - 12); c.rect(u * 0.8, j, 2, 1, R.brass[s ? 3 : 4], { z: 8 }); } });
  out.handle = sprite(16, 56, (c) => { c.tube(8, 10, 8, 46, 3, 3.4, R.metal, 4, { z: 10 }); c.ball(8, 8, 7, R.red, 2.8, { z: 13 }); c.ball(8, 47, 5, R.brass, 3, { z: 12 }); c.outline(INK); });
  out.pulley = sprite(96, 96, (c) => { const m = 47.5; for (let k = 0; k < 100; k++) { const a = k / 100 * 6.283, b = a + 0.07; c.tube(m + Math.cos(a) * 40, m + Math.sin(a) * 40, m + Math.cos(b) * 40, m + Math.sin(b) * 40, 6, 6, R.metal, 3, { z: 10 }); } for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; c.tube(m, m, m + Math.cos(a) * 38, m + Math.sin(a) * 38, 5, 4, R.rust, 3, { z: 8 }); } c.ball(m, m, 11, R.brass, 3, { z: 14 }); c.outline(INK); });
  out.rope = sprite(8, 64, (c) => { for (let j = 0; j < 64; j++) for (let i = 1; i < 7; i++) c.dot(i, j, tone(R.metal, 5 - Math.abs(i - 2.5) * 1.3), 5); });
  out.mug = sprite(26, 24, (c) => { c.block(2, 3, 16, 19, R.paper, 3, { round: 3, z: 8 }); c.line(18, 8, 23, 11, R.paper[2], 2.4); c.line(23, 11, 18, 16, R.paper[1], 2.4); c.outline(INK); });
  out.book = sprite(40, 18, (c) => { c.block(1, 2, 38, 14, R.cloth, 2, { z: 8 }); c.rect(3, 11, 35, 4, R.paper[3], { z: 7 }); c.outline(INK); });
  out.paper = sprite(28, 30, (c) => { c.poly([[4, 2], [25, 5], [23, 28], [2, 25]], (x, y) => (y % 5 === 2 && x > 6 && x < 21 ? R.paper[1] : R.paper[3]), { z: 4 }); });
  out.debris = sprite(20, 18, (c) => { c.poly([[2, 9], [8, 1], [18, 6], [15, 16], [5, 15]], (x, y, u) => tone(R.tile, 4.4 - u * 3), { z: 8 }); c.outline(INK); });
  return out;
}
export function effects() {
  const out = {}, round = (s, f) => sprite(s, s, (c) => { for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const a = f(Math.hypot(x - s / 2 + 0.5, y - s / 2 + 0.5) / (s / 2)); if (a > 0.004) c.dot(x, y, [255, 255, 255], 0, 1, a); } });
  out.glow = round(192, (d) => clamp(1 - d) ** 2.2 * 0.9); out.puff = round(48, (d) => clamp(1 - d) * 0.5); out.spark = sprite(4, 4, (c) => c.rect(0, 0, 4, 4, [255, 255, 255], { glow: 1 }));
  out.shadow = sprite(84, 14, (c) => c.disc(42, 7, 41, 6, (i, j, d) => [6, 7, 20], { a: 0.42 }));
  out.shaft_light = sprite(420, 720, (c) => { for (let y = 0; y < 720; y++) for (let x = 0; x < 420; x++) { const u = (x - y * 0.32 - 10) / 170; if (u > 0 && u < 1) { const a = Math.sin(u * Math.PI) ** 0.6 * (0.55 + 0.45 * smooth(u * 90, 0, 11, 3)) * (1 - y / 720) ** 0.8 * 0.4; c.dot(x, y, [205, 165, 255], 0, 1, Math.round(a * 26) / 26); } } });
  out.arrow_stem = sprite(12, 32, (c) => c.rect(0, 0, 12, 32, (i) => (i < 2 || i > 9 ? [255, 255, 255] : [190, 190, 190]), { glow: 1, a: 0.85 }));
  out.arrow_tip = sprite(36, 24, (c) => c.poly([[18, 0], [36, 24], [0, 24]], (x, y) => (y > 20 || Math.abs(x - 18) > y * 0.75 - 3 ? [255, 255, 255] : [190, 190, 190]), { glow: 1, a: 0.85 }));
  out.near_cables = sprite(1400, 260, (c) => { for (const [a, b, s, w] of [[0, 520, 150, 11], [80, 760, 90, 7], [420, 1300, 170, 13], [700, 1400, 60, 8]]) c.cable(a, -8, b, -8, s, R.dark, w, { base: 0 }); c.shade(0, 0, 1400, 260, () => 0.35); });
  return out;
}
