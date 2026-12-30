// The damaged video at the end of Chapter 1: someone in front of the Engine,
// with the light behind them, so their face can't be seen.
import { sky, skyline, building, SUNSET } from "./city.mjs";
import { STONE, IRON, GOLD } from "./aether.mjs";
import { lamp } from "./street.mjs";
import { draw as hero, HERO_H } from "./hero.mjs";
import { R, INK, floor } from "./parts.mjs";
import { you } from "./screens.mjs";
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither, random } from "./canvas.mjs";
const N = ["03060d", "07111c", "0c2030", "143650", "1f5a78", "3a8fae", "79cfe4", "d8fbff"].map(hex);
const at = (v) => { const k = clamp(v, 0, 6.999), i = Math.floor(k); return mix(N[i], N[i + 1], Math.round((k - i) * 3) / 3); };

export function figure(lit = false) {
  const c = new Canvas(1280, 720), cx = 640, cy = 250, q = random(9);
  c.rect(0, 0, 1280, 720, (x, y) => { const d = Math.hypot(x - cx, (y - cy) * 1.1); return at(3.1 - d / 210 + (smooth(x, y, 90, 3) - 0.5) * 0.7 + dither(x, y) * 0.6); });
  for (const [r, w, k] of [[330, 26, 2.6], [250, 9, 3.6], [420, 12, 1.5]]) for (let i = 0; i < 5200; i++) { const a = i / 5200 * 6.283; if (noise(Math.floor(a * 13), r) < 0.13) continue; for (let j = -w; j <= w; j++) c.dot(cx + Math.cos(a) * (r + j), cy + Math.sin(a) * (r + j), at(k + (j < -w + 4 ? 1.8 : 0) - Math.abs(j) / w * 0.8 - (i % 200 < 6 ? 1.5 : 0))); }
  for (let y = 0; y < 720; y++) { const w = 15 + noise(y >> 2, 1) * 4; for (let x = -130; x <= 130; x++) { const d = Math.abs(x) / w; if (d < 1) c.dot(cx + x, y, N[d < 0.6 ? 7 : 6]); else if (dither(x, y) + 0.5 > (d - 1) / 7) c.dot(cx + x, y, N[5], undefined, 0, 0.4); } }
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) {                      // machines on both sides
    const w = 80 + q(50), h = 190 + q(260) - k * 14, x = cx + s * (300 + k * 74) - w / 2; c.rect(x, 720 - h, w, h, (i, j) => at(0.75 - k * 0.1 + ((s > 0 ? i < 4 : i > w - 5) ? 2.6 - j / h * 2 : 0) + (j < 3 ? 1.2 : 0)));
    for (let j = 24; j < h - 60; j += 26) if (q() > 0.5) c.rect(x + 14, 720 - h + j, 10 + q(w - 40), 5, at(q() > 0.7 ? 5 : 2.6));
  }
  // --- the figure, nearly black, with light along its edges
  const body = [[388, 720], [404, 602], [452, 534], [548, 494], [586, 470], [694, 470], [732, 494], [828, 534], [876, 602], [892, 720]];
  c.poly(body, (x, y) => at(0.55 + (Math.abs(x - 640) > 150 ? (Math.abs(x - 640) - 150) / 210 : 0) + dither(x, y) * 0.5));
  for (const s of [-1, 1]) {
    c.line(640 + s * 54, 474, 640 + s * 94, 492, N[5], 3); c.line(640 + s * 94, 492, 640 + s * 188, 534, N[6], 4); c.line(640 + s * 188, 534, 640 + s * 236, 602, N[5], 4); c.line(640 + s * 236, 602, 640 + s * 252, 720, N[4], 3);
    c.poly([[640 + s * 40, 528], [640 + s * 100, 494], [640 + s * 80, 424], [640 + s * 58, 440]], (x, y) => at(0.9 + dither(x, y) * 0.5)); c.line(640 + s * 100, 494, 640 + s * 80, 424, N[6], 3); c.line(640 + s * 80, 424, 640 + s * 58, 440, N[5], 2);  // raised collar
    c.line(640 + s * 40, 528, 640 + s * 18, 720, N[2], 3); c.line(640 + s * 150, 560, 640 + s * 164, 720, N[1], 3);
  }
  c.line(662, 540, 658, 720, N[4], 2);                                        // the suit's thin light, the same as the hero's
  c.rect(700, 590, 54, 5, N[3]); c.rect(700, 600, 38, 5, N[2]);
  c.poly([[606, 420], [674, 420], [686, 500], [640, 530], [594, 500]], N[0]);
  c.disc(640, 372, 62, 78, (i, j, d) => at(0.25 + (d > 0.82 ? (d - 0.82) * 9 : 0) + dither(i, j) * 0.4));
  c.poly([[578, 380], [570, 330], [590, 292], [628, 270], [668, 272], [700, 298], [710, 340], [702, 384], [690, 344], [668, 322], [640, 330], [608, 320], [590, 344]], N[0]);
  for (const [x0, y0, x1, y1, w] of [[590, 316, 548, 296, 15], [600, 296, 566, 254, 16], [626, 282, 606, 236, 15], [652, 280, 650, 230, 14], [680, 290, 700, 244, 14], [700, 310, 732, 280, 13], [582, 344, 546, 344, 12], [706, 338, 734, 330, 11]]) { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w; c.poly([[x0 + nx, y0 + ny], [x0 - nx, y0 - ny], [x1, y1]], N[0]); c.line(x0 + (y1 < y0 ? nx : -nx) * 0.9, y0 + (y1 < y0 ? ny : -ny) * 0.9, x1, y1, N[5], 2); }
  c.rect(612, 372, 15, 3, N[3]); c.rect(655, 372, 15, 3, N[3]); c.rect(621, 372, 4, 3, N[6]); c.rect(657, 372, 4, 3, N[6]);
  if (lit) {                                                                   // the same person, once the light reaches them
    const p = you(), k = 4; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const v = p.at(x, y); if (v) c.rect(640 - 76 * k + x * k, 720 - p.h * k + y * k, k, k, mix(v, [40, 120, 160], 0.3).map((n) => n * 0.8)); }
  }
  for (let y = 0; y < 720; y += 4) c.shade(0, y, 1280, 1, () => 0.55);           // an old screen's lines
  c.shade(0, 0, 1280, 720, (x, y) => 1.08 - Math.hypot((x - 640) / 900, (y - 360) / 560) ** 2 * 0.9);
  return c;
}
export function snow() { const c = new Canvas(320, 180); c.rect(0, 0, 320, 180, (x, y) => { const v = noise(x, y, 6) * (0.4 + 0.6 * noise(y >> 2, 1, 4)); return mix(N[0], [235, 250, 255], v); }); return c; }

