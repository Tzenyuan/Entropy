// What every room of Chapter 3 is built from: walls like circuit boards, steel,
// pylons with glass insulators, cables, and screens. Scenery is electric blue
// and purple. Cyan with a white core is kept for things the player can use.
import { Canvas, ramp, hex, mix, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { ROOM_H, F, make } from "./aether.mjs";

export const STEEL = ramp("0c0e2a", "161a44", "242b66", "38438c", "5664b4", "8593da", "c6d0ff");
export const VIOLET = ramp("160c32", "26154e", "3c2372", "5a3898", "8258c0", "b48ae6", "e6d6ff");
export const TRACE = ramp("1b2570", "2c45c0", "4a76ff", "9dbbff", "eef3ff");           // electric blue, where current runs
export const GLASS = ramp("2a1a5c", "4a34a0", "7a5ee0", "b09cff", "efe8ff");           // insulators and dark lamps
export const BLACK = ramp("05060f", "0b0d1e", "14172f", "20253f", "343a58");            // chips

// Copper lines printed on a wall. They run in groups, turn at 45 degrees like
// real ones, and end in a round pad. "live" is how many still carry a charge.
export function traces(c, x, y, w, h, n, seed, live = 0.25) {
  const q = random(seed), inside = (i, j) => i > x + 3 && j > y + 3 && i < x + w - 4 && j < y + h - 4;
  for (let g = 0; g < n; g++) {
    const lines = 2 + Math.floor(q(4)), on = q() < live, right = q() < 0.5 ? 1 : -1; let px = x + 14 + Math.floor(q(w - 28) / 12) * 12, py = y + 14 + Math.floor(q(h - 28) / 12) * 12, way = q() < 0.6 ? [right, 0] : [0, 1];
    const path = [[px, py]]; for (let k = 0; k < 4; k++) { const len = 30 + q(110); px += way[0] * len; py += way[1] * len; path.push([px, py]); const cut = 16 + q(26), turn = q() < 0.5 ? 1 : -1; if (way[1] === 0) { px += way[0] * cut; py += turn * cut; path.push([px, py]); if (q() < 0.4) way = [0, turn]; } else { px += turn * cut; py += way[1] * cut; path.push([px, py]); if (q() < 0.7) way = [turn, 0]; } }
    for (let l = 0; l < lines; l++) {
      const o = l * 7, col = on && l % 2 === 0 ? TRACE[3] : TRACE[on ? 1 : 0], pts = path.map(([a, b]) => [a + (way[0] ? 0 : o), b + (way[0] ? o : 0)]); let end = null;
      for (let k = 0; k + 1 < pts.length; k++) { const [a, b] = pts[k], [d, e] = pts[k + 1], m = Math.ceil(Math.hypot(d - a, e - b)); for (let t = 0; t <= m; t++) { const i = a + (d - a) * t / m, j = b + (e - b) * t / m; if (!inside(i, j)) { k = 99; break; } c.rect(i, j, 2, 2, col, { z: 6, glow: on && l % 2 === 0 ? 0.5 : 0 }); end = [i, j]; } }
      for (const p of [pts[0], end]) if (p && inside(p[0], p[1])) { c.disc(p[0] + 1, p[1] + 1, 4, 4, (i, j, d) => (d > 0.3 ? STEEL[5] : BLACK[0]), { z: 8 }); }
    }
  }
}
export function chip(c, x, y, w, h, words) {                                   // a black chip, with silver legs
  for (let i = 8; i < w - 6; i += 10) for (const s of [0, 1]) c.block(x + i, s ? y + h - 1 : y - 6, 5, 7, STEEL, 5, { z: 8, edge: 1 });
  c.block(x, y, w, h, BLACK, 2, { z: 12, edge: 2 }); c.disc(x + 8, y + 8, 2, 2, BLACK[4], { z: 11 }); if (words) write(c, x + w / 2, y + h / 2 - 3, words, STEEL[4], 1, { centre: true, z: 14 });
}
// A wall made of printed panels, bolted together.
export function board(c, x, y, w, h, o = {}) {
  const r = o.ramp || STEEL, base = o.base ?? 1.7, seed = o.seed || 1, pw = o.pw || 170, ph = o.ph || 150;
  c.rect(x, y, w, h, (i, j) => { const u = i % pw, v = j % ph, col = Math.floor(i / pw), row = Math.floor(j / ph); if (u < 2 || v < 2) return tone(r, base - 1.6); return tone(r, base + (noise(col, row, seed) - 0.5) * 0.9 + (smooth(x + i, y + j, 80, seed) - 0.5) * 1.5 + (u < 5 || v < 5 ? 0.9 : u > pw - 4 || v > ph - 4 ? -0.6 : 0) + dither(i, j) * 0.5); }, { z: 4 });
  traces(c, x, y, w, h, Math.round(w * h / (o.sparse || 9000)), seed + 7, o.live ?? 0.22);
  for (let i = x; i < x + w - 10; i += pw) for (let j = y; j < y + h - 10; j += ph) for (const [a, b] of [[9, 9], [pw - 9, 9]]) if (i + a < x + w - 4) c.ball(i + a, j + b, 3, r, 4, { z: 8 });
}
export function lip(c, x, y, w, h, r = STEEL, base = 4) {                       // a steel ledge, and the shadow under it
  c.block(x, y, w, h, r, base, { z: 14, edge: 3 }); c.shade(Math.round(x), Math.round(y + h), Math.round(w), 16, (i, j) => 0.5 + 0.5 * (j - y - h) / 16);
}
export function post(c, x, y, w, h) { c.block(x, y, w, h, STEEL, 2.6, { z: 16, edge: 4 }); c.rect(x + w * 0.32, y, w * 0.36, h, (i) => tone(STEEL, i < 2 ? 0.4 : 1.8), { z: 12 }); for (let j = y + 16; j < y + h - 6; j += 46) { c.ball(x + 6, j, 2.4, STEEL, 5, { z: 20 }); c.ball(x + w - 6, j, 2.4, STEEL, 5, { z: 20 }); } }

// The walkway: steel plates with a printed edge, and a trench of cables below.
export function deck(c, x0, x1, seed = 3) {
  const w = x1 - x0;
  c.rect(x0, F - 10, w, 34, (i, j) => { const gx = x0 + i, u = ((gx - (j - 10) * 0.8) % 120 + 120) % 120, stud = (gx + (Math.floor(j / 8) % 2) * 8) % 16 < 5 && j % 8 > 2 && j % 8 < 5; if (u < 2) return STEEL[1]; return tone(STEEL, 2.5 + j * 0.03 + (smooth(gx * 0.3, j * 3, 26, seed) - 0.5) * 2 + (stud ? 0.9 : 0) - (j < 3 ? 1.2 : 0) + dither(gx, j) * 0.5); }, { z: 5 });
  for (let i = x0; i < x1; i += 80) c.block(i, F + 24, 79, 12, STEEL, 4 + (noise(i, 2, seed) - 0.5), { z: 14, edge: 2 });
  c.rect(x0, F + 36, w, ROOM_H - F - 36, (i, j) => tone(STEEL, 0.5 + (j < 8 ? -0.4 : 0) + (smooth(x0 + i, j, 26, seed) - 0.5) * 1.2 + dither(i, j) * 0.4), { z: 2 });
  for (const [y, n, r] of [[F + 58, 5, VIOLET], [F + 96, 4, STEEL]]) {          // flat bundles of cable, tied together
    for (let k = 0; k < n; k++) c.tube(x0, y + k * 6, x1, y + k * 6, 3, 3, r, 2.4 + (k % 2) * 0.8, { z: 6 + (k % 2), lx: 0 });
    for (let i = x0 + 60 + (y % 40); i < x1; i += 140) c.block(i, y - 5, 9, n * 6 + 5, BLACK, 3, { z: 14, edge: 2 });
  }
  for (let i = x0 + 10; i < x1; i += 240) { c.block(i, F + 36, 20, ROOM_H - F - 36, STEEL, 2, { z: 18, edge: 3 }); c.block(i - 5, F + 36, 30, 9, STEEL, 3.4, { z: 21, edge: 2 }); }
}
export function rail(c, x0, x1, top = 56) {                                    // steel posts and three wires, over nothing at all
  for (const k of [0.36, 0.66]) c.line(x0, F - top * k, x1, F - top * k, STEEL[4], 2, { z: 9 });
  for (let x = x0; x <= x1; x += 74) { c.block(x, F - top - 4, 8, top + 2, STEEL, 3, { z: 14, edge: 2 }); c.ball(x + 4, F - top - 6, 5, GLASS, 3, { z: 18, glow: 0.25 }); }
  c.block(x0, F - top, x1 - x0, 7, STEEL, 4.4, { z: 15, edge: 2 });
}
export function insulator(c, x, y, n = 5, k = 1) {                             // a stack of glass plates: current can't cross it
  for (let i = 0; i < n; i++) { c.disc(x, y + i * 9 * k, 11 * k, 5 * k, (a, b) => tone(GLASS, 2.4 - (a * 0.6 + b * 2) / (8 * k)), { z: 14 + i, glow: 0.12 }); c.rect(x - 4 * k, y + i * 9 * k + 2, 8 * k, 6 * k, (a) => tone(STEEL, 4 - a / 3), { z: 12 }); }
}
export function pylon(c, x, top, arms = [0]) {
  const foot = 46, neck = 13, h = F - top, wide = (y) => neck + (foot - neck) * Math.max(0, (y - top - 60) / (h - 60));
  for (let y = top + 30; y < F - 8; ) { const step = 26 + wide(y) * 0.9, z = Math.min(F - 4, y + step), a = wide(y), b = wide(z); c.line(x - a, y, x + b, z, STEEL[3], 3, { z: 8 }); c.line(x + a, y, x - b, z, STEEL[2], 3, { z: 7 }); c.line(x - b, z, x + b, z, STEEL[4], 3, { z: 9 }); y = z; }
  for (const s of [-1, 1]) { c.line(x + s * neck, top, x + s * neck, top + 60, STEEL[s < 0 ? 5 : 3], 6, { z: 13 }); c.line(x + s * neck, top + 60, x + s * foot, F - 4, STEEL[s < 0 ? 5 : 3], 6, { z: 13 }); c.block(x + s * foot - 14, F - 14, 28, 14, STEEL, 3.4, { z: 18, edge: 3 }); }
  for (const d of arms) { const y = top + 34 + d; c.poly([[x - 74, y + 4], [x, y - 14], [x + 74, y + 4], [x + 74, y + 9], [x - 74, y + 9]], (i, j) => tone(STEEL, 4.4 - (j - y + 14) / 8), { z: 15 }); for (const s of [-1, 1]) insulator(c, x + s * 66, y + 14, 4); }
  c.poly([[x - neck - 3, top + 2], [x, top - 26], [x + neck + 3, top + 2]], STEEL[4], { z: 14 }); c.ball(x, top - 28, 5, R.red, 3, { z: 18, glow: 0.7 });
}
export function wire(c, x0, y0, x1, y1, sag, r = BLACK, size = 5, base = 3) { c.cable(x0, y0, x1, y1, sag, r, size, { base }); }
export function plate(c, x, y, words, o = {}) {                                // an enamel sign
  const k = o.k || 2, w = o.w || words.length * 6 * k + 26, h = 14 + 8 * k;
  c.block(x - w / 2, y, w, h, o.ramp || VIOLET, 2.2, { z: 18, edge: 3, round: 3 }); write(c, x, y + 8, words, o.ink || VIOLET[6], k, { centre: true, z: 20, glow: 0.4 });
}
export function gate(c, x, words) {                                            // a thick eight-sided door. x is its middle
  const w = 84, h = 176, eight = (g) => [[x - w / 2 - g, F], [x - w / 2 - g, F - h + 26 - g * 0.4], [x - w / 2 + 24 - g * 0.4, F - h - g], [x + w / 2 - 24 + g * 0.4, F - h - g], [x + w / 2 + g, F - h + 26 - g * 0.4], [x + w / 2 + g, F]];
  c.poly(eight(20), (i, j) => tone(STEEL, 3.4 + (i < x - w / 2 - 14 ? 1.2 : i > x + w / 2 + 14 ? -1 : 0) + (j < F - h - 14 ? 1 : 0) + dither(i, j) * 0.4), { z: 16 }); c.poly(eight(5), STEEL[0], { z: 8 });
  c.poly(eight(0), (i, j) => { const m = Math.abs(i - x); if (m < 1.6) return INK; const v = (j - F + 400) % 50; return tone(VIOLET, 2.4 + (v < 3 ? 1.6 : v > 46 ? -1.4 : 0) + (Math.abs(m - 24) < 2 ? 1.2 : 0) + dither(i, j) * 0.4); }, { z: 9 });
  for (const s of [-1, 1]) { c.block(x + s * 12 - 4, F - 96, 8, 34, STEEL, 5, { z: 16, edge: 2 }); for (let j = 24; j < h - 20; j += 34) c.ball(x + s * 52, F - j, 3, STEEL, 5, { z: 22 }); }
  c.block(x - 16, F - h - 34, 32, 26, STEEL, 3.6, { z: 22, edge: 3 }); c.rect(x - 9, F - h - 28, 18, 14, R.cyan[3], { z: 22, glow: 1 }); c.rect(x - 4, F - h - 24, 8, 6, R.cyan[4], { z: 22, glow: 1 });
  if (words) plate(c, x, F - h - 74, words);
}
// A screen in a deep steel frame. The picture on it is dark until the game
// draws the player there, half a second late.
export function monitor(c, x, y, w, h) {
  c.block(x - 12, y - 12, w + 24, h + 24, STEEL, 2.4, { z: 16, edge: 4 }); for (const [i, j] of [[-6, -6], [w + 5, -6], [-6, h + 5], [w + 5, h + 5]]) c.ball(x + i, y + j, 2.4, STEEL, 5, { z: 22 });
  const line = h * 0.8;
  c.rect(x, y, w, h, (i, j) => { const far = Math.hypot((i - w / 2) / w, (j - h / 2) / h), g = j > line ? mix(hex("2a3fae"), hex("121c5c"), (j - line) / (h - line)) : mix(hex("0c1244"), hex("1c2c84"), j / line); return mix(g, hex("060820"), clamp(far * 1.1 - 0.1)); }, { z: 4, glow: 0.4 });
  for (let k = 1; k < 5; k++) c.rect(x + w * k / 5, y + 2, 1, line, hex("263a9c"), { z: 4, glow: 0.4 }); c.rect(x, y + line, w, 2, hex("5a7cf0"), { z: 4, glow: 0.6 });
}
// The glass and the inner frame, drawn in front of the player's picture so
// that nothing pokes out of the screen.
export const glass = (w, h) => make(w + 24, h + 24, (c) => {
  c.rect(12, 12, w, h, (i, j) => (j % 4 === 0 ? hex("060a2c") : (i + j * 0.8) % (w * 1.4) < w * 0.16 ? hex("8fa6ff") : null), { a: 0.3, z: 4 });
  const e = 16; for (const [x, y, a, b] of [[0, 0, w + 24, e], [0, h + 24 - e, w + 24, e], [0, 0, e, h + 24], [w + 24 - e, 0, e, h + 24]]) c.rect(x, y, a, b, (i, j) => tone(STEEL, 2.4 + (y === 0 && j < 3 ? 1.8 : 0) + (x === 0 && i < 3 ? 1 : 0) + dither(i, j) * 0.3), { z: 18 });
  for (const [x, y, a, b] of [[e - 3, e - 3, w + 30 - e * 2, 3], [e - 3, h + 24 - e, w + 30 - e * 2, 3], [e - 3, e - 3, 3, h + 30 - e * 2], [w + 24 - e, e - 3, 3, h + 30 - e * 2]]) c.rect(x, y, a, b, STEEL[0], { z: 10 });
  for (const [i, j] of [[7, 7], [w + 17, 7], [7, h + 17], [w + 17, h + 17]]) c.ball(i, j, 2.4, STEEL, 5, { z: 22 });
});
// One slow branch of lightning, drawn as light only.
export const bolt = (w, h, seed) => make(w, h, (c) => {
  const q = random(seed), line = (x, y, a, len, size) => { for (let s = 0; s < len && y < h - 4; s += 12) { const nx = x + Math.sin(a) * 12 + q(-7, 7), ny = y + Math.cos(a) * 12 + q(-3, 3); stroke(x, y, nx, ny, size * (1 - s / len * 0.6)); if (size > 1.2 && q() < 0.16) line(nx, ny, a + (q() < 0.5 ? -1 : 1) * q(0.4, 0.9), len * 0.4, size * 0.5); x = nx; y = ny; } };
  const stroke = (x0, y0, x1, y1, size) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n, wide = size * 4; for (let j = -wide; j <= wide; j++) for (let i = -wide; i <= wide; i++) { const d = Math.hypot(i, j) / wide; if (d > 1) continue; const g = (1 - d) ** 2.4, X = Math.round(x + i), Y = Math.round(y + j); if (X < 0 || Y < 0 || X >= c.w || Y >= c.h) continue; const old = c.at(X, Y) || [0, 0, 0], now = d < 0.26 ? [236, 232, 255] : [110 * g, 96 * g, 255 * g]; c.dot(X, Y, old.map((v, m) => Math.max(v, now[m]))); } } };
  line(w / 2, 4, q(-0.15, 0.15), h, 2);
});
export const charge = () => make(72, 20, (c) => { c.disc(36, 9.5, 36, 10, (i, j, d) => { const k = (1 - d) ** 1.6; return k > 0.05 ? mix([38, 30, 150], [214, 220, 255], k).map((v) => v * Math.min(1, k * 2.2)) : null; }); });
// Cables that pass close in front of the camera, out of the light.
export const nearCables = () => make(1500, 200, (c) => { for (const [y, y2, sag, s] of [[-10, 20, 90, 15], [30, -20, 70, 9], [-30, 60, 60, 6]]) c.cable(-40, y, 1540, y2, sag, BLACK, s, { base: 0.8 }); c.block(700, 60, 40, 26, BLACK, 1.4, { z: 20, edge: 3 }); });
