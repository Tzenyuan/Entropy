// What every room of Chapter 2 is built from: warm stone, iron, windows, pipes
// that carry golden light, and the people who have stopped.
import { Canvas, ramp, hex, mix, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";

export const STONE = ramp("2a1840", "42275a", "623b68", "875474", "ae7880", "d2a08c", "f0cfa2");
export const PLASTER = ramp("3a1f45", "5a2f54", "82455c", "ab6262", "cd8a6c", "e6b284", "f8dcae");
export const TEAL = ramp("1b1c44", "26305c", "36507a", "4c7890", "72a5a4", "a8cfb8", "e2f0cf");
export const IRON = ramp("1b1236", "2c1f4c", "443063", "644a7c", "8c6c94", "b898ac", "ecd6cc");
export const GOLD = ramp("5a2c3a", "93503c", "cc8238", "f4b445", "ffde7a", "fff6cf");
export const AMBER = ramp("6e2f48", "a44c4a", "d97a48", "f8ae5a", "ffd98c", "fff4cc");     // people made of glass
export const FROST = ramp("4a5a94", "7690c4", "a8c4e6", "d8ecfa", "ffffff");
export const make = (w, h, f) => { const c = new Canvas(w, h); f(c); return c; };
// Y turns a height in the game into a row of the picture, and F is the floor.
// A room taller than usual says so first. "raised" draws something higher up,
// so a whole house can be built on a hillside.
export let ROOM_H = 800, F = 632;
export const Y = (u) => ROOM_H - 40 - u * 2;
export function tall(h) { ROOM_H = h; F = Y(64); }
export function raised(lift, draw) { F -= lift; draw(); F += lift; }

// Blocks of stone or brick, each a little different, with worn edges.
export function wall(c, x, y, w, h, o = {}) {
  const r = o.ramp || STONE, base = o.base ?? 2.6, bw = o.bw || 44, bh = o.bh || 20, seed = o.seed || 1;
  c.rect(x, y, w, h, (i, j) => {
    const row = Math.floor(j / bh), sx = i + (row % 2) * bw / 2 + 4 * bw, col = Math.floor(sx / bw), u = sx % bw, v = j % bh;
    const worn = smooth(x + i, y + j, 90, seed) - 0.5;
    if (o.plaster && smooth(x + i, y + j, 58, seed + 2) * 0.7 + smooth(x + i, y + j, 15, seed + 4) * 0.3 < (o.plaster)) return tone(r, base + 0.6 + worn * 1.4 + (smooth(i, j, 7, seed) - 0.5) * 0.8 + dither(i, j) * 0.5);
    if (u < 2 || v < 2) return tone(r, base - 1.8);
    return tone(r, base + (noise(col, row, seed) - 0.5) * 1.3 + worn * 1.6 + (v < 4 || u < 4 ? 0.8 : v > bh - 3 ? -0.7 : 0) + dither(i, j) * 0.5);
  }, { z: o.z ?? 4 });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const row = Math.floor(j / bh), u = (i + (row % 2) * bw / 2 + 4 * bw) % bw; if (u < 2 || j % bh < 2) { const k = (Math.round(y) + j) * c.w + Math.round(x) + i; c.z[k] -= 1; } }
}
// A ledge that catches the sun, with a shadow under it.
export function ledge(c, x, y, w, h, r = STONE, base = 4) {
  c.block(x, y, w, h, r, base, { z: 14, edge: 3 });
  c.shade(Math.round(x), Math.round(y + h), Math.round(w), 14, (i, j) => 0.58 + 0.42 * (j - y - h) / 14);
}
// A person who has stopped, mid-step. Amber glass: bright on the side that
// faces the sun, dark on the other. "turn" is which way the head looks.
export const STILL = {
  stand: { legs: [[0.05, 0], [-0.08, 0]], arms: [[0.12, 0.1], [-0.16, 0.12]] },
  step: { legs: [[0.5, -0.1], [-0.4, -0.45]], arms: [[-0.5, 0.35], [0.55, 0.45]] },
  reach: { legs: [[0.1, 0], [-0.1, 0]], arms: [[1.15, 0.5], [0.3, 0.7]] },
  wave: { legs: [[0.08, 0], [-0.1, 0]], arms: [[2.45, 0.45], [-0.12, 0.1]] },
  read: { legs: [[0.06, 0], [-0.08, 0]], arms: [[0.5, 1.45], [0.62, 1.3]], page: true },
  hold: { legs: [[0.05, 0], [-0.08, 0]], arms: [[0.75, 1.35], [0.15, 0.3]] },
};
export function person(c, x, foot, k, pose, o = {}) {
  const p = STILL[pose], way = o.flip ? -1 : 1, turn = (o.turn ?? 1) * way, hip = foot - 38 * k, neck = hip - 27 * k, sun = { lx: -0.85, ly: -0.35, contrast: 1.9 };
  const limb = (px, py, a, b, l1, l2, r1, r2, base, z) => { const mx = px + way * Math.sin(a) * l1 * k, my = py + Math.cos(a) * l1 * k, ex = mx + way * Math.sin(a + b) * l2 * k, ey = my + Math.cos(a + b) * l2 * k; c.tube(px, py, mx, my, r1 * k, r2 * k, AMBER, base, { z, ...sun }); c.tube(mx, my, ex, ey, r2 * k, r2 * 0.85 * k, AMBER, base, { z, ...sun }); return [ex, ey]; };
  const back = limb(x + way * 3 * k, neck + 5 * k, ...p.arms[1], 13, 12, 4, 3, 0.9, 2); c.ball(back[0], back[1], 3 * k, AMBER, 1.6, { z: 2 });
  for (const i of [1, 0]) { const [ex, ey] = limb(x + (i ? 3 : -3) * way * k, hip - 2 * k, ...p.legs[i], 20, 18, 5.4, 4, i ? 0.7 : 1.6, i ? 1 : 3); c.tube(ex, ey, ex + way * 6 * k, ey + k, 3 * k, 2.2 * k, AMBER, 0.8, { z: 4 }); }
  // a coat or a dress: wide at the shoulders, folded towards the hem
  const long = o.skirt ? 24 : o.child ? 8 : 12, hem = o.skirt ? 14 : 9;
  c.poly([[x - 7 * k, neck + k], [x + 7 * k, neck + k], [x + 9 * k, neck + 7 * k], [x + 7.5 * k, hip - 8 * k], [x + hem * k, hip + long * k], [x - hem * k, hip + long * k], [x - 7.5 * k, hip - 8 * k], [x - 9 * k, neck + 7 * k]], (i, j, u) => tone(AMBER, 3.6 - u * 2.5 + (j > hip - 8 * k && Math.sin(u * 17) > 0.55 ? -0.6 : 0) - (Math.abs(j - hip + 8 * k) < k ? 1.2 : 0)), { z: 6 });
  c.poly([[x + turn * 5 * k, neck + k], [x - turn * 4 * k, neck + k], [x + turn * 2 * k, neck + 9 * k]], AMBER[4], { z: 7 });                                                   // a collar
  const hx = x + turn * 1.6 * k, hy = neck - 8.5 * k, hr = (o.child ? 9.6 : 8.6) * k;
  c.tube(x, neck + 2 * k, hx, hy + 5 * k, 3.4 * k, 3.4 * k, AMBER, 1.4, { z: 6, ...sun });
  c.disc(hx, hy, hr, hr * 1.06, (i, j) => { const hair = o.hat ? j < -hr * 0.25 : i * turn < -hr * (0.18 + 0.4 * clamp(j / hr)) || j < -hr * (0.42 - 0.12 * Math.sin(i / hr * 3)); return tone(AMBER, hair ? 1.1 - (i + j) / hr * 0.7 : 3.4 - i / hr * 0.9 - j / hr * 0.5); }, { z: 9 });
  if (o.hat) { c.rect(hx - 12 * k, hy - 5 * k, 24 * k, 2.6 * k, AMBER[1], { z: 13 }); c.rect(hx - 8 * k, hy - 14 * k, 16 * k, 9.5 * k, (i) => tone(AMBER, 2.4 - i / (8 * k)), { z: 12, round: 2 }); c.rect(hx - 8 * k, hy - 7 * k, 16 * k, 2 * k, AMBER[4], { z: 13 }); }
  else if (o.bun) c.ball(hx - turn * 8 * k, hy - 5 * k, 4.4 * k, AMBER, 1.4, { z: 10, ...sun });
  else if (o.long) c.poly([[hx - turn * 2 * k, hy - 7 * k], [hx - turn * 9.6 * k, hy - 2 * k], [hx - turn * 10.5 * k, hy + 13 * k], [hx - turn * 4 * k, hy + 12 * k]], (i, j, u) => tone(AMBER, 1.8 - u), { z: 10 });
  c.dot(hx + turn * (hr + 1), hy + 1.6 * k, AMBER[3], 12); c.dot(hx + turn * (hr + 1), hy + 2.2 * k, AMBER[3], 12); c.rect(hx + turn * 4.4 * k - (turn < 0 ? 1.6 * k : 0), hy - 0.6 * k, Math.max(1.6 * k, 2), Math.max(2.8 * k, 2), AMBER[0], { z: 13 });      // a nose, and an open eye
  const [ax, ay] = limb(x - way * 4 * k, neck + 6 * k, ...p.arms[0], 13, 12, 4.4, 3.2, 2.5, 11); c.ball(ax, ay, 3.2 * k, AMBER, 3.2, { z: 14, ...sun });
  if (p.page) c.poly([[ax - 2 * k, ay - 10 * k], [ax + way * 12 * k, ay - 13 * k], [ax + way * 14 * k, ay - k], [ax, ay + 2 * k]], (i, j) => (Math.round(j) % 4 ? AMBER[5] : AMBER[3]), { z: 15 });
  if (o.balloon) { c.line(ax, ay, ax + 6 * k, ay - 40 * k, AMBER[3], 1, { z: 10 }); c.disc(ax + 6 * k, ay - 50 * k, 9 * k, 11 * k, (i, j) => tone(AMBER, 3.2 - (i + j) / (7 * k)), { z: 10 }); }
  if (o.cup) { c.block(ax - 2 * k, ay - 6 * k, 7 * k, 7 * k, AMBER, 4, { z: 15, edge: 1 }); }
}
// The same person, seen only through an opening: nothing pokes out of it.
export function peek(c, x, y, w, h, draw) {
  const s = new Canvas(w, h); draw(s, w, h); c.paste(s, x, y);
}
// A window with a frame, a sill and sometimes somebody behind it.
export function windowAt(c, x, y, w, h, o = {}) {
  const r = o.frame || IRON, lit = o.lit ?? 0, warm = [hex("7a3350"), hex("c9654a"), hex("ffc772")];
  c.block(x - 5, y - 5, w + 10, h + 10, r, 2.6, { z: 9, edge: 3 });
  c.rect(x, y, w, h, (i, j) => {
    const shine = (i + j * 0.7) % 46 < 9 ? 0.16 : 0, base = lit ? mix(warm[0], warm[2], clamp(0.25 + lit * 0.7 - Math.hypot(i - w / 2, j - h * 0.35) / h * 0.7)) : mix(hex("341d4e"), hex("8a3f5e"), clamp(j / h * 0.8));
    return mix(base, hex("ffe2a8"), shine + dither(i, j) * 0.04);
  }, { z: 3, glow: lit * 0.3 });
  if (o.behind) o.behind(x, y, w, h);
  if (o.curtain) for (const s of [0, 1]) for (let j = 0; j < h; j++) { const q = 8 + (j / h) ** 2 * w * 0.16; c.rect(s ? x + w - q : x, y + j, q, 1, (i) => tone(o.curtain, 2.6 + Math.sin(i * 0.9 + j * 0.03) * 1.2), { z: 5 }); }
  for (let i = 1; i < (o.across || 2); i++) c.rect(x + w * i / (o.across || 2) - 2, y, 4, h, r[3], { z: 8 });
  for (let j = 1; j < (o.down || 2); j++) c.rect(x, y + h * j / (o.down || 2) - 2, w, 4, r[3], { z: 8 });
  if (o.sill !== false) ledge(c, x - 10, y + h + 5, w + 20, 8, o.sillRamp || STONE, 4.4);
}
// An iron pipe with glass sections, so the light inside can be seen passing.
export function glowPipe(c, x0, x1, y, rad = 9, o = {}) {
  c.tube(x0, y, x1, y, rad, rad, IRON, 3, { z: 8, lx: 0.2, contrast: 2.6 });
  for (let x = x0 + (o.from ?? 26); x < x1 - 50; x += o.gap || 96) {
    c.rect(x, y - rad + 2, 52, rad * 2 - 4, (i, j) => mix(hex("5a2a3e"), hex("e89a48"), clamp(1 - Math.abs(j - rad + 2) / rad) * 0.75), { z: 8, glow: 0.25 });
    c.rect(x, y - rad + 4, 52, 2, hex("ffe9b0"), { z: 10, a: 0.7 });
    for (const q of [x - 5, x + 51]) c.block(q, y - rad - 3, 8, rad * 2 + 6, GOLD, 2, { z: 13, edge: 2 });
  }
}
// Cobbles in rows, a kerb, and the open channel below where the pipes run.
export function street(c, x0, x1, seed = 3, o = {}) {
  const w = x1 - x0;
  c.rect(x0, F - 10, w, 34, (i, j) => {
    const gx = x0 + i, row = Math.floor(j / 8), sw = 22 - row * 1, q = gx + row * 9 + 900, u = q % sw, v = j % 8, n = noise(Math.floor(q / sw), row, seed);
    if (u < 2 || v < 1.5) return STONE[1];
    return tone(STONE, 2.8 + row * 0.35 + (n - 0.5) * 1.6 + (v < 3 ? 1.1 : 0) + (u < 4 ? 0.5 : 0) - (j < 3 ? 1.2 : 0) + dither(gx, j) * 0.4);
  }, { z: 5 });
  for (let i = 0; i < w; i++) for (let j = 0; j < 34; j++) { const row = Math.floor(j / 8), sw = 22 - row, u = (x0 + i + row * 9 + 900) % sw; if (u < 2 || j % 8 < 1.5) c.z[(F - 10 + j) * c.w + x0 + i] = 3; }
  for (let i = x0; i < x1; i += 72) c.block(i, F + 24, 71, 14, STONE, 3.6 + (noise(i, 2) - 0.5), { z: 14, edge: 2 });
  c.rect(x0, F + 38, w, ROOM_H - F - 38, (i, j) => tone(STONE, 0.7 + (j < 8 ? -0.6 : 0) + (smooth(x0 + i, j, 24, seed) - 0.5) * 1.4 + dither(i, j) * 0.4), { z: 2 });
  if (o.pipes !== false) { glowPipe(c, x0, x1, F + 66, 11, { from: 30 }); glowPipe(c, x0, x1, F + 104, 8, { from: 74, gap: 128 }); }
  for (let i = x0 + 10; i < x1; i += 240) { c.block(i, F + 38, 20, ROOM_H - F - 38, STONE, 2.4, { z: 18, edge: 3 }); c.block(i - 5, F + 38, 30, 10, STONE, 3.6, { z: 21, edge: 2 }); }
}
export function railing(c, x0, x1, top = 54) {                                // where the street is open to the sky
  for (let x = x0 + 8; x < x1; x += 18) c.tube(x, F - top + 6, x, F - 6, 1.8, 1.8, IRON, 3, { z: 10 });
  for (let x = x0 + 17; x < x1 - 10; x += 36) c.disc(x, F - top + 20, 6, 6, (i, j, d) => (d > 0.45 ? IRON[4] : null), { z: 11 });
  c.block(x0, F - top, x1 - x0, 7, IRON, 4, { z: 15, edge: 2 }); c.block(x0, F - 10, x1 - x0, 8, IRON, 3, { z: 14, edge: 2 });
  for (const x of [x0, x1 - 12]) { c.block(x, F - top - 10, 12, top + 8, STONE, 3.4, { z: 18, edge: 3 }); c.ball(x + 6, F - top - 14, 7, GOLD, 2.4, { z: 20 }); }
}
export function gate(c, x, words, o = {}) {                                    // a round-topped city door. x is its middle
  const w = 84, h = 178, r = o.ramp || STONE;
  c.poly([[x - 62, F], [x - 62, F - 150], [x - 44, F - 196], [x, F - 214], [x + 44, F - 196], [x + 62, F - 150], [x + 62, F]], (i, j) => { const a = Math.atan2(j - (F - 146), i - x), course = j < F - 146 ? Math.floor((a + 3.2) * 4.2) : Math.floor(j / 26); return tone(r, 3.4 + (course % 2 ? 0.5 : -0.3) + (i < x - 56 ? 1 : i > x + 56 ? -1 : 0) + dither(i, j) * 0.5); }, { z: 16 });
  c.poly([[x - w / 2, F], [x - w / 2, F - h + 34], [x - w / 3, F - h + 8], [x, F - h], [x + w / 3, F - h + 8], [x + w / 2, F - h + 34], [x + w / 2, F]], (i, j) => (Math.abs(i - x) < 1.6 ? INK : tone(IRON, 2.6 + ((j - F) % 44 > -4 ? 1.4 : 0) + (Math.abs(Math.abs(i - x) - 22) < 2 ? 1.2 : 0) + dither(i, j) * 0.5)), { z: 9 });
  for (const s of [-1, 1]) c.ball(x + s * 8, F - 78, 4, GOLD, 3, { z: 16 });
  c.block(x - 14, F - 222, 28, 26, GOLD, 2.6, { z: 22, edge: 3 }); c.rect(x - 8, F - 216, 16, 14, R.cyan[3], { z: 22, glow: 1 }); c.rect(x - 4, F - 212, 8, 6, R.cyan[4], { z: 22, glow: 1 });
  if (words) sign(c, x, F - 262, words);
}
export function sign(c, x, y, words, o = {}) {                                 // painted boards, one piece of wood each
  const k = o.k || 2, w = o.w || words.length * 6 * k + 26, h = 14 + 8 * k;
  c.block(x - w / 2, y, w, h, o.ramp || GOLD, o.base ?? 1.2, { z: 18, edge: 3, round: 3 }); write(c, x, y + 8, words, o.ink || GOLD[5], k, { centre: true, z: 20, glow: 0.35 });
}
// Crayon-bright chalk, on a scrap of grey card pinned to something.
export const CHALK = { red: hex("ff8f7a"), blue: hex("8fd0ff"), yellow: hex("ffe27a"), green: hex("a6e88e"), white: hex("fff8e8"), pink: hex("ffb0d0") };
export function pen(c, points, col, size = 2) {                               // a wobbly line a child might draw
  for (let i = 0; i + 1 < points.length; i++) { const [a, b] = points[i], [d, e] = points[i + 1], n = Math.max(2, Math.ceil(Math.hypot(d - a, e - b) / 3)); let px = a, py = b;
    for (let q = 1; q <= n; q++) { const t = q / n, x = a + (d - a) * t + (noise(q, i, 5) - 0.5) * 1.6, y = b + (e - b) * t + (noise(q, i, 6) - 0.5) * 1.6; c.line(px, py, x, y, col, size, { a: 0.9 }); px = x; py = y; } }
}
export function hoop(c, x, y, r, col, size = 2) { pen(c, Array.from({ length: 13 }, (_, i) => [x + Math.cos(i / 12 * 6.283) * r, y + Math.sin(i / 12 * 6.283) * r * 0.95]), col, size); }
// A street far away, up on arches, with everyone in it standing still.
export function viaduct(near) {
  const w = 1500, h = 330, c = new Canvas(w, h), deck = 128;
  c.rect(0, deck, w, h - deck, (i, j) => { const u = (i + 60) % 150 - 75, r = Math.hypot(u, Math.min(0, j - 74)); return j > 20 && r < 56 ? null : tone(near, 2.6 + (Math.abs(r - 60) < 5 && j > 12 ? 1.4 : 0) + (noise(i >> 4, j >> 3, 4) - 0.5) * 0.9 - j / 130 + (j % 24 < 2 ? -0.5 : 0)); });
  c.rect(0, deck - 16, w, 16, (i, j) => (j < 4 ? near[5] : (i % 14) < 5 ? near[4] : j < 13 ? null : near[3])); c.rect(0, deck, w, 6, near[4]);
  for (let x = 70; x < w; x += 190) { c.line(x, deck, x, deck - 84, near[2], 3); c.block(x - 6, deck - 98, 12, 15, near, 2, { edge: 1 }); }
  [[130, "step", { hat: true }], [232, "stand", { skirt: true, bun: true }], [258, "stand", { child: true, balloon: true, long: true }], [420, "wave", { flip: true }], [560, "hold", { cup: true }], [586, "hold", { cup: true, flip: true, bun: true }], [742, "read", {}], [905, "step", { flip: true, long: true, skirt: true }], [1010, "step", { child: true }], [1034, "reach", { bun: true, skirt: true, flip: true }], [1240, "stand", { hat: true }], [1388, "step", {}]].forEach(([x, pose, o]) => { const s = new Canvas(70, 118); person(s, 34, 104, o.child ? 0.6 : 0.86, pose, o); c.paste(s, x - 34, deck - 104); });
  c.rect(0, deck - 14, w, 3, near[4]);
  return c;
}
// A drop of light on its way to somewhere else.
export const pulse = () => make(72, 20, (c) => { c.disc(36, 9.5, 36, 10, (i, j, d) => { const k = (1 - d) ** 1.6; return k > 0.05 ? mix([110, 48, 14], [255, 232, 170], k).map((v) => v * Math.min(1, k * 2.2)) : null; }); });
// The way out of the core room: a door in the shaft, and the gangway to it.
export const cityDoor = () => make(150, 260, (c) => {
  c.block(0, 14, 150, 246, IRON, 3, { z: 14, edge: 5 }); for (let k = 0; k < 7; k++) for (const x of [9, 141]) c.ball(x, 34 + k * 34, 3, IRON, 5, { z: 20 }); c.rect(24, 52, 102, 208, (i, j) => mix(hex("fff0c0"), hex("e8743c"), clamp(Math.hypot(i - 51, (j - 120) * 0.6) / 96)), { z: 4, glow: 0.85 });
  c.poly([[24, 260], [24, 176], [44, 160], [58, 172], [58, 260]], hex("a4503c"), { z: 4, glow: 0.4 }); c.poly([[80, 260], [80, 150], [96, 138], [126, 160], [126, 260]], hex("8a3f40"), { z: 4, glow: 0.4 }); c.rect(68, 190, 3, 70, hex("6a2c40"), { z: 4 }); c.rect(64, 180, 11, 13, hex("fff6d0"), { z: 4, glow: 1 });
  for (const x of [24, 114]) c.block(x, 52, 12, 208, IRON, 4, { z: 12, edge: 3 }); c.block(20, 44, 110, 12, IRON, 4, { z: 18, edge: 3 }); c.block(22, 6, 106, 32, GOLD, 1.4, { z: 22, edge: 3, round: 3 }); write(c, 75, 15, "AETHER", GOLD[5], 2, { centre: true, z: 24, glow: 0.8 });
});
export const gangway = () => make(300, 40, (c) => { c.block(0, 0, 300, 14, IRON, 4, { z: 14, edge: 3 }); for (let i = 0; i < 300; i++) for (let j = 0; j < 8; j++) c.dot(i, 14 + j, (i + j) % 24 < 12 ? R.brass[4] : R.dark[1], 14); for (let x = 10; x < 290; x += 40) { c.line(x, 23, x + 20, 38, IRON[4], 3, { z: 10 }); c.line(x + 20, 38, x + 40, 23, IRON[4], 3, { z: 10 }); } c.rect(0, 36, 300, 4, IRON[3], { z: 11 }); });
