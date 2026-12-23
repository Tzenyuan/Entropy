// The sky bridge: a glass tunnel between two towers, snapped in two places.
// Positions are in game units from the bottom left; one unit is two pixels.
import { Canvas, hex, mix, ramp, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK, tiles, stains, gloom, floor, pipe, beam, door, lampBar, poster, plant, rivets } from "./parts.mjs";
import { write } from "./letters.mjs";

const H = 880, Y = (u) => 800 - u * 2, F = Y(64), TOP = Y(240);              // the pictures reach from -40 to 400
const GLASS = ramp("2a3a86", "4a66c0", "86a8f0", "cfe2ff"), STEEL = ramp("1a1d42", "292f62", "3d4684", "5866ab", "7c8ccd", "a9b8ec", "dfe8ff");
const NEON = hex("ff5fae");

// One stretch of tunnel, from x0 to x1.
function tunnel(c, X, x0, x1, o = {}) {
  const a = X(x0), b = X(x1), w = b - a;
  for (let x = a; x < b; x++) for (let y = TOP; y < F; y++) {                 // glass: faint, with slanting reflections
    const u = (x + y * 0.7) % 256, v = (y - TOP) / (F - TOP), streak = (u > 40 && u < 74) || (u > 84 && u < 92) || (u > 180 && u < 186);
    c.dot(x, y, streak ? GLASS[2] : tone(GLASS, 0.6 + v * 0.8 + dither(x, y) * 0.5), 2, 0, streak ? 0.26 : 0.15 + (1 - Math.sin(v * Math.PI)) * 0.2);
  }
  for (const y of [Y(152)]) c.rect(a, y, w, 3, STEEL[3], { z: 5 });
  floor(c, a, F, w, 62, o.seed || 3);
  // the frame underneath
  c.block(a, F + 122, w, 10, STEEL, 3, { z: 8 }); for (let x = a - a % 64; x < b; x += 64) { c.line(Math.max(a, x), F + 62, Math.min(b, x + 32), F + 124, STEEL[3], 5, { z: 6 }); c.line(Math.min(b, x + 64), F + 62, Math.min(b, x + 32), F + 124, STEEL[2], 5, { z: 5 }); }
  // roof
  c.block(a, TOP - 26, w, 28, STEEL, 3, { z: 14, edge: 4 }); c.block(a, TOP - 46, w, 14, STEEL, 2, { z: 9 }); for (let x = a + 14; x < b - 10; x += 44) c.rect(x, TOP - 34, 6, 10, STEEL[1], { z: 7 }); rivets(c, a + 10, TOP - 18, w - 20, 0, 32, STEEL);
  // ribs
  for (let u = Math.ceil(x0 / 64) * 64; u <= x1; u += 64) {
    const x = X(u); if (x < a + 4 || x > b - 14) continue;
    c.block(x - 7, TOP, 14, F - TOP - 8, STEEL, 3, { z: 12, edge: 3 }); c.rect(x - 2, TOP, 4, F - TOP - 8, STEEL[1], { z: 9 });
    for (const s of [-1, 1]) for (let k = 0; k <= 40; k++) { const q = k / 40 * Math.PI / 2; c.tube(x + s * (6 + 44 * (1 - Math.cos(q))), TOP + 46 - 46 * Math.sin(q), x + s * (6 + 44 * (1 - Math.cos(q))) + 0.1, TOP + 46 - 46 * Math.sin(q), 3.6, 3.6, STEEL, 3.4, { z: 11 }); }
    for (const y of [TOP + 60, TOP + 170, F - 60]) c.ball(x, y, 2.4, STEEL, 5, { z: 15 });
    if (!o.dark) lampBar(c, x + 38, TOP + 4, 52);
  }
}
// The handrail the player pulls along.
function rail(c, X, x0, x1) {
  for (let u = x0 + 12; u < x1; u += 32) { c.tube(X(u), Y(100), X(u), F - 4, 3, 3.4, STEEL, 3, { z: 8 }); c.block(X(u) - 6, F - 10, 12, 6, STEEL, 4, { z: 9 }); }
  c.tube(X(x0), Y(101), X(x1), Y(101), 4.6, 4.6, R.brass, 3.2, { z: 13 }); for (let u = x0 + 28; u < x1; u += 32) c.tube(X(u), Y(101), X(u) + 12, Y(101), 5.8, 5.8, R.dark, 3, { z: 14 });
  c.ball(X(x1), Y(101), 8, R.red, 3, { z: 15 });
}
// Snap the tunnel off. side is 1 when the right part is missing.
function snap(c, X, x, side, seed) {
  const at = (y) => X(x) + side * ((smooth(y, seed, 46, seed) - 0.5) * 74 + (smooth(y, seed, 9, seed) - 0.5) * 22 - (y > F ? (y - F) * 0.32 : 0) - (y < TOP ? 14 : 0));
  for (let y = 0; y < H; y++) { const edge = at(y); for (let i = side > 0 ? Math.floor(edge) : 0; side > 0 ? i < c.w : i < edge; i++) { const k = y * c.w + i; c.a[k] = 0; c.z[k] = 0; c.glow[k] = 0; } }
  for (let y = TOP; y < F - 8; y++) { const e = at(y); for (let k = 0; k < 3; k++) c.dot(e - side * k, y, GLASS[3 - k], 9, 0, 0.9 - k * 0.2); }          // the glass edge catches light
  const q = random(seed);
  for (let k = 0; k < 9; k++) { const y = [TOP - 38, TOP - 20, TOP - 8, F + 6, F + 20, F + 36, F + 54, F + 100, F + 126][k], e = at(y), l = 14 + q(38), d = q(-14, 26); c.line(e - side * 8, y, e + side * l, y + d, k < 3 ? STEEL[4] : R.rust[3], k % 2 ? 3 : 4, { z: 9 }); if (k % 3 === 0) c.line(e + side * l, y + d, e + side * (l + 7), y + d + 16, R.rust[4], 3, { z: 9 }); }
  for (const [y, l, s] of [[TOP - 14, 96, 30], [F + 28, 88, 22], [F + 46, 60, 34]]) c.cable(at(y) - side * 6, y, at(y) + side * s, y + l, 12, R.dark, 5, { base: 3 });
  // cracks running back through the panes
  for (let k = 0; k < 8; k++) { let px = at(TOP + 40 + k * 38), py = TOP + 40 + k * 38; for (let j = 0; j < 5; j++) { const nx = px - side * (8 + q(18)), ny = py + q(-16, 16); if (ny > TOP + 6 && ny < F - 12) c.line(px, py, nx, ny, GLASS[3], 1, { z: 6, a: 0.7 }); px = nx; py = ny; } }
}
function board(c, X) {                                                       // the practice bay's chalkboard, hung from the roof
  const x = X(396), y = Y(216), w = 264, h = 152; for (const s of [16, w - 20]) c.line(x + s, TOP + 4, x + s, y, STEEL[4], 3, { z: 8 });
  c.block(x, y, w, h, R.wood, 4, { z: 13, edge: 5 }); c.rect(x + 9, y + 9, w - 18, h - 18, (i, j) => tone(R.board, 1.5 + (smooth(i, j * 2, 44, 19) - 0.4) * 2.4), { z: 6 });
  for (let k = 0; k < 16; k++) { const i = x + 16 + noise(k, 1) * 200, j = y + 16 + noise(k, 2) * 112; c.line(i, j, i + 22, j + noise(k, 3) * 8, R.board[4], 1); }
  c.rect(x + 14, y + 71, w - 28, 1, R.paper[1], { z: 7 }); c.block(x - 4, y + h - 2, w + 8, 7, R.wood, 5, { z: 17 }); c.rect(x + 20, y + h - 6, 14, 4, R.paper[4], { z: 18 });
}
function wall(c, x, w, seed) {                                                // the tower at each end
  tiles(c, x, 0, w, F, { seed, tw: 40, th: 40, broken: 0.72 }); stains(c, x, 20, w, F - 160, 12, seed);
  c.rect(x, F - 92, w, 92, (i, j) => tone(R.wall, j < 5 ? 5 - j * 0.5 : 2 + ((i % 64) < 3 ? -1.4 : (i % 64) < 5 ? 1 : 0)), { z: 5 }); pipe(c, x, 120, x + w, 120, 10, R.rust, 140); pipe(c, x, 150, x + w, 150, 6, R.metal, 110);
  floor(c, x, F, w, H - F, seed);
}
function rack(c, X, x, label) {                                               // a ceiling arm that holds one crate
  const m = X(x); c.block(m - 16, TOP + 2, 32, 14, STEEL, 4, { z: 16 }); c.tube(m, TOP + 14, m, Y(202), 5, 5, STEEL, 3, { z: 13 }); c.block(m - 24, Y(202), 48, 10, R.brass, 3, { z: 15 });
  for (const s of [-1, 1]) c.poly([[m + s * 24, Y(202) + 2], [m + s * 31, Y(200) + 6], [m + s * 31, Y(188)], [m + s * 27, Y(188)]], (i, j) => tone(R.brass, 3.4), { z: 14 });
  c.block(m - 19, TOP + 22, 38, 17, STEEL, 1, { z: 17 }); write(c, m, TOP + 27, label, hex("ffe59b"), 1, { centre: true, glow: 0.7 });
}
function buffer(c, X, face, metres) {                                         // the stand behind a moving plate
  const x = X(face) - 62; c.block(x, Y(146), 34, F - Y(146), R.metal, 3, { z: 13, edge: 4 }); c.block(x - 10, F - 16, 62, 16, R.metal, 3, { z: 15, edge: 3 }); c.poly([[x + 34, F - 50], [x + 52, F - 16], [x + 34, F - 16]], STEEL[3], { z: 12 });
  for (let i = 0; i < 34; i++) for (let j = 0; j < 12; j++) if ((i + j) % 16 < 8) c.dot(x + i, Y(146) + 6 + j, R.brass[4], 16);
  c.rect(x + 5, Y(92), 24, 24, hex("0a1c2c"), { z: 9, glow: 0.4 }); write(c, x + 17, Y(92) + 5, metres + "M", hex("ffe59b"), 2, { centre: true, glow: 1 });
  pipe(c, x + 17, Y(146), x + 17, TOP + 4, 4, R.brass, 90);
}
const frame = (metres) => {                                                   // the wall round a sliding door
  const c = new Canvas(52, F - TOP + 10), y = (v) => v - TOP, W = Y(168) - TOP;
  c.block(0, 0, 52, W, STEEL, 3, { z: 18, edge: 4 }); c.block(0, y(F) - 8, 52, 14, STEEL, 4, { z: 18, edge: 3 });
  for (let i = 0; i < 52; i++) for (let j = 0; j < 14; j++) if ((i + j) % 18 < 9) c.dot(i, W - 18 + j, R.brass[4], 20);
  c.rect(8, 24, 36, 34, hex("0a1c2c"), { z: 12, glow: 0.4 }); write(c, 26, 30, String(metres), hex("7df3ff"), 2, { centre: true, glow: 1 }); write(c, 26, 47, "METRES", hex("7df3ff"), 1, { centre: true, glow: 1 }); rivets(c, 6, 74, 40, 24, 20, STEEL);
  return c;
};
const soften = (c, x, w) => { gloom(c, x, 0, w, F, (u, v) => 0.86 + 0.14 * Math.min(1, v * 2)); gloom(c, x, F + 18, w, H - F - 18, (u, v) => 0.95 - v * 0.6); };

