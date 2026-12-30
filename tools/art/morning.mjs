// The two endings: a morning above the clouds, and a morning on the ground.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither, random, ramp } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { STONE, IRON, GOLD, PLASTER, F, ROOM_H, make, wall, ledge, windowAt, street, railing } from "./aether.mjs";
import { MORNING, sky, skyline, engine, building } from "./city.mjs";
const GRASS = ramp("1e3a3a", "2c5644", "447a4a", "6ca050", "a4c45e", "e0e28a"), EARTH = ramp("2a1c26", "46302e", "6a4a3a", "926a4a", "ba9264", "e0c08c"), HILL = ramp("5e8a94", "76a29a", "92b89c", "b4cca0", "dce0b0");
export const LAND_X = 860;                                                     // where the city's stone ends, in pixels

function tree(c, x, y, h, seed) {
  c.tube(x, y, x + 4, y - h * 0.55, h * 0.05, h * 0.03, EARTH, 2, { z: 5 }); for (const s of [-1, 1]) c.tube(x + 2, y - h * 0.4, x + s * h * 0.18, y - h * 0.62, h * 0.025, h * 0.014, EARTH, 2, { z: 5 });
  for (let k = 0; k < 90; k++) { const a = noise(k, seed) * 6.28, r = Math.sqrt(noise(k, seed + 1)), i = Math.cos(a) * r, j = Math.sin(a) * r; c.ball(x + 4 + i * h * 0.36, y - h * 0.74 + j * h * 0.27, h * (0.05 + noise(k, 3) * 0.04), GRASS, 2.2 - j * 1.5 - i * 0.8 + noise(k, 9), { z: 8 + k % 5 }); }
}
const top = (x) => (smooth(x, 2, 190, 6) - 0.5) * 22 + (smooth(x, 3, 40, 8) - 0.5) * 8;
// The ground: hills behind, and earth nobody from Aether has ever stood on.
function land() {
  const c = new Canvas(2400, ROOM_H), w = c.w, q = random(6), A = 400;      // A: how much of it lies behind the city's edge
  for (let x = 0; x < w; x++) { const k = clamp((x - 60) / 560), h = (150 + smooth(x, 1, 420, 3) * 170 + smooth(x, 1, 90, 4) * 18) * k * k * (3 - 2 * k); for (let y = 0; y < h; y++) c.dot(x, F - y, tone(HILL, 3.4 - y / h * 2.2 + dither(x, y) * 0.7 + (smooth(x, y * 3, 60, 4) - 0.5) * 1.2)); }
  for (let k = 0; k < 34; k++) { const x = 620 + noise(k, 1) * (w - 620), h = 26 + noise(k, 2) * 40; c.disc(x, F - 90 - noise(k, 3) * 70, h * 0.5, h * 0.7, (i, j) => tone(HILL, 1.2 - j / h + dither(i & 3, j & 3) * 0.5)); }
  for (const [x, h, s] of [[330, 300, 4], [860, 230, 8], [1000, 360, 12], [1760, 420, 20]]) tree(c, x + A, F + 4, h, s);
  // a farmhouse with smoke in its chimney: somebody has been down here all along
  c.block(1330 + A, F - 128, 190, 128, PLASTER, 3, { z: 8, edge: 3 }); c.poly([[1312 + A, F - 124], [1538 + A, F - 124], [1500 + A, F - 190], [1350 + A, F - 190]], (i, j) => tone(R.rust, 2.6 + (Math.floor(j / 9) % 2) - (i % 16 < 2 ? 1 : 0)), { z: 12 }); c.block(1464 + A, F - 222, 24, 44, STONE, 3, { z: 10, edge: 2 }); windowAt(c, 1356 + A, F - 96, 44, 48, { lit: 0.8 }); c.block(1444 + A, F - 88, 42, 88, R.wood, 3, { z: 12, edge: 3 }); c.ball(1478 + A, F - 42, 3, GOLD, 4, { z: 14 });
  for (let k = 0; k < 60; k++) { const y = F - 226 - k * 3; c.disc(1476 + A + Math.sin(k / 9) * k * 0.3 + k * 0.5, y, 4 + k * 0.32, 3 + k * 0.26, (i, j) => (dither(i + 40 | 0, j + 40 | 0) + k / 60 < 0.95 ? hex("f4eede") : null)); }
  for (let x = 0; x < w; x++) for (let y = F - 6 + top(x) * 0.25; y < ROOM_H; y++) { const d = y - F + 6 - top(x) * 0.25; c.dot(x, y, d < 14 ? tone(GRASS, 3.6 - d / 7 + dither(x, y | 0) * 0.8) : tone(EARTH, 3 - d / 60 + (smooth(x, y, 24, 5) - 0.5) * 2 + (noise(x >> 2, y >> 2, 3) > 0.94 ? 1.4 : 0)), 6); }
  for (let k = 0; k < 900; k++) { const x = q(w), h = 5 + q(13) + (noise(Math.floor(x / 60), 4) > 0.7 ? 12 : 0), lean = q(-5, 7); c.line(x, F + 2, x + lean, F - h, GRASS[2 + Math.floor(q(3.4))], 1.6, { z: 10 }); if (q() > 0.93) c.ball(x + lean, F - h, 2.6, [GOLD, R.paper, R.red][Math.floor(q(3))], 4, { z: 12 }); }
  for (let k = 0; k < 24; k++) { const x = q(w); c.ball(x, F + 40 + q(90), 4 + q(9), STONE, 2.6, { z: 8 }); }
  c.block(1030 + A, F - 20, 90, 20, STONE, 3.6, { z: 16, edge: 4 });                // a flat stone, just right for a table
  return c;
}
// The last street of the city. Its edge is torn, and rests on the grass.
function shore() {
  const c = new Canvas(LAND_X + 60, ROOM_H);
  wall(c, 0, 120, 360, F - 120, { seed: 31, bw: 52, bh: 26, base: 2.8 }); ledge(c, -4, 116, 376, 14); for (let i = 0; i < 360; i += 52) c.block(i, 84, 32, 36, STONE, 3.4, { z: 14, edge: 3 }); for (const x of [0, 326]) c.block(x, 120, 34, F - 120, STONE, 3.2, { z: 16, edge: 4 }); windowAt(c, 66, 220, 64, 110, { lit: 0.3, down: 3 }); windowAt(c, 226, 220, 64, 110, { lit: 0.2, down: 3 });
  railing(c, 370, 660); street(c, 0, LAND_X, 9);
  for (let y = F - 6; y < ROOM_H; y++) { const edge = LAND_X - 14 - smooth(y, 2, 30, 4) * 70 - (y - F) * 0.3; for (let x = Math.floor(edge); x < c.w; x++) c.a[y * c.w + x] = 0; }
  return c;
}
const puff = (w, h, seed, col, thin) => make(w, h, (c) => c.rect(0, 0, w, h, (x, y) => { const d = Math.hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2)), v = smooth(x, y * 2, 70, seed) * 0.6 + smooth(x, y * 1.6, 24, seed) * 0.4; return v * 1.25 - d * d * 1.25 + 0.36 + dither(x, y) * thin > 0.3 ? mix(hex("ffffff"), col, clamp(y / h * 1.1)) : null; }));
function lastPicture(landed) {                                                 // the same city, twice. Neither is drawn as the better one
  const c = new Canvas(1280, 720); c.paste(sky(640, 250, landed ? 0 : 200, MORNING), -110, -60);
  if (landed) { const ring = new Canvas(1280, 720); engine(ring, 640, 420, 200, { ...MORNING, dead: true, whole: false }); c.paste(ring, 0, 0); }
  const s = skyline(MORNING), y = landed ? 236 : 150;
  for (let x = 0; x < 760; x++) { const u = Math.abs(x - 380) / 380, cut = u ** 3 * 300; for (let j = 0; j < s.h; j++) { const q = s.at(x + 500, j); if (q && j > cut) c.dot(260 + x, y + j, q); } }
  if (landed) for (let x = 0; x < 1280; x++) for (let j = Math.floor(600 + (smooth(x, 1, 200, 4) - 0.5) * 60); j < 720; j++) c.dot(x, j, tone(HILL, 2.8 - (j - 600) / 60 + dither(x, j) * 0.6));
  else {
    for (let x = 0; x < 760; x++) { const u = Math.abs(x - 380) / 380, d = 110 * (1 - u ** 2) * (0.7 + smooth(x, 1, 40, 6) * 0.6); for (let j = 0; j < d; j++) c.dot(260 + x, y + 414 + j, tone(MORNING.near, 3.6 - j / 34 + (smooth(x, j, 26, 5) - 0.5) * 2)); }
    const p = puff(700, 150, 5, hex("e8dcc0"), 0.4); for (const x of [-120, 420, 760]) c.paste(p, x, 610 - (x % 3) * 8);
  }
  c.shade(0, 0, 1280, 720, (x, y) => 0.86 - 0.26 * clamp(1 - Math.abs(y - 360) / 200)); return c;
}
const stone = (r, seed) => make(r * 2 + 4, r * 2 + 4, (c) => { c.disc(r + 2, r + 2, r, r * 0.86, (i, j) => tone(STONE, 3.2 - (i + j * 1.4) / r + (smooth(i + 40, j + 40, 5, seed) - 0.5) * 1.8)); c.outline(INK); });
const set = (on) => make(130, 150, (c) => {                                    // an old radio on a crate, with a brass key beside its dial
  c.block(8, 84, 114, 66, R.wood, 2.6, { z: 12, edge: 4 }); for (const y of [104, 126]) c.rect(12, y, 106, 2, R.wood[0]); c.block(18, 34, 88, 52, R.wood, 3.6, { z: 20, edge: 4, round: 5 }); c.disc(42, 60, 17, 17, (i, j) => (((i | 0) + (j | 0)) & 3 ? R.brass[2] : R.brass[0]), { z: 24 }); c.rect(66, 44, 32, 12, on ? GOLD[5] : GOLD[1], { z: 24, glow: on ? 1 : 0 }); c.line(on ? 88 : 72, 45, on ? 88 : 72, 55, R.red[3], 2, { z: 26 });
  for (const x of [72, 90]) c.ball(x, 70, 5, R.brass, 4, { z: 26 }); c.line(98, 36, 120, 2, R.metal[4], 2, { z: 14 }); c.line(112, 84, on ? 124 : 116, 62, R.brass[4], 4, { z: 26 }); c.ball(on ? 124 : 116, 62, 4, R.red, 3.6, { z: 28 });
});
const post = (on) => make(60, 160, (c) => { c.block(24, 50, 12, 110, IRON, 3, { z: 12, edge: 3 }); c.block(14, 148, 32, 12, IRON, 3.4, { z: 14, edge: 2 }); c.disc(30, 30, 28, 28, (i, j, d) => (d > 0.72 ? tone(IRON, 4.4 - (i + j) / 24) : on ? mix(hex("d8ffff"), hex("0f5f86"), clamp(d * 1.5)) : hex("141a34")), { z: 18, glow: on ? 0.8 : 0 }); if (on) c.disc(30, 30, 6, 6, hex("ffffff"), { z: 20, glow: 1 }); });

