// People who are not quite here: the Echo of Dr Imani Cole, made of light,
// and the old radios that still speak for everyone else.
import { Canvas, ramp, hex, tone, mix, clamp, noise, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
export const G = ramp("0a2c52", "125a86", "1f8fb8", "4fcbe6", "a5f3ff", "f2ffff");       // light, not colour
export const ECHO_W = 130, ECHO_H = 180;

// The same puppet idea as the hero: angles for legs and arms, 0 hangs down.
function cole(pose, p) {
  const c = new Canvas(ECHO_W, ECHO_H), X = 62, foot = 170, sit = pose.sit ?? 0;
  const hip = foot - 74 + sit, chest = hip - 42 + Math.sin(p) * 0.8, headY = chest - 25 + Math.sin(p - 0.5) * 0.8, headX = X + (pose.lean ?? 1);
  const limb = (x, y, a, b, l1, l2, r1, r2, base, z) => { const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1, hx = kx + Math.sin(a + b) * l2, hy = ky + Math.cos(a + b) * l2; c.tube(x, y, kx, ky, r1, r2 + 0.6, G, base, { z }); c.tube(kx, ky, hx, hy, r2 + 0.4, r2, G, base, { z }); return [hx, hy]; };
  const far = limb(X + 6, chest + 4, ...pose.arms[1], 19, 17, 6, 4.6, 1, 0); c.ball(far[0], far[1] + 2, 4, G, 2.4, { z: 1 });
  for (const [i, base] of [[1, 0.8], [0, 1.6]]) { const [a, b] = pose.legs[i], [fx, fy] = limb(X + (i ? 5 : -3), hip, a, b, 37, 34, 7.4, 5, base, i ? 0 : 3); c.tube(fx - 1, fy + 1, fx + 10, fy + 3, 4.6, 3.2, G, base, { z: 4 }); }
  for (let k = 0; k < 70 - sit * 0.8; k++) {                                       // the long white coat
    const t = k / 70, w = 11 + t * 9 - (k < 8 ? 3 - k * 0.4 : 0), x = X - 2 - t * 3 + Math.sin(t * 5 + p) * t * 1.2;
    c.rect(x - w, chest - 2 + k, w * 2, 1, (i) => { const u = i / (w * 2); if (u > 0.6 && u < 0.78 + t * 0.2 && k > 2) return tone(G, 1.2 + (k % 9 === 0 ? -0.6 : 0)); return tone(G, 3 + (u < 0.1 ? 1.2 : 0) + (Math.sin(u * 11 + t * 2) > 0.8 ? -0.8 : 0) - t * 0.6); }, { z: 8 });
  }
  c.tube(headX - 2, headY + 9, X, chest, 4, 5, G, 1.8, { z: 6 });
  c.tube(headX, headY - 2, headX + 2, headY + 5, 10, 8, G, 2.7, { z: 12 });
  for (let k = 0; k < 90; k++) { const a = 1.7 + noise(k, 4) * 3.75, r = 4 + noise(k, 5) * 13; c.ball(headX - 4 + Math.cos(a) * r, headY - 7 + Math.sin(a) * r, 4.4, G, 1 + noise(k, 6) * 1.7, { z: 10 }); }   // a cloud of curls
  for (const x of [3, 9]) { c.rect(headX + x - 1, headY - 2, 6, 5, (i, j) => (i === 0 || j === 0 || i === 5 || j === 4 ? G[5] : G[4]), { z: 18, glow: 0.6 }); } c.rect(headX + 8, headY + 7, 4, 1, G[1], { z: 18 });
  const near = limb(X - 4, chest + 5, ...pose.arms[0], 19, 17, 6.4, 4.8, 3, 14); c.ball(near[0], near[1] + 1, 4.4, G, 3, { z: 16 });
  if (pose.board) { const [x, y] = near; c.poly([[x - 4, y - 14], [x + 14, y - 18], [x + 18, y + 4], [x, y + 8]], (i, j) => ((j - Math.floor(y)) % 4 === 0 ? G[2] : G[4]), { z: 18 }); }
  if (pose.watch) c.disc(near[0] + 2, near[1] - 4, 5, 5, (i, j) => (Math.abs(i) < 1 && j < 1 ? G[0] : G[5]), { z: 20, glow: 1 });
  if (pose.stool) { c.rect(X - 20, foot - 34, 36, 6, G[2], { z: 2 }); for (const x of [X - 16, X + 10]) c.rect(x, foot - 28, 4, 32, G[1], { z: 1 }); }
  return c;
}
// Tomas Reyes: broad, in a hard hat and a tool belt, and always mid-story.
function reyes(pose, p) {
  const c = new Canvas(ECHO_W, ECHO_H), X = 60, foot = 170, sit = pose.sit ?? 0, hip = foot - 68 + sit, chest = hip - 40 + Math.sin(p) * 0.8, hx = X + 2 + (pose.lean ?? 0), hy = chest - 21 + Math.sin(p - 0.5) * 0.8;
  const limb = (x, y, a, b, l1, l2, r1, r2, base, z) => { const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1, ex = kx + Math.sin(a + b) * l2, ey = ky + Math.cos(a + b) * l2; c.tube(x, y, kx, ky, r1, r2 + 0.6, G, base, { z }); c.tube(kx, ky, ex, ey, r2 + 0.4, r2, G, base, { z }); return [ex, ey]; };
  const far = limb(X + 9, chest + 5, ...pose.arms[1], 19, 17, 7.4, 5.6, 1.1, 0); c.ball(far[0], far[1] + 1, 5, G, 2.4, { z: 1 });
  for (const [i, base] of [[1, 0.9], [0, 1.8]]) { const [fx, fy] = limb(X + (i ? 6 : -5), hip, ...pose.legs[i], 34, 31, 9, 6.4, base, i ? 0 : 3); c.tube(fx - 1, fy + 1, fx + 11, fy + 3, 5.4, 4, G, base - 0.5, { z: 4 }); }
  c.tube(X, chest + 6, X, hip - 6, 16, 17.5, G, 2.6, { z: 6 }); c.poly([[X - 9, chest - 4], [X + 12, chest - 4], [X + 13, hip], [X - 9, hip]], (x, y) => tone(G, 1.7 - (x - X) / 30), { z: 20 }); for (const s of [-7, 9]) c.line(X + s, chest - 6, X + s, chest + 12, G[4], 3, { z: 22 });
  c.rect(X - 18, hip - 6, 37, 7, G[1], { z: 22 }); for (const [x, h] of [[-15, 12], [-4, 15], [10, 11]]) c.rect(X + x, hip - 3, 7, h, G[3], { z: 23 });
  c.disc(X + 3, chest + 11, 5 + Math.sin(p * 2) * 0.8, 5 + Math.sin(p * 2) * 0.8, G[5], { z: 24, glow: 1 });                                                  // his mended heart
  c.tube(hx, hy + 6, X, chest, 6, 7, G, 1.7, { z: 6 }); c.tube(hx, hy - 2, hx + 2, hy + 5, 11, 10, G, 3, { z: 12 }); c.ball(hx + 12, hy + 2, 3, G, 3.6, { z: 22 });
  c.tube(hx + 2, hy + 7, hx + 13, hy + 7, 3.4, 2.4, G, 0.8, { z: 22 }); c.line(hx + 5, hy - 2, hx + 9, hy - 3, G[0], 2, { z: 24 });
  c.disc(hx, hy - 7, 14, 12, (i, j) => (j > 1 ? null : tone(G, 4.4 - i / 9 - j / 14)), { z: 24 }); c.rect(hx - 15, hy - 8, 34, 4, G[5], { z: 26 }); c.rect(hx + 7, hy - 14, 6, 5, G[5], { z: 28, glow: 1 });
  const near = limb(X - 9, chest + 6, ...pose.arms[0], 19, 17, 7.8, 6, 3, 25); c.ball(near[0], near[1] + 1, 5.4, G, 3.2, { z: 28 });
  return c;
}
// Suri Lang: a short puppet with a long plait, goggles pushed up, and a coil of
// cable over one shoulder. She is always in the middle of fixing something.
function lang(pose, p) {
  const c = new Canvas(ECHO_W, ECHO_H), X = 60, foot = 170, sit = pose.sit ?? 0, hip = foot - 62 + sit, chest = hip - 36 + Math.sin(p) * 0.8, hx = X + 3 + (pose.lean ?? 0), hy = chest - 21 + Math.sin(p - 0.5) * 0.8;
  const limb = (x, y, a, b, l1, l2, r1, r2, base, z) => { const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1, ex = kx + Math.sin(a + b) * l2, ey = ky + Math.cos(a + b) * l2; c.tube(x, y, kx, ky, r1, r2 + 0.6, G, base, { z }); c.tube(kx, ky, ex, ey, r2 + 0.4, r2, G, base, { z }); return [ex, ey]; };
  const far = limb(X + 7, chest + 4, ...pose.arms[1], 17, 16, 5.6, 4.4, 1, 0); c.ball(far[0], far[1] + 1, 4, G, 2.4, { z: 1 });
  for (const [i, base] of [[1, 0.8], [0, 1.6]]) { const [fx, fy] = limb(X + (i ? 5 : -4), hip, ...pose.legs[i], 31, 28, 7.6, 5.6, base, i ? 0 : 3); c.tube(fx - 1, fy + 1, fx + 10, fy + 3, 5.2, 4, G, base - 0.4, { z: 4 }); }
  c.tube(X, chest + 4, X, hip - 4, 11.5, 12.5, G, 2.4, { z: 6 }); c.rect(X - 13, hip - 6, 27, 6, G[1], { z: 20 }); c.rect(X + 2, hip - 4, 8, 11, G[3], { z: 21 });
  for (let k = 0; k < 3; k++) c.disc(X - 2 + k, chest + 14, 19 - k * 3, 21 - k * 3, (i, j, d) => (d > 0.8 ? G[k % 2 ? 2 : 4] : null), { z: 22 + k });                        // the cable
  for (let k = 0; k < 10; k++) c.ball(hx - 11 - k * 1.1 + Math.sin(p + k * 0.5) * k * 0.16, hy - 2 + k * 6, 5 - k * 0.24, G, k % 2 ? 1.2 : 2.2, { z: 9 });                    // the plait
  c.tube(hx - 1, hy + 7, X, chest, 4, 5, G, 1.7, { z: 6 }); c.tube(hx, hy - 1, hx + 2, hy + 5, 10, 8.4, G, 3, { z: 12 }); c.ball(hx + 11, hy + 2, 2.4, G, 3.6, { z: 20 });
  c.disc(hx - 1, hy - 4, 13, 12, (i, j) => (j > i * 0.5 + 1 ? null : tone(G, 1.6 - i / 14 + (Math.sin(i * 1.3) > 0.6 ? 0.8 : 0))), { z: 18 });
  c.line(hx - 12, hy - 7, hx + 12, hy - 11, G[0], 3, { z: 24 }); for (const s of [3, 11]) c.disc(hx + s, hy - 12, 5, 5, (i, j, d) => (d > 0.6 ? G[1] : G[5]), { z: 26, glow: 0.7 });
  c.line(hx + 7, hy - 1, hx + 10, hy - 1, G[0], 2, { z: 22 }); c.line(hx + 6, hy + 7, hx + 10, hy + (pose.cross ? 6 : 8), G[1], 1.6, { z: 22 });
  const near = limb(X - 7, chest + 5, ...pose.arms[0], 17, 16, 6, 4.6, 3, 26); c.ball(near[0], near[1] + 1, 4.4, G, 3.2, { z: 28 });
  if (pose.meter) { c.block(near[0] - 5, near[1] - 12, 15, 20, G, 2.4, { z: 32, edge: 2 }); c.disc(near[0] + 2, near[1] - 6, 5, 5, G[5], { z: 34, glow: 1 }); }
  if (pose.fuse) { c.line(near[0], near[1] - 1, near[0] + 14, near[1] - 5, G[5], 5, { z: 32, glow: 0.8 }); c.ball(near[0] + 14, near[1] - 5, 3, G, 1, { z: 34 }); }
  if (pose.stool) { c.rect(X - 18, hip + 4, 34, 6, G[2], { z: 2 }); for (const x of [X - 15, X + 9]) c.rect(x, hip + 10, 4, foot - hip - 4, G[1], { z: 1 }); }
  return c;
}
const POSES = {
  meter: { legs: [[0.1, -0.05], [-0.16, 0]], arms: [[0.7, 1.3], [-0.2, 0.5]], suri: true, meter: true, cross: true },
  fuse: { legs: [[0.06, 0], [-0.2, 0.06]], arms: [[1.1, 0.9], [0.3, 1.7]], suri: true, fuse: true, lean: 3 },
  tired: { legs: [[1.35, -1.35], [1.2, -1.3]], arms: [[0.55, 1.95], [0.4, 0.5]], suri: true, sit: 27, stool: true, lean: 4, cross: true },
  boast: { legs: [[0.12, -0.06], [-0.16, 0.02]], arms: [[1.2, 1.1], [-0.5, 1.3]], tomas: true },
  heart: { legs: [[0.06, -0.04], [-0.12, 0]], arms: [[0.35, 2.1], [-0.1, 0.25]], tomas: true },
  feel: { legs: [[1.3, -1.9], [0.3, -1.5]], arms: [[0.9, 0.35], [0.5, 1.2]], sit: 26, lean: 6, tomas: true },
  watch: { legs: [[0.06, -0.04], [-0.1, 0]], arms: [[0.5, 1.6], [-0.1, 0.3]], watch: true },
  crate: { legs: [[0.1, -0.06], [-0.12, 0]], arms: [[0.55, 1.1], [1.25, 0.15]], board: true, lean: 2 },
  think: { legs: [[1.35, -1.3], [1.2, -1.35]], arms: [[0.7, 1.95], [0.5, 0.9]], sit: 34, stool: true, lean: 3 },
};
// Light that is losing its place: lines missing, and rows that slip sideways.
export function echo(kind, n, count = 8) {
  const src = (POSES[kind].tomas ? reyes : POSES[kind].suri ? lang : cole)(POSES[kind], n / count * 6.283), c = new Canvas(ECHO_W, ECHO_H);
  for (let y = 0; y < ECHO_H; y++) {
    const band = Math.floor(y / 5), slip = noise(band, n, 31) > 0.9 ? Math.round((noise(band, n, 32) - 0.5) * 16) : 0, dim = y % 3 === 0 ? 0.42 : 0.88, lost = clamp((y - 118) / 56);
    for (let x = 0; x < ECHO_W; x++) { const i = y * ECHO_W + x - slip, col = src.at ? src.at(x - slip, y) : null; if (!col) continue; if (lost > 0 && noise(x >> 1, y >> 1, 7 + (n >> 1)) < lost * 0.95) continue; c.dot(x, y, col, 0, 0.8, dim); }
  }
  for (let k = 0; k < 14; k++) { const t = (noise(k, 3) + n / count) % 1; c.rect(22 + noise(k, 4) * 80, 172 - t * 130, 2, 2, G[4], { glow: 1, a: Math.max(0.05, 1 - t) }); }
  return c;
}
export function coleFace() {
  const S = 148, c = new Canvas(S, S), m = 76;
  for (let k = 0; k < 420; k++) { const a = noise(k, 1) * 6.283, r = 30 + noise(k, 2) * 24, y = 54 + Math.sin(a) * r * 0.92; if (y > 100) continue; c.ball(m - 4 + Math.cos(a) * r, y, 6.5, G, 0.6 + noise(k, 3) * 1.8, { z: 2 }); }
  c.poly([[8, 148], [20, 124], [54, 110], [98, 110], [130, 126], [140, 148]], (x, y, u) => tone(G, 3.3 - Math.abs(x - 76) / 60 + dither(x, y) * 0.5)); c.poly([[56, 112], [76, 146], [96, 112]], (x, y) => tone(G, 1)); for (const s of [-1, 1]) c.poly([[m + s * 18, 108], [m + s * 40, 114], [m + s * 14, 148]], (x, y) => tone(G, 4));
  c.rect(62, 90, 28, 26, (i, j) => tone(G, 1.2 + i / 26));
  c.poly([[46, 48], [46, 72], [54, 90], [70, 102], [82, 102], [97, 90], [104, 70], [102, 46], [84, 34], [60, 34]], (x, y) => tone(G, 2.4 + (x - 76) / 30 - (y > 92 ? 0.7 : 0) - (y < 50 ? 0.7 : 0) + dither(x, y) * 0.4));
  for (let k = 0; k < 40; k++) c.ball(48 + k * 1.4, 40 - Math.sin(k / 40 * 3.14) * 9 + noise(k, 9) * 5, 6, G, 0.8 + noise(k, 8) * 1.6, { z: 4 });
  for (const x of [56, 82]) { c.rect(x, 60, 22, 17, (i, j) => (i < 2 || j < 2 || i > 19 || j > 14 ? G[5] : tone(G, 3.4 + (i + j) / 30)), { round: 5, glow: 0.5 }); c.rect(x + 9, 65, 5, 8, G[0]); c.rect(x + 11, 65, 2, 3, G[5]); c.line(x + 1, 54, x + 20, 52, G[0], 3); } c.line(78, 67, 82, 67, G[5], 2);
  c.line(80, 78, 82, 84, G[1], 2); c.line(68, 92, 88, 91, G[0], 2.4); c.line(73, 96, 84, 96, G[1], 1.4);
  const out = new Canvas(S, S); for (let y = 0; y < S; y++) { const slip = [31, 32, 33, 96, 97].includes(y) ? 6 : 0; for (let x = 0; x < S; x++) { const col = c.at(x - slip, y); if (col) out.dot(x, y, y % 3 ? col : mix(col, G[0], 0.45), 0, 0, y % 3 ? 1 : 0.8); } } return out;
}
export function radio() {                                                          // small, wooden and stubborn
  const c = new Canvas(88, 104), W = ramp("3a1f1d", "5e3426", "8a5030", "b87440", "e0a05c", "ffd090");
  c.line(66, 40, 80, 4, R.metal[4], 2, { z: 8 }); c.ball(80, 4, 3, R.metal, 4, { z: 10 }); c.line(24, 34, 32, 27, W[3], 4); c.line(32, 27, 56, 27, W[3], 4); c.line(56, 27, 64, 34, W[3], 4);
  c.block(8, 34, 72, 44, W, 3, { z: 16, round: 7, edge: 3 }); c.rect(15, 41, 32, 30, (i, j) => (j % 4 < 2 ? W[0] : W[2]), { z: 10, round: 4 });
  c.rect(52, 42, 22, 12, (i, j) => mix(hex("ff9a3d"), hex("fff0b8"), i % 5 === 0 ? 0 : 0.6), { z: 16, glow: 1, round: 2 }); c.rect(61, 42, 2, 12, R.red[3], { z: 18 }); for (const x of [57, 69]) { c.ball(x, 64, 5, R.brass, 3, { z: 22 }); c.line(x, 64, x + 2, 60, W[0], 1.4, { z: 26 }); }
  c.block(16, 78, 56, 26, R.dark, 2, { z: 8, edge: 2 }); c.rect(20, 84, 48, 3, R.dark[4], { z: 8 }); c.outline(INK); return c;
}
export function radioFace() {
  const c = new Canvas(148, 148), W = ramp("3a1f1d", "5e3426", "8a5030", "b87440", "e0a05c", "ffd090");
  c.line(112, 36, 136, 6, R.metal[4], 3, { z: 8 }); c.ball(136, 7, 4, R.metal, 4, { z: 10 });
  c.block(8, 34, 132, 98, W, 3, { z: 16, round: 14, edge: 5 }); c.disc(52, 84, 36, 36, W[0]); c.disc(52, 84, 32, 32, (i, j) => ((i + 60) % 6 < 3 !== (j + 60) % 6 < 3 ? W[2] : W[1])); c.disc(52, 84, 9, 9, W[3]);
  c.rect(94, 48, 38, 24, (i, j) => (i % 8 === 0 && j > 12 ? hex("8a4726") : mix(hex("ff9a3d"), hex("fff0b8"), 0.6)), { glow: 1, round: 4 }); c.rect(110, 48, 3, 24, R.red[3]);
  for (const y of [90, 114]) { c.ball(113, y, 10, R.brass, 3, { z: 20 }); c.line(113, y, 118, y - 7, W[0], 2.4); } c.outline(INK); return c;
}
export function messageFace() { const c = new Canvas(148, 148); c.rect(0, 0, 148, 148, (i, j) => { const v = noise(i >> 1, j >> 1, 3) * (0.35 + 0.65 * noise(j >> 3, 1, 5)); return mix(hex("05060f"), hex("a9b2e6"), v * 0.8); }); for (let k = 0; k < 148; k++) { const y = 74 + Math.sin(k * 0.5) * 22 * Math.sin(k / 148 * 3.14) * noise(k >> 2, 2); c.rect(k, y, 2, 3, [238, 242, 255], { glow: 1 }); } return c; }

export function suriFace() {
  const S = 148, c = new Canvas(S, S);
  c.poly([[14, 148], [28, 124], [58, 112], [94, 112], [124, 126], [136, 148]], (x, y) => tone(G, 2.6 - (x - 76) / 50 + dither(x, y) * 0.5)); for (let k = 0; k < 3; k++) c.line(28 + k * 7, 122 + k * 2, 96 + k * 7, 148, G[k % 2 ? 1 : 4], 5);
  c.rect(64, 92, 26, 26, (i) => tone(G, 1.2 + i / 26)); for (let k = 0; k < 13; k++) c.ball(36 - k * 0.6 + Math.sin(k) * 1.4, 66 + k * 7, 9 - k * 0.2, G, k % 2 ? 0.8 : 1.8, { z: 6 });
  c.poly([[48, 46], [47, 72], [55, 92], [71, 104], [83, 104], [97, 91], [103, 70], [101, 44], [84, 32], [60, 32]], (x, y) => tone(G, 2.5 + (x - 76) / 30 - (y > 94 ? 0.6 : 0) - (y < 50 ? 0.6 : 0) + dither(x, y) * 0.4));
  c.poly([[40, 72], [38, 38], [54, 18], [84, 12], [106, 24], [110, 46], [98, 40], [74, 42], [54, 54], [48, 76]], (x, y) => tone(G, 1 + (Math.sin(x * 0.5 + y * 0.2) > 0.5 ? 0.9 : 0) + dither(x, y) * 0.3), { z: 6 });
  c.line(40, 40, 110, 28, G[0], 6, { z: 8 }); for (const [x, y] of [[66, 32], [94, 27]]) { c.disc(x, y, 14, 12, (i, j, d) => (d > 0.72 ? G[1] : tone(G, 3.6 + (i + j) / 14)), { z: 12, glow: 0.5 }); c.line(x - 5, y + 3, x + 2, y - 6, G[5], 3, { z: 14 }); }
  for (const x of [58, 84]) { c.poly([[x, 68], [x + 8, 64], [x + 16, 68], [x + 8, 73]], G[5]); c.disc(x + 9, 68, 3.4, 4, G[0]); c.line(x, 64, x + 16, 65, G[0], 3); c.line(x + 2, 77, x + 14, 78, G[1], 2); } c.line(56, 57, 74, 58, G[0], 3); c.line(84, 58, 100, 55, G[0], 3);
  c.line(79, 74, 82, 83, G[1], 2); c.line(70, 93, 87, 91, G[0], 2.4); c.rect(94, 78, 8, 3, G[1]);
  const out = new Canvas(S, S); for (let y = 0; y < S; y++) { const slip = [44, 45, 110, 111].includes(y) ? 6 : 0; for (let x = 0; x < S; x++) { const col = c.at(x - slip, y); if (col) out.dot(x, y, y % 3 ? col : mix(col, G[0], 0.45), 0, 0, y % 3 ? 1 : 0.8); } } return out;
}