export function start() {                                                    // 0 to 800
  const X = (u) => u * 2, c = new Canvas(1600, H);
  tunnel(c, X, 104, 800, { seed: 3 }); wall(c, 0, X(110), 41); c.block(X(110) - 22, 0, 26, F, STEEL, 3, { z: 16, edge: 4 }); c.rect(X(110) + 4, 0, 200, 0, INK);
  door(c, X(47) - 42, F, 84, 178); lampBar(c, X(47) - 24, F - 206, 48); write(c, X(47), F - 226, "SKY BRIDGE", R.paper[2], 1, { centre: true });
  plant(c, X(134), F, 1.1, 4); poster(c, X(84), Y(178), 46, 62, 1);
  for (let i = -26; i < 26; i++) for (let j = 0; j < 12; j++) c.dot(X(190) + i - j, F - 6 + j, (i + 52) % 26 < 13 ? hex("ffd75e") : R.dark[1], 6, (i + 52) % 26 < 13 ? 0.35 : 0);   // where gravity ends
  c.block(X(190) - 62, TOP + 8, 124, 24, R.dark, 1, { z: 17, edge: 2 }); write(c, X(190), TOP + 16, "GRAVITY ENDS HERE", hex("ffd75e"), 1, { centre: true, glow: 1 });
  rail(c, X, 196, 748);
  for (const [x, l] of [[292, "60 KG"], [332, "120 KG"], [372, "240 KG"], [630, "60 KG"], [672, "120 KG"], [714, "240 KG"]]) rack(c, X, x, l);
  for (const u of [262, 524]) { c.block(X(u) - 26, TOP, 52, 16, R.red, 3, { z: 19, edge: 3 }); for (let i = 0; i < 90; i++) for (let j = 0; j < 8; j++) if ((i + j) % 18 < 9) c.dot(X(u) - 45 + i, F - 5 + j, R.red[3], 6); }
  buffer(c, X, 609, 3); board(c, X); soften(c, 0, c.w); snap(c, X, 770, 1, 5); return c;
}
export function middle() {                                                   // 1060 to 1560
  const X = (u) => (u - 1060) * 2, c = new Canvas(1000, H);
  tunnel(c, X, 1060, 1560, { seed: 6 });
  rail(c, X, 1128, 1497);
  // the café: a counter on the back wall, and its broken fish tank
  c.block(X(1286), Y(150), 128, 78, STEEL, 2, { z: 9, edge: 5 }); c.rect(X(1286) + 8, Y(150) + 8, 112, 62, (i, j) => (i + j * 0.6 > 66 + smooth(j, 2, 9, 4) * 26 ? null : tone(R.cyan, 0.8 + (j < 6 ? 1.4 : 0))), { z: 4, glow: 0.35 });
  for (let k = 0; k < 7; k++) c.line(X(1286) + 62, Y(150) + 38, X(1286) + 62 + Math.cos(k * 0.9) * 40, Y(150) + 38 + Math.sin(k * 0.9) * 28, GLASS[3], 1, { z: 8 });
  for (let k = 0; k < 6; k++) c.disc(X(1286) + 16 + k * 9, Y(150) + 64, 5, 4, tone(R.brass, 2 + k % 3), { z: 7 });
  c.block(X(1176), Y(128), 124, 6, R.wood, 5, { z: 14 }); for (const [i, r] of [[8, R.red], [24, R.cyan], [38, R.green], [56, R.brass], [70, R.cloth], [88, R.cyan]]) { c.tube(X(1176) + i + 5, Y(128) - 14, X(1176) + i + 5, Y(128) - 3, 5, 5, r, 2.4, { z: 12 }); c.rect(X(1176) + i + 3, Y(128) - 24, 4, 8, r[3], { z: 11 }); }
  c.block(X(1186), Y(196), 92, 70, R.board, 1, { z: 12, edge: 3 }); write(c, X(1209), Y(196) + 10, "TODAY", R.paper[4], 1, { centre: true }); ["TEA", "FISH PIE", "CLOUD CAKE"].forEach((w, i) => write(c, X(1186) + 10, Y(196) + 24 + i * 14, w, [R.paper[3], R.cloth[4], hex("9fe8c0")][i], 1));
  for (const [x, l] of [[1345, "60 KG"], [1385, "120 KG"], [1425, "240 KG"]]) rack(c, X, x, l);
  buffer(c, X, 1274, 6); soften(c, 0, c.w); snap(c, X, 1078, -1, 12); snap(c, X, 1524, 1, 9); return c;
}
export function end() {                                                      // 1806 to 2140
  const X = (u) => (u - 1806) * 2, c = new Canvas(668, H);
  tunnel(c, X, 1806, 2040, { seed: 8 }); wall(c, X(2034), c.w - X(2034), 47); c.block(X(2034) - 6, 0, 26, F, STEEL, 3, { z: 16, edge: 4 });
  rail(c, X, 1877, 1924); door(c, X(2085) - 42, F, 84, 178); lampBar(c, X(2085) - 24, F - 206, 48); write(c, X(2085), F - 226, "GRAVITY CORE", hex("d9a8ff"), 1, { centre: true, glow: 0.6 });
  for (let i = -26; i < 26; i++) for (let j = 0; j < 12; j++) c.dot(X(1934) + i - j, F - 6 + j, (i + 52) % 26 < 13 ? hex("ffd75e") : R.dark[1], 6, (i + 52) % 26 < 13 ? 0.35 : 0);
  plant(c, X(2020), F, 1, 9); soften(c, 0, c.w); snap(c, X, 1826, -1, 21); return c;
}