// The closing picture of a chapter: the city, holding still, and the one who held it.
export function cardFar() {
  const c = new Canvas(1400, 788); c.paste(sky(900, 300, 236), -40, -30); c.paste(skyline(), -300, 400);
  c.shade(0, 0, 700, 788, (x) => 0.42 + 0.58 * clamp(x / 700) ** 1.5);         // darker on the left, where the words go
  for (const [w, h, s, x, y] of [[104, 190, 3, 1180, 250], [84, 130, 8, 640, 420]]) c.paste(building(w, h, s), x, y);
  c.shade(0, 560, 1400, 228, (x, y) => 1 - (y - 560) / 228 * 0.55); return c;
}
// Chapter 2 closes on the same city from a rooftop at sunset, with its lights back.
export function cityFar() {
  const c = new Canvas(1400, 788); c.paste(sky(900, 300, 236, SUNSET), -40, -30); c.paste(skyline(SUNSET), -300, 400);
  for (const [w, h, s, x, y] of [[104, 190, 3, 1180, 250], [84, 130, 8, 640, 420]]) c.paste(building(w, h, s, SUNSET), x, y);
  for (let row = 0; row < 3; row++) {                                          // the streets below, with somebody home behind every window
    const base = 560 + row * 74, body = [hex("6a3064"), hex("4c2458"), hex("321a48")][row]; let x = -20 - row * 21, n = 0;
    while (x < 1400) {
      const w = 62 + noise(n, row, 1) * 60 + row * 10, h = 60 + noise(n, row, 2) * 90 + row * 12, top = base + 60 - h;
      c.rect(x, top, w - 4, 788 - top, (i, j) => mix(body, hex("ff9c60"), i < 3 ? 0.4 : j < 3 ? 0.35 : 0.02)); if (noise(n, row, 3) > 0.5) c.poly([[x, top], [x + w - 4, top], [x + w / 2, top - 22]], body); else c.rect(x + w * 0.3, top - 14, 10, 14, body);
      for (let wy = top + 12; wy < 780; wy += 20) for (let wx = x + 9; wx < x + w - 16; wx += 17) { const q = noise(Math.round(wx), Math.round(wy), row + 9); c.rect(wx, wy, 7, 9, q > 0.42 ? (q > 0.93 ? hex("8ff0ff") : q > 0.7 ? hex("ffe9a8") : hex("ffbe58")) : mix(body, hex("140a28"), 0.5), { glow: q > 0.42 ? 0.8 : 0 }); }
      x += w; n++;
    }
  }
  c.shade(0, 0, 760, 788, (x) => 0.36 + 0.64 * clamp(x / 760) ** 1.5); return c;   // darker on the left, where the words go
}
export function cityNear() {
  const c = new Canvas(1280, 720), top = 560, x0 = 760;
  c.block(x0, top, 520, 24, STONE, 4, { z: 20, edge: 4 }); c.rect(x0 + 14, top + 24, 506, 136, (i, j) => tone(STONE, 2 - j / 90 + (Math.floor(j / 24) % 2 === 0 ? 0.3 : 0) + (j % 24 < 2 || (i + (Math.floor(j / 24) % 2) * 30) % 60 < 2 ? -0.9 : 0)), { z: 6 });
  c.tube(x0, top + 66, 1280, top + 66, 9, 9, GOLD, 2.6, { z: 16 }); for (let k = 0; k < 5; k++) c.rect(x0 + 60 + k * 104, top + 61, 44, 10, hex("fff0b8"), { z: 24, glow: 1 });
  for (const x of [1010, 1100, 1190, 1276]) c.tube(x, top - 74, x, top - 2, 3.2, 3.8, IRON, 3, { z: 9 }); c.tube(1004, top - 74, 1290, top - 74, 4.4, 4.4, GOLD, 3.4, { z: 14 }); c.tube(1010, top - 40, 1290, top - 40, 2.6, 2.6, IRON, 3, { z: 9 });
  c.paste(lamp(true), 1120, top - 372);
  c.paste(hero({ legs: [[0.12, 0.05], [-0.14, 0.04]], arms: [[0.05, 0.12], [-0.1, 0.1]], lean: 0, breathe: 0.4, flow: 0.4, rise: 0.4, sway: 1.2, nod: -2 }), 850, top - HERO_H + 6, { flip: true });
  c.shade(0, 0, 1280, 720, () => 0.8); return c;
}
export function cardNear() {
  const c = new Canvas(1280, 720), top = 560, x0 = 760;
  floor(c, x0, top, 520, 92, 5); c.rect(x0 + 26, top + 88, 494, 72, (i, j) => (smooth(i, j, 30, 3) * 60 + 14 > j ? R.dark[1] : null), { z: 3 });
  for (let k = 0; k < 7; k++) c.line(x0 + 4, top + 20 + k * 10, x0 - 26 - noise(k, 3) * 40, top + 26 + k * 13, R.rust[2 + (k % 3)], 3, { z: 6 });
  for (const x of [1010, 1100, 1190, 1276]) c.tube(x, top - 74, x, top - 2, 3.2, 3.8, R.metal, 3, { z: 9 }); c.tube(1004, top - 74, 1290, top - 74, 4.4, 4.4, R.brass, 3.4, { z: 14 }); c.tube(1010, top - 40, 1290, top - 40, 2.6, 2.6, R.metal, 3, { z: 9 });
  c.paste(hero({ legs: [[0.12, 0.05], [-0.14, 0.04]], arms: [[0.05, 0.12], [-0.1, 0.1]], lean: 0, breathe: 0.4, flow: 0.4, rise: 0.4, sway: 1.2, nod: -2 }), 850, top - HERO_H + 6, { flip: true });
  c.shade(0, 0, 1280, 720, (x, y) => 0.72); return c;
}