export function all() {
  const g = land(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(g, -x, 0));
  const horizon = make(2200, 420, (c) => { const ring = new Canvas(2200, 420); engine(ring, 1180, 300, 240, { ...MORNING, dead: true, whole: false }); c.paste(ring, 0, 0); c.paste(skyline(MORNING), 0, 0); });
  return { morn_sky: sky(1010, 330, 236, MORNING), calm_sky: sky(0, 0, 0, MORNING), morn_skyline: skyline(MORNING), calm_skyline: horizon, morn_tower1: building(150, 240, 3, MORNING), morn_tower2: building(110, 170, 4, MORNING),
    cloud1: puff(560, 170, 3, hex("e6d8c4"), 0.35), cloud2: puff(380, 120, 7, hex("dcd8d0"), 0.35), mist: puff(700, 220, 11, hex("eef2e8"), 0.9),
    bench: make(150, 46, (c) => { c.block(0, 4, 150, 10, R.wood, 4, { z: 18, edge: 3 }); for (const x of [14, 122]) c.block(x, 14, 14, 32, R.wood, 2.4, { z: 12, edge: 2 }); }), shore: shore(), land1: cut(0, 1200), land2: cut(1200, 1200), stone_big: stone(15, 2), stone_small: stone(8, 5), radio_off: set(false), radio_on: set(true), nova_post_on: post(true), nova_post_off: post(false),
    last_restore: lastPicture(false), last_shutdown: lastPicture(true) };
}