const sprite = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
const LOADS = {                                                               // the same size, but made of different things
  60: (c) => { c.block(1, 1, 50, 50, ramp("5a3a55", "845a6c", "b58478", "dcb48c", "f4d9a8", "fff2cf"), 3, { z: 8, edge: 3 }); for (let j = 7; j < 46; j += 6) for (let i = 5; i < 47; i += 8) c.rect(i + (j % 12 === 7 ? 0 : 4), j, 5, 3, hex("b58478"), { z: 6 }); },
  120: (c) => { c.block(1, 1, 50, 50, STEEL, 4, { z: 10, edge: 4 }); for (const i of [14, 33]) c.block(i, 4, 5, 44, STEEL, 5, { z: 13 }); for (const x of [5, 46]) for (const y of [5, 46]) c.ball(x, y, 2, STEEL, 5, { z: 15 }); },
  240: (c) => { c.block(0, 0, 52, 52, ramp("1c1626", "32263c", "4c3a50", "6a5266", "8d7284", "b79caa"), 3, { z: 13, edge: 7 }); c.block(9, 9, 34, 34, ramp("1c1626", "32263c", "4c3a50", "6a5266", "8d7284", "b79caa"), 2, { z: 9, edge: 3 }); for (const x of [4, 26, 47]) for (const y of [4, 47]) c.ball(x, y, 3, R.brass, 4, { z: 17 }); for (const y of [16, 26, 36]) for (const x of [3, 48]) c.rect(x - 1, y, 3, 4, hex("d9a8ff"), { z: 14, glow: 1 }); },
};
function globe(size, fish, i, n) {                                            // a ball of water, wobbling, with fish inside
  const c = new Canvas(size, size), m = size / 2, p = i / n * Math.PI * 2, r0 = m - 4;
  const W = ramp("1b3f8f", "2a68bd", "46a0dd", "86d8f5", "e6fbff");
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = x - m + 0.5, dy = y - m + 0.5, a = Math.atan2(dy, dx), r = r0 * (0.93 + 0.045 * Math.sin(a * 2 + p) + 0.025 * Math.sin(a * 3 - p * 2)), d = Math.hypot(dx, dy) / r;
    if (d > 1) continue;
    const rim = d > 0.9, light = (-dx * 0.5 - dy * 0.8) / r;
    c.dot(x, y, tone(W, 1 + light * 1.4 + (rim ? 2 : 0) + (d > 0.72 && light < -0.5 ? 1.4 : 0) + dither(x, y) * 0.6), Math.sqrt(1 - d * d) * 14, rim ? 0.45 : 0.22, rim ? 0.92 : 0.5);
  }
  fish.forEach(([k, s, turn, col], f) => {
    const q = p * turn + f * 2.4, x = m + Math.cos(q) * r0 * k, y = m + Math.sin(q * 2 + f) * r0 * 0.2 + (f - (fish.length - 1) / 2) * r0 * 0.45, way = -Math.sin(q) * turn > 0 ? 1 : -1, thin = Math.max(0.35, Math.abs(Math.sin(q))), wag = Math.sin(p * 3 + f) * s * 0.35;
    c.poly([[x - way * s * 0.8 * thin, y], [x - way * s * 1.7 * thin, y - s * 0.7 + wag], [x - way * s * 1.7 * thin, y + s * 0.7 + wag]], col[1], { z: 16, glow: 0.35 });
    c.disc(x, y, s * 1.1 * thin, s * 0.62, (a, b) => (b < -s * 0.1 ? col[2] : b > s * 0.3 ? col[0] : col[1]), { z: 18, glow: 0.35 }); c.disc(x + way * s * 0.1, y - s * 0.1, s * 0.3 * thin, s * 0.3, [255, 244, 230], { z: 18, glow: 0.35 }); c.dot(x + way * s * 0.7 * thin, y - 1, INK, 18);
  });
  c.disc(m - r0 * 0.42, m - r0 * 0.48, r0 * 0.2, r0 * 0.11, [255, 255, 255], { z: 16, glow: 0.8 }); c.disc(m - r0 * 0.62, m - r0 * 0.22, r0 * 0.05 + 1, r0 * 0.07 + 1, [255, 255, 255], { z: 16, glow: 0.8 }); return c;
}
const KOI = ramp("a8323a", "ff7a3d", "ffb45e"), BLUEFISH = ramp("5b2fae", "a45ff0", "dba8ff"), GOLD = ramp("b06a1e", "ffc83d", "fff0a0");

