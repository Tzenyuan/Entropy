// The flywheel yard: a brick power hall with its roof gone, three great wheels,
// and the machines that throw steel balls at them.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK, plant } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, PLASTER, TEAL, IRON, GOLD, AMBER, F, ROOM_H, tall, make, wall, ledge, person, peek, windowAt, street, railing, gate, sign } from "./aether.mjs";
import { VIOLET } from "./machines.mjs";
import { tower } from "./hill.mjs";
export const ROOM_W = 3300;
const LINE = F - 88;                                                           // balls fly 44 units above the street

// One wheel. Its cups face the way the balls come from when they reach the bottom.
export const wheel = (rad, cups) => make(rad * 2 + 72, rad * 2 + 72, (c) => {
  const m = rad + 35.5;
  for (let k = 0; k < cups; k++) { const a = k / cups * 6.283 + 1.5708, px = m + Math.cos(a) * (rad + 1), py = m + Math.sin(a) * (rad + 1), tx = Math.sin(a), ty = -Math.cos(a), nx = Math.cos(a), ny = Math.sin(a), s = clamp(rad / 95, 0.85, 1.55);
    for (let q = -16; q <= 16; q++) { const d = 13 * Math.sqrt(1 - (q / 17) ** 2); for (let e = 0; e < 15; e++) if (Math.abs(e - d) < 3.4) c.disc(px + nx * q * s + tx * e * s, py + ny * q * s + ty * e * s, 1.6, 1.6, tone(GOLD, 3.6 - q / 12), { z: 16 }); } }
  c.disc(m, m, rad, rad, (i, j, d) => { const q = Math.sqrt(d) * rad; return q > rad - rad * 0.16 ? tone(IRON, 3.4 + (q > rad - 4 ? 1.4 : q < rad - rad * 0.14 ? -1.4 : 0) + dither(m + i, m + j) * 0.5) : null; }, { z: 14 });
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; c.tube(m + Math.cos(a) * rad * 0.2, m + Math.sin(a) * rad * 0.2, m + Math.cos(a) * rad * 0.86, m + Math.sin(a) * rad * 0.86, rad * 0.07, rad * 0.05, IRON, 3, { z: 9 }); }
  for (let k = 0; k < cups * 2; k++) { const a = (k + 0.5) / cups * 3.1416; c.ball(m + Math.cos(a) * rad * 0.92, m + Math.sin(a) * rad * 0.92, clamp(rad * 0.025, 1.6, 4), GOLD, 3, { z: 20 }); }
  c.disc(m, m, rad * 0.26, rad * 0.26, (i, j) => tone(GOLD, 3 - (i + j) / rad * 4), { z: 20 }); c.disc(m, m, rad * 0.18, rad * 0.18, (i, j) => tone(IRON, 3 - (i + j) / rad * 4), { z: 24 }); c.ball(m, m, rad * 0.08, GOLD, 3, { z: 26 });
});
export const wheelGlow = (rad) => make(rad * 2, rad * 2, (c) => { const m = rad - 0.5; c.disc(m, m, rad - 1, rad - 1, (i, j, d) => { const q = Math.sqrt(d), k = clamp(1 - Math.abs(q - 0.72) / 0.24) ** 1.5; return k > 0.04 ? [210 * k, 130 * k, 50 * k] : null; }); });
export const ball = (kg, rad) => make(48, 48, (c) => { c.ball(23.5, 23.5, rad, IRON, 3.2, { z: 10, contrast: 3 }); c.disc(23.5 - rad * 0.4, 23.5 - rad * 0.45, rad * 0.24, rad * 0.18, IRON[6]); write(c, 24, 20, String(kg), GOLD[5], 1, { centre: true, z: 30 }); c.outline(INK); });
export const thrower = () => make(196, 176, (c) => {                            // a barrel of coils, on a heavy foot
  c.poly([[44, 96], [140, 96], [160, 176], [24, 176]], (x, y, u) => tone(IRON, 4 - u * 2.6 - (y - 96) / 60), { z: 10 }); c.block(16, 160, 152, 16, IRON, 3, { z: 16, edge: 3 }); c.block(40, 116, 104, 9, GOLD, 2, { z: 16, edge: 2 });
  c.tube(30, 87, 186, 87, 25, 25, IRON, 2.6, { z: 12, lx: 0.2, contrast: 2.6 }); c.rect(46, 66, 58, 42, (i, j) => tone(IRON, 0.4 + j / 40), { z: 6, round: 5 });                                                         // the open breech
  for (const x of [116, 140, 164]) { c.tube(x, 60, x, 114, 7, 7, GOLD, 2.6, { z: 22 }); c.rect(x - 2, 62, 3, 50, VIOLET[3], { z: 28, glow: 0.6 }); } c.block(180, 56, 14, 62, IRON, 4, { z: 24, edge: 3 }); c.block(20, 60, 16, 54, R.red, 3, { z: 24, edge: 3, round: 4 });
  c.poly([[50, 40], [100, 40], [92, 64], [58, 64]], (x, y, u) => tone(IRON, 4.4 - u * 2.4), { z: 18 }); c.outline(INK);
});
export const coil = () => make(20, 72, (c) => { for (let y = 0; y < 72; y++) for (let x = 0; x < 20; x++) { const k = (1 - Math.abs(x - 9.5) / 10) ** 1.6 * clamp(Math.min(y, 71 - y) / 10); if (k > 0.05) c.dot(x, y, [190 * k, 130 * k, 255 * k], 0, 1); } });
export const brake = () => make(84, 60, (c) => { c.tube(42, 0, 42, 26, 6, 6, IRON, 4, { z: 10 }); c.poly([[4, 22], [80, 22], [74, 54], [58, 46], [42, 43], [26, 46], [10, 54]], (x, y, u) => ((x + y) % 24 < 12 ? tone(R.brass, 4 - u) : tone(R.red, 3 - u)), { z: 18 }); c.outline(INK); });
function tube(c, x0, x1) {                                                     // glass, so the ball can be watched all the way
  c.rect(x0, LINE - 24, x1 - x0, 48, (i, j) => mix(hex("3a2058"), hex("b488c8"), 0.12 + (j < 7 ? 0.5 - j * 0.05 : 0) + (j > 42 ? 0.2 : 0)), { z: 5, a: 0.55 }); for (const y of [LINE - 25, LINE + 23]) c.rect(x0, y, x1 - x0, 3, VIOLET[3], { z: 12, glow: 0.2 });
  for (let x = x0 + 20; x < x1; x += 74) { c.block(x, LINE - 30, 10, 60, GOLD, 2.4, { z: 18, edge: 2 }); c.tube(x + 5, LINE + 30, x + 5, F - 4, 4, 5, IRON, 2.4, { z: 8 }); c.block(x - 4, F - 10, 18, 12, IRON, 3, { z: 12, edge: 2 }); }
}
function frame(c, x, rad) {                                                    // the legs that carry a wheel, and its brake arm
  const y = LINE - rad; for (const s of [-1, 1]) { c.tube(x, y, x + s * rad * 0.78, F - 6, 8, 11, IRON, 2, { z: 7 }); c.block(x + s * rad * 0.78 - 20, F - 14, 40, 16, STONE, 3, { z: 14, edge: 3 }); } c.block(x - rad * 0.5, y + rad * 0.62, rad, 9, IRON, 2.4, { z: 8, edge: 2 });
  if (rad > 90) { c.tube(x, y - rad - 96, x, y - rad - 60, 8, 8, IRON, 2.6, { z: 8 }); c.block(x - rad - 26, y - rad - 108, rad * 2 + 52, 16, IRON, 3.4, { z: 16, edge: 3 }); for (const s of [-1, 1]) c.tube(x + s * (rad + 18), y - rad - 96, x + s * (rad + 18), F - 6, 7, 8, IRON, 2.4, { z: 9 }); for (let i = -rad; i < rad; i += 26) c.ball(x + i, y - rad - 100, 3, GOLD, 3, { z: 22 }); }
}
function generator(c, x) {                                                     // as big as a house, and running with nobody near it
  c.tube(x + 60, F - 170, x + 330, F - 170, 130, 130, TEAL, 2.4, { z: 6, lx: 0.1, contrast: 2.8 }); for (const i of [70, 134, 198, 262, 326]) c.block(x + i - 8, F - 306, 18, 272, IRON, 2.8, { z: 22, edge: 4 });
  for (let k = 0; k < 4; k++) c.rect(x + 86 + k * 64, F - 236, 40, 96, (i, j) => (i % 8 < 3 ? tone(GOLD, 2.6 + Math.sin(j * 0.2) * 1.2) : hex("ffb45a")), { z: 14, glow: 0.35, round: 6 });
  c.block(x + 20, F - 44, 352, 46, IRON, 2.4, { z: 18, edge: 4 }); c.disc(x + 34, F - 170, 40, 118, (i, j, d) => tone(IRON, 3.4 - (i + j / 3) / 34 - (d > 0.8 ? 1 : 0)), { z: 16 }); c.ball(x + 26, F - 170, 14, GOLD, 3, { z: 24 }); sign(c, x + 262, F - 36, "HALF THE CITY", { w: 204 });
}
export function spareWheel(c, x) {
  const w = wheel(96, 10); c.paste(w, x - 132, F - 242); for (let k = 0; k < 130; k++) { const a = noise(k, 1) * 6.283, q = 26 * Math.sqrt(noise(k, 2)); c.line(x + Math.cos(a) * q, F - 40 + Math.abs(Math.sin(a)) * 9 - 6, x + Math.cos(a + 0.7) * (q + 9), F - 36 + Math.sin(a) * 7 - 6, tone(R.wood, 3 + noise(k, 3) * 3), 2, { z: 26 }); }
  for (const i of [-9, 0, 9]) c.ball(x + i, F - 50, 6, R.paper, 2.4, { z: 32 }); c.block(x - 120, F - 14, 30, 14, R.wood, 3, { z: 24, edge: 3 }); c.block(x + 90, F - 14, 30, 14, R.wood, 3, { z: 24, edge: 3 });
}
function hall(c, x, w, seed) {                                                 // brick bays with tall arched windows and iron columns
  const top = 150; wall(c, x, top, w, F - top, { ramp: PLASTER, bw: 30, bh: 14, seed, base: 1.7 }); c.rect(x, F - 60, w, 60, (i, j) => tone(TEAL, 1.6 + (j < 4 ? 2 : 0) + (i % 44 < 2 || j % 30 < 2 ? -1 : 0) + dither(i, j) * 0.5), { z: 7 });
  const n = Math.round(w / 230); for (let k = 0; k < n; k++) { const cx = x + (k + 0.5) * w / n; c.disc(cx, top + 118, 62, 62, (i, j) => (j < 0 ? tone(STONE, 4) : null), { z: 10 }); windowAt(c, cx - 50, top + 118, 100, 150, { lit: noise(k, seed) * 0.6, across: 3, down: 3, sill: true });
    c.disc(cx, top + 118, 50, 50, (i, j) => (j < 0 ? (Math.abs(i) < 2 || Math.abs(Math.abs(i) + j * 0.8) < 2 ? IRON[3] : mix(hex("6a2c4e"), hex("f0a05c"), clamp(-j / 60))) : null), { z: 3, glow: 0.2 }); }
  for (let k = 0; k <= n; k++) { const cx = x + k * w / n; c.tube(cx, top - 10, cx, F, 11, 12, IRON, 2.6, { z: 12 }); c.block(cx - 18, top + 30, 36, 14, IRON, 3.4, { z: 22, edge: 3 }); }
  for (let i = x; i < x + w; i += 44) { const cut = noise(i, seed, 3) * 34; c.block(i, top - 22 + cut, 43, 26, STONE, 3.4, { z: 14, edge: 3 }); } c.block(x, top + 44, w, 12, IRON, 3, { z: 18, edge: 3 });                                    // the broken top of the wall
}
export function room() {
  tall(800); const c = new Canvas(ROOM_W, ROOM_H);
  wall(c, 0, 0, 200, F, { seed: 21, bw: 52, bh: 26, base: 2.4 }); c.block(172, 0, 30, F, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 212, 16); gate(c, 94, "HILL STREET");
  hall(c, 202, 690, 5); railing(c, 892, 1444, 60); hall(c, 1444, 640, 12); tower(c, 2160, 170, 51); hall(c, 2244, 460, 17); railing(c, 2704, 2950, 60); tower(c, 3040, 190, 54); wall(c, 3136, 0, 170, F, { seed: 25, bw: 52, bh: 26, base: 2.6 }); ledge(c, 3126, F - 300, 180, 14); gate(c, 3200, "POST");
  street(c, 0, ROOM_W, 13); generator(c, 2290);
  // somebody at the far window, still reading the dials
  peek(c, 1490, 268, 100, 150, (s) => person(s, 50, 190, 1.7, "read", { hat: true })); for (const x of [1523, 1556]) c.rect(x, 268, 4, 150, IRON[3], { z: 14 });
  tube(c, 526, 930); frame(c, 900, 68); spareWheel(c, 1230); tube(c, 1560, 2000); frame(c, 1960, 140); tube(c, 2480, 2860); frame(c, 2820, 170); plant(c, 1400, F, 1.1, 9); plant(c, 236, F, 1, 3);
  return c;
}
export function all() { const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0)); return { yard_left: cut(0, 1650), yard_right: cut(1650, 1650), wheel_small: wheel(68, 8), wheel_mid: wheel(140, 12), wheel_big: wheel(170, 14), wheel_glow: wheelGlow(140), ball1: ball(1, 11), ball2: ball(2, 14), ball4: ball(4, 17.5), thrower: thrower(), coil_light: coil(), brake: brake() }; }
