// The world outside: sky, the broken Genesis Engine, and the falling city.
import { Canvas, hex, mix, noise, smooth, dither, clamp, tone, ramp, random } from "./canvas.mjs";
const SKY = ["07081f", "0d0e33", "1a1450", "33206e", "5a2f8a", "8f4497", "c9648f", "f0957f"].map(hex);
const FAR = ramp("241a55", "31246b", "432f82", "5b3f98", "7a55ab", "a677bd");
const NEAR = ramp("14133a", "1d1c4e", "2a2964", "3a3a7d", "5254a0", "7b80c8", "b2b8ee");

export function sky(ex = 1010, ey = 330, size = 236) {                       // where the Engine is, and how big
  const c = new Canvas(1500, 860);
  c.rect(0, 0, c.w, c.h, (x, y) => {
    const v = (y / c.h) ** 1.1 * 7.2 + (smooth(x * 0.5, y * 2.2, 90, 5) - 0.5) * 1.3 + dither(x, y) * 0.55;
    const k = clamp(Math.floor(v), 0, 6); return mix(SKY[k], SKY[k + 1], Math.round(clamp(v - k) * 2) / 2);
  });
  for (let i = 0; i < 420; i++) { const x = noise(i, 1) * c.w, y = noise(i, 2) ** 1.6 * 520, b = noise(i, 3); c.rect(x, y, b > 0.94 ? 2 : 1, b > 0.94 ? 2 : 1, mix(SKY[3], [255, 245, 255], b)); }
  for (let k = 0; k < 7; k++) {                                            // long banks of cloud
    const cy = 430 + k * 58, col = SKY[Math.min(7, 4 + (k >> 1))];
    for (let x = 0; x < c.w; x++) { const h = (smooth(x + k * 333, k * 9, 130, 8) * 0.7 + smooth(x, k, 34, 9) * 0.3 - 0.42) * 74; for (let y = 0; y < h; y++) if (dither(x, cy - y) * 0.7 + y / h < 0.95) c.dot(x, cy - y, mix(col, SKY[7], y > h - 4 ? 0.55 : 0.12)); }
  }
  engine(c, ex, ey, size);
  return c;
}
function engine(c, cx, cy, r) {                                             // a ring as big as the city, snapped apart
  for (let k = 0; k < 2600; k++) {
    const a = k / 2600 * Math.PI * 2, gap = (a > 0.35 && a < 0.62) || (a > 2.5 && a < 2.66) || (a > 4.0 && a < 4.13);
    if (gap) continue;
    const slip = a > 0.62 && a < 2.5 ? 13 : a > 4.13 ? -7 : 0, seg = k % 100, ox = slip, oy = slip * 0.8;
    for (let w = -17; w <= 17; w++) {
      const x = cx + ox + Math.cos(a) * (r + w), y = cy + oy + Math.sin(a) * (r + w), e = Math.abs(w);
      const t = seg < 3 ? 0 : e > 14 ? 4 : e > 12 ? 1 : 2 + (w / 17) * -1.2 * Math.sin(a) + (noise(k >> 3, w >> 2) > 0.8 ? -1 : 0);
      c.dot(x, y, tone(FAR, t)); c.dot(x + 1, y, tone(FAR, t));
      if (e < 2 && seg > 20 && seg < 70 && noise(Math.floor(k / 100), 4) > 0.35) c.dot(x, y, hex("7df3ff"), undefined, 0.9);
    }
  }
  for (let k = 0; k < 900; k++) { const a = k / 900 * Math.PI * 2; if (noise(Math.floor(a * 9), 7) > 0.35) for (let w = 0; w < 5; w++) c.dot(cx + Math.cos(a) * (r * 0.68 + w), cy + Math.sin(a) * (r * 0.68 + w), FAR[w < 2 ? 4 : 2]); }
  for (let y = -330; y <= 480; y++) { const w = 3 + Math.max(0, 1 - Math.abs(y) / 200) * 13 + noise(y >> 3, 3) * 2; for (let x = -w * 3; x <= w * 3; x++) { const d = Math.abs(x) / w; if (d < 1) c.dot(cx + x, cy + y, d < 0.5 ? [240, 255, 255] : hex("7df3ff"), undefined, 1); else if (dither(x, y) + 0.5 > d / 3) c.dot(cx + x, cy + y, hex("4aa6d8"), undefined, 0.4, 0.35); } }
  const q = random(5); for (let k = 0; k < 40; k++) { const a = q(6.28), d = r + 24 + q(90), s = 2 + q(9); c.poly([[cx + Math.cos(a) * d, cy + Math.sin(a) * d - s], [cx + Math.cos(a) * d + s, cy + Math.sin(a) * d], [cx + Math.cos(a) * d - s * 0.5, cy + Math.sin(a) * d + s]], FAR[2 + k % 3]); }
}
export function skyline() {
  const c = new Canvas(2200, 420), q = random(12);
  for (let layer = 0; layer < 2; layer++) for (let x = -20; x < c.w;) {
    const w = 34 + q(70), h = (layer ? 60 : 130) + q(layer ? 150 : 230), base = layer ? 1 : 2, top = c.h - h, s = Math.round(x);
    c.rect(s, top, w, h, (i, j) => tone(FAR, base + (i < 3 ? 1.6 : 0) + (i > w - 9 ? -1 : 0) + j / 330));
    if (q() > 0.55) { c.rect(s + w * 0.4, top - 30, 3, 30, FAR[base]); c.rect(s + w * 0.4, top - 31, 3, 3, hex("ff7a6b"), { glow: 1 }); }
    if (q() > 0.5) c.rect(s + 5, top - 9, w - 14, 9, FAR[base]);
    for (let j = 12; j < h - 8; j += 11) for (let i = 8; i < w - 12; i += 9) if (noise(s + i, j, layer) > 0.78) c.rect(s + i, top + j, 4, 5, noise(i, j + s) > 0.5 ? hex("ffcf8a") : hex("7fdcf2"), { glow: 0.8 });
    x += w * (layer ? 0.9 : 0.72);
  }
  for (let k = 0; k < c.w; k++) { const h = 24 + smooth(k, 1, 60, 6) * 60; for (let j = 0; j < h; j++) if (dither(k, j) + 0.5 < j / h) c.dot(k, c.h - h + j, mix(FAR[2], SKY[5], 0.45)); }
  return c;
}
export function building(w, h, seed) {                                      // torn from the ground, still lit
  const root = 90, c = new Canvas(w + 24, h + root + 60), q = random(seed), X = 12, Y = 50;
  c.rect(X, Y, w, h, (i, j) => { const side = i > w * 0.76; return tone(NEAR, (side ? 1.4 : 3) + (i < 3 ? 2 : 0) + (j % 34 < 3 ? (j % 34 ? 1 : -1) : 0) - (smooth(i, j, 40, seed) > 0.68 ? 1 : 0) + dither(i, j) * 0.4); }, { z: 4 });
  c.block(X - 6, Y - 6, w + 12, 10, NEAR, 4, { z: 8 });
  for (let j = 14; j < h - 16; j += 34) for (let i = 10; i < w - 14; i += 19) {
    const side = i > w * 0.74, lit = noise(i, j, seed); if (side) { c.rect(X + i, Y + j, 9, 16, NEAR[0], { z: 2 }); continue; }
    c.rect(X + i - 1, Y + j - 1, 13, 19, NEAR[1], { z: 5 });
    const col = lit > 0.8 ? hex("ffcf8a") : lit > 0.7 ? hex("8fe9ff") : null;
    c.rect(X + i, Y + j, 11, 17, col ? (a, b) => (a === 5 || b === 8 ? NEAR[2] : mix(col, [255, 250, 230], b < 6 ? 0.35 : 0)) : (a, b) => (a === 5 || b === 8 ? NEAR[2] : NEAR[a + b < 9 ? 1 : 0]), { z: 2, glow: col ? 0.9 : 0 });
    c.rect(X + i - 2, Y + j + 18, 15, 2, NEAR[5], { z: 7 });
  }
  if (w > 90) { c.block(X + 18, Y - 34, 26, 30, NEAR, 3, { z: 6 }); for (let k = 0; k < 3; k++) c.rect(X + 21 + k * 7, Y - 28, 3, 20, NEAR[1]); }
  c.line(X + w * 0.6, Y - 4, X + w * 0.6, Y - 46, NEAR[4], 2); c.line(X + w * 0.6 - 9, Y - 34, X + w * 0.6 + 9, Y - 34, NEAR[4], 1.6);
  for (let i = -6; i < w + 6; i++) {                                         // earth and broken pipes beneath
    const u = i / w, d = root * (0.35 + 0.65 * Math.sin(clamp(u) * Math.PI)) * (0.55 + smooth(i, seed, 13, seed) * 0.6);
    for (let j = 0; j < d; j++) c.dot(X + i, Y + h + j, tone(NEAR, 2.6 - j / d * 2 + (smooth(i, j, 8, seed) - 0.5) * 2.4 + (j < 3 ? 2 : 0)), 4);
  }
  for (let k = 0; k < 4; k++) { const x = X + 14 + q(w - 28); c.tube(x, Y + h + 6, x + q(-6, 6), Y + h + 50 + q(34), 3, 2.4, NEAR, 4, { z: 7 }); }
  return c;
}
export function rock(s, seed) {
  const c = new Canvas(s * 2 + 6, s * 2 + 6), m = s + 3;
  c.disc(m, m, s, s, (x, y, d) => { const a = Math.atan2(y, x), edge = 0.62 + smooth(a * 9 + 40, seed, 3, seed) * 0.42; return Math.sqrt(d) > edge ? null : tone(NEAR, 3 + (-y * 0.8 + x * 0.3) / s * 2 + (smooth(x + 50, y + 50, 7, seed) - 0.5) * 3); }, { z: 5 });
  c.outline(NEAR[0]); return c;
}
