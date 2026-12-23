// Pictures for the interface: faces, frames, keys and the Journal's page.
import { Canvas, ramp, hex, tone, mix, clamp, noise, smooth, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
const SKIN = ramp("5c2f45", "8d5058", "c27e6e", "eda985", "ffcfa6", "ffe3c4");
const HAIR = ramp("353c6b", "5a659c", "8693ca", "b7c3ec", "dfe7ff", "ffffff");
const COAT = ramp("10142f", "1a2148", "273163", "384682", "5265ab", "7f95dc");
const SCARF = ramp("5c1c5e", "8f2f86", "c74bb0", "f07bcb", "ffb0e0");
const S = 148;

function lock(c, x0, y0, x1, y1, w, bend, t) {                       // one spike of hair, wide at the root
  const n = 110; for (let k = 0; k <= n; k++) {
    const u = k / n, x = x0 + (x1 - x0) * u + Math.sin(u * Math.PI) * bend * 0.4, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * bend, r = w * (1 - u) ** 0.75 + 0.4;
    for (let j = -r; j <= r; j += 0.5) { const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny), q = j / r; c.dot(x + nx / l * j, y + ny / l * j, tone(HAIR, t + (ny / l * q < 0 ? 1.3 : -0.9) * Math.abs(q) ** 0.6 + (Math.abs(q) > 0.85 ? (ny / l * q < 0 ? 0.6 : -1) : 0))); }
  }
}
export function you() {
  const c = new Canvas(S, S);
  for (const [a, b, d, e, w, t] of [[50, 58, 6, 78, 13, 1], [48, 48, 0, 56, 14, 1], [52, 38, 2, 30, 15, 2], [60, 30, 18, 8, 15, 2]]) lock(c, a, b, d, e, w, 6, t);
  c.poly([[4, 148], [16, 122], [46, 108], [102, 108], [132, 124], [144, 148]], (x, y, u) => tone(COAT, 1.6 + u * 2.6 + (Math.abs(x - 78) < 3 ? -1.5 : 0) + dither(x, y) * 0.5));
  c.poly([[24, 120], [46, 100], [58, 118], [44, 146]], (x, y) => tone(COAT, 3 + (x - y) * 0.03)); c.poly([[126, 124], [104, 102], [94, 120], [106, 146]], (x, y) => tone(COAT, 4.6 - (y - 104) * 0.04));
  c.line(80, 122, 78, 148, R.cyan[3], 3);
  c.rect(60, 84, 30, 26, (i, j) => tone(SKIN, 1.4 + i / 26));
  c.poly([[46, 42], [45, 64], [50, 80], [60, 92], [74, 100], [84, 97], [95, 84], [100, 66], [99, 42], [84, 30], [58, 30]], (x, y) => tone(SKIN, 3.5 + (x - 76) / 26 - (y > 88 ? 0.9 : 0) - (y < 52 ? 1.1 : 0) - (x < 54 ? 0.9 : 0) + dither(x, y) * 0.35));
  c.disc(47, 68, 6, 9, (x, y) => tone(SKIN, 2.6 - x / 7)); c.disc(47, 68, 2.5, 5, SKIN[1]);
  for (const [x, w] of [[64, 13], [88, 10]]) {                                // eyes
    c.rect(x - 1, 62, w + 1, 12, [246, 248, 255], { round: 3 }); c.rect(x + w - 9, 62, 8, 12, (i, j) => (j < 4 ? R.cyan[0] : j < 9 ? R.cyan[1] : R.cyan[2]), { round: 2 });
    c.rect(x + w - 7, 64, 4, 7, INK); c.rect(x + w - 5, 63, 3, 3, [255, 255, 255]); c.rect(x + w - 8, 71, 2, 2, R.cyan[4]);
    c.line(x - 3, 63, x + w - 1, 60, INK, 3); c.line(x - 3, 63, x - 4, 67, INK, 2); c.line(x + 1, 76, x + w - 3, 76, SKIN[2], 1.4);
    c.line(x - 3, 54, x + w - 1, 51 + (x > 80 ? 1 : 2), HAIR[1], 3.4);
  }
  c.line(86, 72, 89, 81, SKIN[2], 2); c.line(84, 83, 88, 83, SKIN[1], 1.6); c.line(76, 91, 88, 90, SKIN[1], 2); c.line(80, 94, 85, 94, SKIN[2], 1.4);
  c.line(56, 80, 62, 78, SKIN[2], 1.6);
  for (const [a, b, d, e, w, t] of [[56, 34, 34, 10, 14, 3], [66, 30, 58, 2, 13, 3], [78, 30, 84, 4, 12, 4], [50, 40, 44, 64, 9, 2], [60, 32, 56, 56, 10, 3], [74, 30, 72, 54, 10, 3], [86, 30, 92, 52, 10, 4], [94, 34, 106, 60, 8, 4], [72, 26, 88, 34, 12, 4]]) lock(c, a, b, d, e, w, 5, t);
  c.tube(42, 102, 74, 112, 11, 12, SCARF, 2); c.tube(74, 112, 106, 102, 12, 10, SCARF, 2.8); c.tube(46, 114, 60, 148, 10, 12, SCARF, 2.2, { fold: (t, x) => ((x | 0) % 9 < 2 ? -1 : 0) });
  for (const x of [54, 66, 84, 96]) c.line(x, 101, x + 5, 120, SCARF[1], 1.6);
  c.outline(INK); return c;
}
export function nova() {                                               // a machine's eye, calm and watching
  const c = new Canvas(S, S), m = S / 2 - 0.5;
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 + 0.26; c.tube(m + Math.cos(a) * 62, m + Math.sin(a) * 62, m + Math.cos(a) * 70, m + Math.sin(a) * 70, 5, 3, R.metal, 3); }
  c.disc(m, m, 65, 65, (i, j) => tone(R.metal, 3 - (j * 0.8 + i * 0.5) / 32)); c.disc(m, m, 57, 57, (i, j) => tone(R.dark, 1.6 + (j * 0.8 + i * 0.5) / 34)); c.disc(m, m, 50, 50, R.dark[0]);
  for (let k = 0; k < 900; k++) { const a = k / 900 * 6.283, s = Math.floor(k / 37.5) % 2; for (let r = 43; r < 47; r++) if (s || r < 44) c.dot(m + Math.cos(a) * r, m + Math.sin(a) * r, R.cyan[s ? 2 : 1]); }
  c.disc(m, m, 38, 38, (i, j) => { const d = Math.hypot(i, j) / 38, a = Math.atan2(j, i), ray = noise(Math.floor(a * 14), 3) * 0.35; return mix(R.cyan[3], R.cyan[0], clamp(Math.round((d * 1.1 - 0.12 + ray * d + dither(i, j) * 0.1) * 7) / 7)); });
  c.disc(m, m, 15, 15, R.dark[0]); c.disc(m, m, 9, 9, [235, 255, 255]); c.disc(m, m, 12, 12, R.cyan[3], { a: 0.4 });
  c.disc(m - 15, m - 17, 7, 5, [255, 255, 255], { a: 0.75 }); c.disc(m, m - 34, 26, 11, R.dark[1], { a: 0.5 });
  c.outline(INK); return c;
}
export function frame() {                                              // cut corners and a cyan accent
  const c = new Canvas(48, 48), cut = 8;
  for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) {
    const i = Math.min(x, 47 - x), j = Math.min(y, 47 - y), d = Math.min(i, j, (i + j - cut) * 0.72); if (d < 0) continue;
    const corner = i + j < 20 && ((x < 24) === (y < 24));
    c.dot(x, y, d < 2 ? (corner ? R.cyan[3] : hex("4a5296")) : d < 3 ? hex("05060f") : hex("0c0f2a"), 0, 0, d < 3 ? 1 : 0.93);
  }
  return c;
}
export function key() { const c = new Canvas(28, 30); c.rect(0, 0, 28, 30, hex("5c6696"), { round: 5 }); c.rect(1, 1, 26, 24, (i, j) => (j < 2 ? [255, 255, 255] : hex("dfe6ff")), { round: 4 }); return c; }
export function page() {                                               // an open notebook, used by candlelight
  const c = new Canvas(980, 620);
  c.rect(0, 0, 980, 620, (i, j) => tone(R.cloth, 1.4 + (j < 4 ? 1.5 : j > 612 ? -1 : 0) + (smooth(i, j, 30, 2) - 0.5)), { round: 12 });
  for (const [x, w] of [[18, 468], [494, 468]]) {
    for (let k = 3; k > 0; k--) c.rect(x + (x < 100 ? -k * 2 : k * 2), 16 + k * 2, w, 584, R.paper[k > 1 ? 1 : 2]);
    c.rect(x, 16, w, 584, (i, j) => { const fold = x < 100 ? w - i : i; return mix(hex("efe4c9"), hex("b99f86"), clamp(Math.round((clamp(1 - fold / 70) * 0.55 + (smooth(i, j, 90, 5) - 0.5) * 0.3 + (noise(i, j, 1) > 0.985 ? 0.3 : 0)) * 10) / 10)); });
    for (let j = 84; j < 580; j += 30) c.rect(x + 16, 16 + j, w - 32, 1, hex("c6b496"));
  }
  c.disc(870, 520, 44, 44, (i, j, d) => (Math.abs(Math.sqrt(d) - 0.9) < 0.07 && noise(Math.atan2(j, i) * 6 | 0, 2) > 0.2 ? hex("c39a74") : null));   // a mug stood here
  c.rect(700, -4, 26, 70, hex("c22d3f")); c.poly([[700, 66], [726, 66], [713, 56]], hex("efe4c9"));
  return c;
}
export function liftSketch() {                                         // drawn by hand, in the notebook
  const c = new Canvas(230, 250), pen = hex("4b3550"), wob = (x0, y0, x1, y1, col, w = 2) => { let p = [x0, y0]; for (let k = 1; k <= 10; k++) { const q = [x0 + (x1 - x0) * k / 10 + noise(k, x0) * 2 - 1, y0 + (y1 - y0) * k / 10 + noise(k, y1) * 2 - 1]; c.line(...p, ...q, col, w); p = q; } };
  wob(70, 84, 160, 84, pen, 3); wob(160, 84, 160, 166, pen, 3); wob(160, 166, 70, 166, pen, 3); wob(70, 166, 70, 84, pen, 3);
  c.disc(115, 112, 9, 9, (i, j, d) => (d > 0.6 ? pen : null)); wob(115, 121, 115, 146, pen); wob(115, 146, 106, 164, pen); wob(115, 146, 124, 164, pen); wob(115, 128, 102, 138, pen); wob(115, 128, 128, 138, pen);
  wob(115, 82, 115, 14, hex("0e7f9e"), 4); wob(115, 12, 104, 28, hex("0e7f9e"), 4); wob(115, 12, 126, 28, hex("0e7f9e"), 4);
  wob(115, 168, 115, 222, hex("8a3fb0"), 4); wob(115, 224, 104, 208, hex("8a3fb0"), 4); wob(115, 224, 126, 208, hex("8a3fb0"), 4);
  return c;
}
export function dropSketch() {                                         // two tubes, one picture every half second
  const c = new Canvas(260, 230), pen = hex("4b3550");
  for (const x of [40, 104]) { c.line(x - 20, 14, x - 20, 214, pen, 2); c.line(x + 20, 14, x + 20, 214, pen, 2); c.line(x - 24, 214, x + 24, 214, pen, 3); [0, 0.0625, 0.25, 0.5625, 1].forEach((d, k) => { const y = 26 + d * 174; if (x < 80) for (let a = 0; a < 6.2; a += 0.5) c.line(x + Math.cos(a) * (8 + noise(k, a) * 3), y + Math.sin(a) * 8, x + Math.cos(a + 0.7) * 9, y + Math.sin(a + 0.7) * (8 + noise(a, k) * 3), pen, 1.4); else { c.line(x - 9, y - 9, x + 9, y - 9, pen, 2.4); c.line(x + 9, y - 9, x + 9, y + 9, pen, 2.4); c.line(x + 9, y + 9, x - 9, y + 9, pen, 2.4); c.line(x - 9, y + 9, x - 9, y - 9, pen, 2.4); } }); }
  for (const d of [0, 0.0625, 0.25, 0.5625, 1]) for (let x = 134; x < 176; x += 8) c.line(x, 26 + d * 174, x + 3, 26 + d * 174, hex("0e7f9e"), 2);
  return c;
}
export function switchSketch() {                                       // the same push from two different crates
  const c = new Canvas(330, 190), pen = hex("4b3550"), cyan = hex("0e7f9e"), purple = hex("8a3fb0");
  const box = (x, y, s) => { for (const [a, b, d, e] of [[0, 0, s, 0], [s, 0, s, s], [s, s, 0, s], [0, s, 0, 0]]) c.line(x + a, y + b, x + d, y + e, pen, 2.4); };
  for (const [x, s, n] of [[70, 46, 10], [240, 66, 5]]) { box(x - s / 2, 104 - s, s); c.line(x - 48, 106, x + 48, 106, pen, 3); c.line(x - 40, 106, x - 40, 118, pen, 2.4); c.line(x + 40, 106, x + 40, 118, pen, 2.4); c.line(x, 114, x, 168, purple, 4); c.line(x - 9, 158, x, 170, purple, 4); c.line(x + 9, 158, x, 170, purple, 4); for (let k = 0; k < n; k++) { const i = x - 45 + k * 90 / (n - 1); c.line(i, 8, i, 24, cyan, 1.6); c.line(i - 3, 20, i, 25, cyan, 1.6); c.line(i + 3, 20, i, 25, cyan, 1.6); } }
  return c;
}
export function cartSketch() {                                         // speed against time: push, let go, push back
  const c = new Canvas(330, 190), pen = hex("4b3550"), cyan = hex("0e7f9e"), purple = hex("8a3fb0");
  c.line(30, 12, 30, 160, pen, 2.4); c.line(30, 160, 316, 160, pen, 2.4); c.line(24, 20, 30, 10, pen, 2); c.line(36, 20, 30, 10, pen, 2); c.line(306, 154, 317, 160, pen, 2); c.line(306, 166, 317, 160, pen, 2);
  c.line(32, 96, 60, 96, purple, 3.4); c.line(60, 96, 100, 36, cyan, 3.4); c.line(100, 36, 210, 36, purple, 3.4); c.line(210, 36, 290, 158, cyan, 3.4);
  for (const x of [60, 100, 210, 290]) for (let y = 40; y < 158; y += 9) c.line(x, y, x, y + 3, hex("b99f86"), 1.4); return c;
}
export function stopSketch() {                                         // speed against time: steady, slowing, still
  const c = new Canvas(320, 200), pen = hex("4b3550"), blue = hex("0e7f9e");
  const wob = (x0, y0, x1, y1, col = pen, w = 2) => { let p = [x0, y0]; for (let k = 1; k <= 10; k++) { const q = [x0 + (x1 - x0) * k / 10 + noise(k, x0) * 2 - 1, y0 + (y1 - y0) * k / 10 + noise(k, y1) * 2 - 1]; c.line(...p, ...q, col, w); p = q; } };
  wob(40, 20, 40, 160, pen, 3); wob(40, 160, 300, 160, pen, 3); wob(40, 18, 33, 32); wob(40, 18, 47, 32); wob(302, 160, 288, 153); wob(302, 160, 288, 167);
  wob(42, 60, 120, 60, blue, 4); wob(120, 60, 210, 158, blue, 4); wob(210, 158, 280, 158, blue, 4);
  for (const x of [120, 210]) for (let y = 66; y < 158; y += 12) c.line(x, y, x, y + 5, hex("b99f86"), 2);
  return c;
}
export function pushSketch() {                                         // me, the crate, and two equal arrows
  const c = new Canvas(320, 200), pen = hex("4b3550"), blue = hex("0e7f9e");
  const wob = (x0, y0, x1, y1, col = pen, w = 2) => { let p = [x0, y0]; for (let k = 1; k <= 10; k++) { const q = [x0 + (x1 - x0) * k / 10 + noise(k, x0) * 2 - 1, y0 + (y1 - y0) * k / 10 + noise(k, y1) * 2 - 1]; c.line(...p, ...q, col, w); p = q; } };
  for (const [a, b, d, e] of [[92, 72, 150, 72], [150, 72, 150, 130], [150, 130, 92, 130], [92, 130, 92, 72], [96, 126, 146, 76]]) wob(a, b, d, e, pen, 3);
  c.disc(204, 66, 11, 11, (i, j, d) => (d > 0.65 ? pen : null)); wob(204, 78, 208, 118); wob(208, 118, 226, 136); wob(226, 136, 220, 152); wob(208, 118, 214, 144); wob(214, 144, 204, 156);
  wob(204, 88, 180, 96); wob(180, 96, 154, 94); wob(204, 92, 180, 106); wob(180, 106, 154, 108);
  for (const [x, s] of [[84, -1], [232, 1]]) { wob(x, 100, x + s * 66, 100, blue, 4); wob(x + s * 68, 100, x + s * 52, 90, blue, 4); wob(x + s * 68, 100, x + s * 52, 110, blue, 4); }
  return c;
}
