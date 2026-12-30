// The people of Aether, awake and in colour, and Wren from the ground. They are
// all one puppet with different clothes, so the code for a body is written once.
import { Canvas, ramp, hex, tone, mix, noise, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
const S = 148, W = 150, H = 170, FOOT = 160, X = 66;
const TAN = ramp("3e2028", "6e3c38", "9c5e46", "c8855c", "eab082", "ffd4a8"), PALE = ramp("4a2430", "78403c", "a8624a", "d08a60", "ecb282", "ffd6aa"), DEEP = ramp("24121c", "43222a", "683a34", "8f5642", "b87a58", "dca07a");
const HAT = ramp("6e3a1c", "a8621e", "dc9226", "ffc342", "ffe488", "fff6cc"), VEST = ramp("4a2018", "8a3a1c", "c85e24", "f08a34", "ffb964", "ffe0a4"), DENIM = ramp("141a38", "202c58", "30447e", "4a66a4", "7490c8", "a8c0ea");
const ROSE = ramp("4a1c38", "7e2f50", "b84c68", "e67c88", "ffaeac", "ffdcd0"), BROWN = ramp("1c1018", "38201f", "583428", "7e4e34", "a87048", "d09a68"), RUST = ramp("2a1220", "4c1f28", "7c3428", "b0522e", "dc7c3e", "ffb064");
const WOOL = ramp("1c3038", "2a4c4e", "3f6f64", "5f9678", "8fbf90", "c6e4b0"), LEATHER = ramp("20141e", "3c2628", "5e3e34", "866048", "b08a64", "d8b88c"), CREAM = ramp("4c4258", "786a78", "a89a98", "d4c6b4", "f2e8d0", "fffaf0"), SLATE = ramp("12142a", "1f2444", "323a62", "4c5784", "7682ac", "a8b4d4");

const WHO = {
  tomas: { k: 1, wide: 1.45, skin: TAN, hair: BROWN, coat: CREAM, vest: VEST, legs: DENIM, hat: HAT, beard: true, heart: true },
  lucia: { k: 0.56, wide: 1.1, head: 1.5, skin: TAN, hair: BROWN, coat: ROSE, skirt: true, legs: TAN, plaits: true },
  wren: { k: 0.9, wide: 1, skin: PALE, hair: RUST, coat: LEATHER, legs: SLATE, scarf: WOOL, phones: true, radio: true, long: true },
  baker: { k: 0.93, wide: 1.3, skin: DEEP, hair: BROWN, coat: CREAM, legs: SLATE, cap: CREAM },
  clerk: { k: 0.96, wide: 0.95, skin: PALE, hair: CREAM, coat: SLATE, legs: BROWN, long: true },
  kid1: { k: 0.55, wide: 1.1, head: 1.5, skin: DEEP, hair: BROWN, coat: WOOL, legs: DENIM },
  kid2: { k: 0.6, wide: 1.1, head: 1.42, skin: PALE, hair: RUST, coat: VEST, legs: BROWN, plaits: true },
  kid3: { k: 0.5, wide: 1.15, head: 1.55, skin: TAN, hair: SLATE, coat: DENIM, legs: LEATHER, scarf: ROSE },
};
const POSE = {
  stand: () => ({ legs: [[0.06, 0.02], [-0.1, 0]], arms: [[0.08, 0.16], [-0.12, 0.2]] }),
  carry: () => ({ legs: [[0.06, 0.02], [-0.1, 0]], arms: [[0.35, 1.25], [0.45, 1.1]] }),
  walk: (p) => ({ legs: [[Math.sin(p) * 0.52, -Math.max(0, Math.sin(p + 1.9)) * 0.75], [-Math.sin(p) * 0.52, -Math.max(0, Math.sin(p + 5.04)) * 0.75]], arms: [[-Math.sin(p) * 0.5, 0.35], [Math.sin(p) * 0.5, 0.35]], bob: Math.abs(Math.cos(p)) * 2 }),
  haul: (p) => ({ ...POSE.walk(p), arms: [[0.35, 1.25], [0.45, 1.1]] }),
  chair: () => ({ sit: 22, legs: [[1.1, -1.08], [0.98, -1]], arms: [[0.5, 0.75], [0.35, 0.9]] }),
  floor: () => ({ sit: 66, legs: [[1.75, -2.2], [1.5, -2.05]], arms: [[0.55, 0.8], [0.4, 0.95]] }),
};
export function folk(name, pose, i, count) {
  const o = WHO[name], k = o.k, p = i / count * 6.2832, q = POSE[pose](p), c = new Canvas(W, H), still = pose !== "walk" && pose !== "haul";
  const breathe = still ? Math.sin(p) * 0.9 : 0, hip = FOOT - 70 * k + (q.sit ?? 0) * k - (q.bob ?? 0), chest = hip - 40 * k + breathe, hs = k * (o.head ?? 1), hx = X + 3 * k, hy = chest - 7 * k - 10 * hs + (still ? Math.sin(p - 0.6) * 0.7 : 0);
  const limb = (x, y, a, b, l1, l2, r1, r2, rmp, base, z, end = rmp) => { const mx = x + Math.sin(a) * l1 * k, my = y + Math.cos(a) * l1 * k, ex = mx + Math.sin(a + b) * l2 * k, ey = my + Math.cos(a + b) * l2 * k; c.tube(x, y, mx, my, r1 * k, (r2 + 0.6) * k, rmp, base, { z }); c.tube(mx, my, ex, ey, (r2 + 0.4) * k, r2 * k, end, base, { z }); return [ex, ey]; };
  const sleeve = o.vest ?? o.coat, w = 11 * k * o.wide;
  const far = limb(X + 6 * k, chest + 5 * k, ...q.arms[1], 19, 16, 6.4, 5, o.coat, 1.6, 0); c.ball(far[0], far[1] + k, 4.4 * k, o.skin, 2.4, { z: 1 });
  for (const [n, base] of [[1, 1.4], [0, 2.4]]) { const [fx, fy] = limb(X + (n ? 5 : -4) * k, hip, ...q.legs[n], 35, 31, 7.8 * (o.vest ? 1.1 : 1), 5.6, o.legs, base, n ? 0 : 3); c.tube(fx - k, fy + 2 * k, fx + 10 * k, fy + 4 * k, 5 * k, 3.6 * k, BROWN, n ? 1 : 2, { z: 4 }); }
  // the body: a coat to the hip, a long one, or a dress
  const down = o.skirt ? 22 : o.long && !q.sit ? 30 : 4, hem = o.skirt ? 1.75 : o.long ? 1.35 : 1.05;
  c.poly([[X - w * 0.8, chest - 3 * k], [X + w * 0.8, chest - 3 * k], [X + w * 1.1, chest + 8 * k], [X + w, hip - 8 * k], [X + w * hem, hip + down * k], [X - w * hem, hip + down * k], [X - w, hip - 8 * k], [X - w * 1.1, chest + 8 * k]], (x, y, u) => tone(o.coat, 3 - (x - X) / w * -0.7 - u * 1.3 + (y > hip - 8 * k && Math.sin(x * 0.9 / k) > 0.6 ? -0.7 : 0) + dither(x | 0, y | 0) * 0.4), { z: 8 });
  if (o.vest) { for (const s of [-1, 1]) c.poly([[X + s * w * 0.3, chest - 3 * k], [X + s * w * 0.95, chest - 2 * k], [X + s * w * 1.15, chest + 10 * k], [X + s * w * 1.05, hip], [X + s * w * 0.45, hip]], (x, y, u) => tone(VEST, 3.4 - u * 1.5 + s * 0.4), { z: 12 }); c.rect(X - w * 1.05, chest + 18 * k, w * 2.1, 4 * k, CREAM[5], { z: 13 }); c.rect(X - w * 1.1, hip - 3 * k, w * 2.2, 6 * k, BROWN[1], { z: 14 }); for (const q2 of [-0.9, -0.2, 0.6]) c.rect(X + q2 * w, hip, 6 * k, 11 * k, LEATHER[3], { z: 15 }); }
  else if (!o.skirt) { c.line(X + w * 0.35, chest, X + w * 0.3, hip + down * k, o.coat[1], 1.6, { z: 9 }); c.rect(X - w, hip - 9 * k, w * 2, 3.4 * k, o.coat[1], { z: 10 }); }
  if (o.heart) { c.disc(X + 4 * k, chest + 11 * k, 4.4 * k, 4.4 * k, R.cyan[4], { z: 16, glow: 0.8 }); }
  // the head
  c.tube(hx - 2 * k, hy + 8 * hs, X, chest, 4.6 * k, 5.4 * k, o.skin, 1.8, { z: 7 });
  if (o.hair && !o.hat) for (let n = 0; n < 60; n++) { const a = 1.9 + noise(n, 4) * 3.2, r = (3 + noise(n, 5) * 9) * hs; c.ball(hx - 3 * hs + Math.cos(a) * r, hy - 3 * hs + Math.sin(a) * r, 4 * hs, o.hair, 1 + noise(n, 6) * 1.8, { z: 9 }); }
  if (o.long && !o.phones || o.phones) c.poly([[hx - 5 * hs, hy - 6 * hs], [hx - 13 * hs, hy + 2 * hs], [hx - (15 + Math.sin(p) * 1.4) * hs, hy + 17 * hs], [hx - 4 * hs, hy + 12 * hs]], (x, y, u) => tone(o.hair, 2.8 - u * 1.8 + (Math.sin(x * 1.3) > 0.5 ? 0.6 : 0)), { z: 8 });
  if (o.plaits) for (const s of [0, 1]) for (let n = 0; n < 6; n++) c.ball(hx - (9 - s * 7) * hs - n * (0.9 - s * 0.6) * hs + Math.sin(p + n * 0.6) * n * 0.22, hy + 4 * hs + n * 3.6 * hs, (3.2 - n * 0.22) * hs, n === 5 ? R.red : o.hair, n % 2 ? 1.6 : 2.6, { z: s ? 17 : 6 });
  c.tube(hx, hy - 2 * hs, hx + 2 * hs, hy + 4 * hs, 9.6 * hs, 8.4 * hs, o.skin, 3.2, { z: 12 }); c.ball(hx + 11 * hs, hy + 2 * hs, 2.3 * hs, o.skin, 3.8, { z: 20 });
  if (!o.hat) c.disc(hx - hs, hy - 5 * hs, 11.4 * hs, 9.4 * hs, (x, y) => (y > x * 0.42 - 0.5 * hs ? null : tone(o.hair, 2.4 - x / (9 * hs) * -0.6 - y / (9 * hs) * 1.2 + (Math.sin(x * 1.1) > 0.6 ? -0.8 : 0))), { z: 18 });
  const blink = still && i === count - 1; c.rect(hx + 6 * hs, hy - (blink ? 0 : 1.5) * hs, Math.max(2, 1.8 * hs), blink ? 1 : Math.max(3, 3.6 * hs), INK, { z: 22 }); c.line(hx + 6 * hs, hy + 6.4 * hs, hx + 9.6 * hs, hy + 5.6 * hs, o.skin[0], 1.4, { z: 22 });
  if (o.beard) for (let n = 0; n < 9; n++) c.ball(hx + (2 + n * 1.3) * hs, hy + (5 + Math.abs(n - 5) * 0.4) * hs, 2.6 * hs, BROWN, 1.4 + noise(n, 2) * 1.4, { z: 21 });
  if (o.hat) { c.disc(hx, hy - 6 * hs, 13 * hs, 11.4 * hs, (x, y) => (y > hs ? null : tone(HAT, 3.6 + x / (12 * hs) - y / (12 * hs))), { z: 24 }); c.rect(hx - 14 * hs, hy - 7 * hs, 31 * hs, 3.6 * hs, HAT[4], { z: 26 }); c.rect(hx + 7 * hs, hy - 13 * hs, 5 * hs, 5 * hs, CREAM[5], { z: 28 }); }
  if (o.cap) { c.disc(hx - hs, hy - 11 * hs, 13 * hs, 9 * hs, (x, y) => tone(CREAM, 4 + x / 20 - y / 12), { z: 24 }); c.rect(hx - 10 * hs, hy - 8 * hs, 21 * hs, 5 * hs, CREAM[3], { z: 25 }); }
  if (o.phones) { for (let a = 3.3; a < 5.6; a += 0.05) c.dot(hx - hs + Math.cos(a) * 13 * hs, hy - 2 * hs + Math.sin(a) * 13 * hs, R.metal[4], 24), c.dot(hx - hs + Math.cos(a) * 12 * hs, hy - 2 * hs + Math.sin(a) * 12 * hs, R.metal[2], 24); c.ball(hx - 3 * hs, hy + hs, 5 * hs, R.rust, 3, { z: 26 }); }
  if (o.scarf) { c.tube(X - 9 * k, chest - k, X + 9 * k, chest + k, 6 * k, 6 * k, o.scarf, 3, { z: 19 }); c.tube(X - 8 * k, chest, X - (18 + Math.sin(p) * 2) * k, chest + 20 * k, 4.4 * k, 3 * k, o.scarf, 2.2, { z: 6 }); }
  const near = limb(X - 5 * k, chest + 6 * k, ...q.arms[0], 19, 16, 6.8, 5.2, o.coat, 3, 25); c.ball(near[0], near[1] + k, 4.8 * k, o.skin, 3.4, { z: 28 });
  if (o.radio && (pose === "carry" || pose === "haul")) { const x = near[0] + 2, y = near[1] - 22; c.block(x - 6, y, 32, 26, R.wood, 3.4, { z: 32, edge: 3 }); c.disc(x + 5, y + 13, 7, 7, (a, b, d) => ((a + b) & 2 ? R.brass[1] : R.brass[3]), { z: 34 }); c.rect(x + 14, y + 6, 8, 5, HAT[5], { z: 34, glow: 0.8 }); c.ball(x + 18, y + 18, 2.4, R.brass, 4, { z: 36 }); c.line(x + 20, y, x + 32, y - 26, R.metal[4], 1.6, { z: 30 }); }
  c.outline(INK); return c;
}

// Portraits: the real Tomas, and Lucia.
export function tomasFace() {
  const c = new Canvas(S, S), m = 76;
  c.poly([[2, 148], [16, 120], [50, 106], [102, 106], [134, 120], [146, 148]], (x, y) => tone(CREAM, 3 - Math.abs(x - 76) / 60 + dither(x, y) * 0.5)); for (const s of [-1, 1]) c.poly([[m + s * 22, 107], [m + s * 44, 112], [m + s * 58, 122], [m + s * 66, 148], [m + s * 26, 148]], (x, y, u) => tone(VEST, 3.4 - u * 1.4 + dither(x, y) * 0.4));
  c.ball(m, 136, 8, R.cyan, 3.6, { glow: 0.7 }); c.rect(58, 90, 36, 24, (i) => tone(TAN, 1.2 + i / 34));
  c.poly([[42, 50], [42, 78], [52, 96], [68, 105], [86, 105], [101, 95], [109, 76], [108, 50]], (x, y) => tone(TAN, 3 + (x - 76) / 32 - (y > 94 ? 0.8 : 0) - (y < 58 ? 0.8 : 0) + dither(x, y) * 0.4)); c.disc(41, 68, 6, 9, TAN[2]);
  for (const x of [60, 88]) { c.line(x - 7, 68, x, 63, INK, 3); c.line(x, 63, x + 7, 68, INK, 3); c.line(x - 8, 56, x + 8, 53, BROWN[1], 4); c.line(x + 8, 72, x + 12, 76, TAN[1], 1.4); }
  c.ball(78, 76, 6.5, TAN, 3.8); c.poly([[58, 91], [98, 90], [90, 100], [68, 101]], TAN[0]); c.rect(66, 91, 26, 4, CREAM[5]);
  for (let k = 0; k < 30; k++) { const u = k / 29, x = 54 + u * 48; c.tube(x, 84 + Math.abs(u - 0.5) * 9, x + (u - 0.5) * 9, 91 + Math.abs(u - 0.5) * 11, 5, 2.4, BROWN, 1 + noise(k, 3) * 1.8); }
  c.poly([[34, 48], [38, 30], [54, 15], [78, 10], [100, 16], [114, 32], [118, 48]], (x, y) => tone(HAT, 4 - (x - 60) / 50 - (y - 10) / 40)); c.block(28, 46, 100, 9, HAT, 4, { edge: 3, round: 4 }); c.rect(70, 9, 13, 38, HAT[4]); c.disc(94, 34, 8, 8, CREAM[5], { glow: 0.4 });
  c.outline(INK); return c;
}
export function luciaFace() {
  const c = new Canvas(S, S), m = 74;
  for (const s of [-1, 1]) for (let n = 0; n < 7; n++) c.ball(m + s * (46 + n * 1.6), 70 + n * 11, 10 - n * 0.7, n === 5 ? R.red : BROWN, n % 2 ? 1.8 : 2.8);
  c.poly([[14, 148], [28, 126], [54, 114], [94, 114], [120, 126], [134, 148]], (x, y, u) => tone(ROSE, 3.6 - u + dither(x, y) * 0.5)); c.poly([[54, 114], [74, 130], [94, 114]], CREAM[4]); c.rect(62, 98, 24, 20, (i) => tone(TAN, 1.4 + i / 24));
  c.disc(m, 68, 42, 42, (i, j) => tone(TAN, 3.2 + i / 40 - (j > 28 ? 0.8 : 0) - (j < -18 ? 0.8 : 0) + dither(i & 3, j & 3) * 0.4));
  for (const x of [54, 86]) { c.rect(x, 62, 15, 18, [250, 246, 240], { round: 5 }); c.rect(x + 5, 63, 9, 16, BROWN[2], { round: 4 }); c.rect(x + 8, 66, 5, 8, INK); c.rect(x + 9, 65, 3, 4, [255, 255, 255]); c.line(x - 1, 62, x + 14, 60, INK, 3); c.line(x - 1, 51, x + 13, 48, BROWN[1], 3); }
  c.ball(80, 84, 4, TAN, 4); c.poly([[64, 92], [92, 91], [84, 102], [70, 102]], TAN[0]); c.rect(68, 92, 18, 3, CREAM[5]); for (const x of [46, 100]) c.disc(x, 88, 7, 5, ROSE[3]);
  c.disc(m, 52, 46, 34, (x, y) => (y > -8 + Math.abs(x) * 0.42 - (Math.abs(x) < 4 ? 6 : 0) ? null : tone(BROWN, 2.6 - y / 30 + (Math.sin(x * 0.5) > 0.6 ? -0.8 : 0)))); c.line(m, 19, m, 38, BROWN[1], 2);
  c.outline(INK); return c;
}