export function props() {
  const out = {}, two = (i) => String(i + 1).padStart(2, "0");
  for (const kg in LOADS) out["load" + kg] = sprite(52, 52, (c) => { LOADS[kg](c); c.block(6, 15, 40, 22, R.paper, 3, { z: 19, edge: 1 }); write(c, 26, 19, kg, hex("5a2030"), 2, { centre: true }); });
  out.frame12 = frame(12);
  out.wire = sprite(668, 52, (c) => { c.cable(0, 5, 667, 5, 38, R.dark, 5, { base: 3 }); });
  out.potplant = sprite(110, 120, (c) => { plant(c, 55, 112, 1.2, 6); c.outline(INK); });
  out.plunger = sprite(64, 92, (c) => { for (let k = 0; k < 6; k++) c.tube(2 + k * 7, 34, 6 + k * 7, 58, 2.4, 2.4, STEEL, 4, { z: 8 }); c.block(46, 4, 16, 84, R.red, 3, { z: 14, edge: 3, round: 4 }); c.rect(57, 14, 3, 64, hex("ffb48a"), { z: 17, glow: 0.7 }); c.outline(INK); });
  out.hatch = sprite(30, 212, (c) => { c.block(0, 0, 30, 212, STEEL, 3, { z: 12, edge: 4 }); for (let y = 18; y < 200; y += 50) { c.block(5, y, 20, 38, STEEL, 2, { z: 9, edge: 3 }); } for (let i = 0; i < 30; i++) for (let j = 0; j < 12; j++) if ((i + j) % 14 < 7) c.dot(i, 98 + j, R.brass[4], 13); c.rect(11, 80, 8, 10, hex("ff6b5a"), { z: 14, glow: 1 }); });
  [0, 12, 22, 28, 18, 6, -7, 0].forEach((b, i) => { out["net" + two(i)] = sprite(84, 348, (c) => {
    const at = (u, v) => [12 + u * 28 + b * Math.sin(v * Math.PI) * (0.8 + u * 0.4), 4 + v * 338 + u * (v - 0.5) * -10];
    for (let k = 0; k <= 4; k++) for (let v = 0; v < 1; v += 1 / 24) { const [x0, y0] = at(k / 4, v), [x1, y1] = at(k / 4, v + 1 / 24); c.line(x0, y0, x1, y1, R.paper[k === 0 || k === 4 ? 3 : 2], k === 0 || k === 4 ? 3 : 1.6, { z: 7 + k }); }
    for (let v = 0; v <= 1.001; v += 1 / 24) { const [x0, y0] = at(0, v), [x1, y1] = at(1, v); c.line(x0, y0, x1, y1, R.paper[2], 1.6, { z: 7 }); }
    for (const v of [0, 1]) { const [x, y] = at(0, v); c.block(x - 5, y - 4, 40, 7, R.red, 3, { z: 14 }); }
  }); });
  for (let i = 0; i < 12; i++) { out["globe" + two(i)] = globe(116, [[0.5, 10, 1, KOI], [0.42, 7, -1, GOLD]], i, 12); out["bowl" + two(i)] = globe(68, [[0.4, 7, -1, BLUEFISH]], i, 12); }
  for (let i = 0; i < 8; i++) out["drop" + two(i)] = globe(24, [], i, 8);
  for (const on of [0, 1]) out[on ? "bulb_on" : "bulb_off"] = sprite(16, 26, (c) => { c.block(4, 0, 8, 8, STEEL, 4, { z: 8 }); c.disc(7.5, 15, 6, 8, (i, j) => (on ? (i * i + j * j < 14 ? [255, 255, 255] : hex("8ff6ff")) : tone(STEEL, 2 - (i + j) * 0.12)), { z: 10, glow: on ? 1 : 0.1 }); });
  out.table = sprite(104, 92, (c) => { c.tube(52, 22, 52, 78, 4, 4, STEEL, 3, { z: 6 }); c.disc(52, 82, 24, 6, (i, j) => tone(STEEL, 3 - j * 0.4), { z: 7 }); for (let x = 4; x < 100; x++) { const l = 20 + Math.sin(x * 0.5) * 4 + (x % 20 < 10 ? 5 : 0); for (let y = 16; y < 16 + l; y++) c.dot(x, y, ((x >> 3) + (y >> 3)) % 2 ? R.paper[y > 28 ? 2 : 3] : R.cloth[y > 28 ? 2 : 3], 10 + Math.sin(x * 0.5) * 2); } c.disc(52, 16, 49, 8, (i, j) => (((i + 200) >> 3) + ((j + 200) >> 2)) % 2 ? R.paper[4] : R.cloth[4], { z: 14 }); c.outline(INK); });
  out.chair = sprite(56, 80, (c) => { for (const x of [12, 42]) c.tube(x, 44, x + (x < 20 ? -4 : 4), 76, 3, 2.6, R.wood, 3, { z: 6 }); c.block(6, 40, 44, 8, R.wood, 4, { z: 12 }); c.tube(10, 6, 10, 42, 3, 3, R.wood, 4, { z: 10 }); for (let k = 0; k < 3; k++) c.tube(10, 8 + k * 10, 34, 8 + k * 10, 2.6, 2.6, R.wood, 3.6, { z: 9 }); c.tube(34, 6, 34, 42, 3, 3, R.wood, 3, { z: 10 }); c.outline(INK); });
  out.parasol = sprite(128, 116, (c) => { c.tube(64, 20, 64, 110, 3, 3, R.wood, 4, { z: 5 }); for (let x = 4; x < 124; x++) { const u = (x - 64) / 60, y0 = 48 - Math.sqrt(Math.max(0, 1 - u * u)) * 42, y1 = 50 + Math.abs(Math.sin((x - 4) / 20 * Math.PI)) * 7; for (let y = y0; y < y1; y++) c.dot(x, y, Math.floor((x - 4) / 20) % 2 ? tone(R.paper, 3.6 - u * 0.8 - (y - y0) / 60) : tone(R.cloth, 3.6 - u - (y - y0) / 40), 10 + (1 - u * u) * 8); } c.ball(64, 5, 4, R.brass, 4, { z: 16 }); c.outline(INK); });
  out.croissant = sprite(44, 30, (c) => { c.disc(22, 22, 20, 5, (i, j) => tone(R.paper, 3.4 - j * 0.3), { z: 6 }); for (let k = 0; k < 7; k++) { const a = Math.PI * (1.05 + k / 6 * 0.9); c.ball(22 + Math.cos(a) * 12, 20 + Math.sin(a) * 9, 6 - Math.abs(k - 3) * 0.9, R.brass, 3 + (k % 2) * 0.8, { z: 9 }); } c.outline(INK); });
  out.coffee = sprite(22, 18, (c) => { const B = ramp("2c1620", "4c2a2a", "7a4a38", "b98a64"); c.disc(10, 9, 9, 7, (i, j) => tone(B, 1.4 - (i + j) * 0.12), { z: 8 }); c.disc(7, 6, 2.6, 1.6, B[3], { z: 9 }); });
  [[26, 7], [18, 3], [12, 9]].forEach(([s, seed], n) => { out["glass" + (n + 1)] = sprite(s * 2, s * 2, (c) => { const q = random(seed), pts = []; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 + q(0.8), r = s * (0.55 + q(0.4)); pts.push([s + Math.cos(a) * r, s + Math.sin(a) * r]); } c.poly(pts, (x, y) => ((x + y) % 14 < 4 ? GLASS[3] : GLASS[1]), { z: 8, a: 0.55 }); pts.forEach((p, k) => { const o = pts[(k + 1) % 5]; c.line(p[0], p[1], o[0], o[1], GLASS[3], 1.6, { z: 12, glow: 0.25 }); }); }); });
  out.neon = sprite(300, 92, (c) => {                                          // CAFE AETHER, on the bridge's roof
    for (const x of [30, 150, 268]) c.block(x, 62, 8, 30, STEEL, 2, { z: 5 }); c.block(6, 6, 288, 60, R.dark, 2, { z: 6, edge: 4 });
    for (const [d, a, col] of [[1, 0.35, NEON], [0, 1, [255, 214, 236]]]) for (const [i, j] of d ? [[-1, 0], [1, 0], [0, -1], [0, 1]] : [[0, 0]]) { write(c, 52 + i, 24 + j, "CAFE", col, 3, { a, glow: 1, z: 9 }); write(c, 138 + i, 24 + j, "AETHER", d ? hex("5ef0ff") : [226, 252, 255], 3, { a, glow: 1, z: 9 }); }
    c.tube(24, 30, 24, 46, 8, 7, R.paper, 2, { z: 9 }); for (const k of [0, 1, 2]) c.line(18 + k * 6, 20, 20 + k * 6, 14, NEON, 2, { glow: 1 }); for (let x = 14; x < 286; x += 3) c.dot(x, 57, NEON, 9, 1);
  });
  return out;
}
export const field = () => sprite(64, 352, (c) => { for (let y = 0; y < 352; y++) for (let x = 0; x < 64; x++) { const d = Math.abs(x - 31.5) / 32, v = (1 - d) ** 2 * 0.5 * (0.6 + 0.4 * Math.sin(y * 0.13 + Math.sin(x * 0.2) * 2)) + (Math.abs(x - 31.5) < 1 ? 0.35 : 0); c.dot(x, y, [255, 218, 130], 0, 1, Math.round(v * 9) / 20); } });
export const sheen = () => sprite(220, 340, (c) => { for (let y = 0; y < 340; y++) for (let x = 0; x < 220; x++) { const u = x + y * 0.5; if ((u > 150 && u < 186) || (u > 196 && u < 204)) c.dot(x, y, [190, 215, 255], 0, 1, 0.13 * Math.sin(y / 340 * Math.PI)); } });
