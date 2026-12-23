// Portraits for Chapter 2: Wren on the ground, the Echo of Tomas, and a file.
import { Canvas, ramp, hex, tone, mix, clamp, noise, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
const S = 148;
const SKIN = ramp("4a2430", "78403c", "a8624a", "d08a60", "ecb282", "ffd6aa"), HAIR = ramp("2a1220", "4c1f28", "7c3428", "b0522e", "dc7c3e", "ffb064");
const WOOL = ramp("1c3038", "2a4c4e", "3f6f64", "5f9678", "8fbf90", "c6e4b0"), STRAP = ramp("2c1a2a", "4a2e34", "704a40", "9c6e50", "c89a6a");

export function wren() {                                                     // headphones, freckles, and wind in the hair
  const c = new Canvas(S, S), m = 76, q = (k, s) => noise(k, s, 21);
  for (let k = 0; k < 70; k++) { const a = 2.6 + q(k, 1) * 4.1, r = 38 + q(k, 2) * 12; c.tube(m - 4 + Math.cos(a) * 26, 60 + Math.sin(a) * 28, m - 10 + Math.cos(a) * r - q(k, 4) * 8, 62 + Math.sin(a) * r + 6, 6, 1.5, HAIR, 1 + q(k, 3) * 1.6); }
  c.poly([[2, 148], [14, 122], [48, 108], [104, 108], [134, 124], [146, 148]], (x, y, u) => tone(STRAP, 1.4 + u * 2 + ((x + y) % 22 < 2 ? -1 : 0) + dither(x, y) * 0.5));
  for (const s of [-1, 1]) c.line(m + s * 28, 110, m + s * 20, 148, R.brass[3], 5);
  c.rect(62, 88, 28, 28, (i) => tone(SKIN, 1.2 + i / 24));
  c.poly([[46, 46], [45, 66], [51, 84], [62, 96], [76, 102], [88, 97], [98, 84], [102, 66], [101, 46], [86, 34], [60, 34]], (x, y) => tone(SKIN, 3.3 + (x - 76) / 26 - (y > 90 ? 0.9 : 0) - (y < 54 ? 0.9 : 0) + dither(x, y) * 0.35));
  for (const [x, w] of [[58, 14], [84, 12]]) { c.rect(x, 62, w, 12, [250, 246, 240], { round: 3 }); c.rect(x + w - 9, 62, 8, 12, (i, j) => tone(WOOL, 1.4 + j / 4), { round: 2 }); c.rect(x + w - 7, 65, 4, 6, INK); c.rect(x + w - 5, 63, 3, 3, [255, 255, 255]); c.line(x - 2, 62, x + w, 60, INK, 3); c.line(x - 2, 54, x + w - 1, 50, HAIR[1], 4); }
  c.line(81, 72, 84, 82, SKIN[2], 2); c.line(68, 89, 88, 86, SKIN[0], 2.4); c.line(86, 86, 91, 82, SKIN[0], 2); c.line(72, 93, 84, 92, SKIN[2], 1.4);      // half a smile
  for (const [x, y] of [[56, 80], [61, 83], [66, 80], [88, 79], [93, 82], [97, 78]]) c.rect(x, y, 2, 2, SKIN[2]);
  for (let k = 0; k < 26; k++) { const x = 46 + k * 2.2; c.tube(x, 34 - Math.sin(k / 26 * 3.14) * 12, x + 6 - q(k, 7) * 16, 46 + q(k, 8) * 16, 7, 1.6, HAIR, 2 + q(k, 9) * 2.2); }
  for (let a = Math.PI; a < 6.283; a += 0.02) c.tube(m + Math.cos(a) * 42, 60 + Math.sin(a) * 46, m + Math.cos(a) * 42, 60.1 + Math.sin(a) * 46, 4, 4, R.metal, 3.4);
  for (const s of [-1, 1]) { c.block(m + s * 44 - 9, 54, 18, 32, R.rust, 3, { round: 6, edge: 3 }); c.rect(m + s * 44 - 3, 62, 6, 16, R.brass[4], { round: 2 }); } c.line(m - 42, 84, 66, 102, R.metal[4], 3); c.ball(68, 102, 5, R.metal, 1.6);
  c.tube(38, 108, 76, 118, 12, 13, WOOL, 2.4, { fold: (t, x) => ((x | 0) % 8 < 2 ? -1 : 0) }); c.tube(76, 118, 114, 107, 13, 11, WOOL, 3, { fold: (t, x) => ((x | 0) % 8 < 2 ? -1 : 0) });
  c.outline(INK); return c;
}
export function tomas(G) {                                                   // an Echo, so he is drawn in light: hard hat, moustache, laughing
  const c = new Canvas(S, S), m = 76;
  c.poly([[2, 148], [16, 120], [50, 106], [102, 106], [134, 120], [146, 148]], (x, y) => tone(G, 2.7 - Math.abs(x - 76) / 60 + dither(x, y) * 0.5)); for (const s of [-1, 1]) { c.line(m + s * 26, 108, m + s * 30, 148, G[4], 8); c.block(m + s * 27 - 6, 122, 12, 9, G, 4.6, { edge: 2 }); }
  c.ball(m, 134, 9, G, 4, { glow: 0.6 }); c.ball(m, 134, 5, G, 5, { glow: 1 });                    // the light where his heart is
  c.rect(58, 90, 36, 24, (i) => tone(G, 1.2 + i / 34));
  c.poly([[42, 50], [42, 78], [52, 96], [68, 105], [86, 105], [101, 95], [109, 76], [108, 50]], (x, y) => tone(G, 2.5 + (x - 76) / 32 - (y > 94 ? 0.8 : 0) + dither(x, y) * 0.4)); c.disc(41, 68, 6, 9, G[2]); 
  for (const x of [60, 88]) { c.line(x - 7, 68, x, 63, G[0], 3); c.line(x, 63, x + 7, 68, G[0], 3); c.line(x - 8, 56, x + 8, 53, G[1], 4); c.line(x + 8, 72, x + 12, 76, G[1], 1.4); }      // eyes creased up
  c.ball(78, 76, 6.5, G, 3.2); c.poly([[58, 91], [98, 90], [90, 100], [68, 101]], G[0]); c.rect(66, 91, 26, 4, G[5]);
  for (let k = 0; k < 30; k++) { const u = k / 29, x = 54 + u * 48; c.tube(x, 84 + Math.abs(u - 0.5) * 9, x + (u - 0.5) * 9, 91 + Math.abs(u - 0.5) * 11, 5, 2.4, G, 0.9 + noise(k, 3) * 1.2); }
  c.poly([[34, 48], [38, 30], [54, 15], [78, 10], [100, 16], [114, 32], [118, 48]], (x, y) => tone(G, 4.2 - (x - 60) / 50 - (y - 10) / 40)); c.block(28, 46, 100, 9, G, 4, { edge: 3, round: 4 }); c.rect(70, 9, 13, 38, G[4]); c.disc(94, 34, 8, 8, G[5], { glow: 1 });
  const out = new Canvas(S, S); for (let y = 0; y < S; y++) { const slip = [40, 41, 88, 89, 121].includes(y) ? -6 : 0; for (let x = 0; x < S; x++) { const col = c.at(x - slip, y); if (col) out.dot(x, y, y % 3 ? col : mix(col, G[0], 0.45), 0, 0, y % 3 ? 1 : 0.8); } } return out;
}
export function file() {
  const c = new Canvas(S, S), P = ramp("6a3c3c", "95604a", "c08c5c", "e2b878", "f8dca0");
  c.poly([[22, 24], [66, 20], [74, 34], [126, 30], [130, 126], [26, 132]], (x, y) => tone(P, 1.6 + dither(x, y) * 0.4)); c.poly([[34, 34], [120, 26], [124, 118], [38, 124]], R.paper[4]); for (let k = 0; k < 9; k++) c.line(46, 48 + k * 8, 92 + noise(k, 2) * 22, 44 + k * 8, k === 3 ? INK : R.paper[0], k === 3 ? 6 : 2);
  c.poly([[16, 56], [122, 48], [132, 132], [22, 138]], (x, y) => tone(P, 3 - (y - 48) / 60 + dither(x, y) * 0.4)); c.rect(40, 74, 66, 26, R.paper[4]); c.line(46, 83, 98, 82, INK, 2); c.line(46, 92, 84, 91, R.paper[0], 2); c.rect(46, 112, 58, 12, R.red[2]); write(c, 75, 115, "SECRET", R.paper[4], 1, { centre: true });
  c.outline(INK); return c;
}
