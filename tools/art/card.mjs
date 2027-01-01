// A kit for making pictures about the game: it reads saved PNGs and lays them
// out with the game's own lettering. banner.mjs and gallery.mjs use it.
import { inflateSync } from "node:zlib";
import { readFileSync, writeFileSync } from "node:fs";
import { Canvas, clamp, dither, hex, mix, noise } from "./canvas.mjs";
import { LETTERS } from "./letters.mjs";

// Reads any ordinary 8-bit PNG, with or without see-through pixels.
export function read(path) {
  const b = readFileSync(path), w = b.readUInt32BE(16), h = b.readUInt32BE(20), n = { 2: 3, 6: 4 }[b[25]], parts = [];
  if (b[24] !== 8 || !n || b[28]) throw new Error(path + ": unsupported kind of PNG");
  for (let at = 8; at < b.length;) { const size = b.readUInt32BE(at); if (b.toString("latin1", at + 4, at + 8) === "IDAT") parts.push(b.subarray(at + 8, at + 8 + size)); at += size + 12; }
  const raw = inflateSync(Buffer.concat(parts)), row = w * n, flat = new Uint8Array(row * h), px = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {                            // undo the filter PNG puts on each row
    const kind = raw[y * (row + 1)];
    for (let i = 0; i < row; i++) {
      const at = y * row + i, a = i >= n ? flat[at - n] : 0, up = y ? flat[at - row] : 0, c = i >= n && y ? flat[at - row - n] : 0;
      const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c);
      flat[at] = raw[y * (row + 1) + 1 + i] + [0, a, up, (a + up) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? up : c][kind];
    }
  }
  for (let i = 0; i < w * h; i++) { for (let k = 0; k < 3; k++) px[i * 4 + k] = flat[i * n + k]; px[i * 4 + 3] = n === 4 ? flat[i * n + 3] : 255; }
  return { w, h, px };
}

// Scale2x: doubles a shape and rounds its corners, as the title and fonts do.
function grow(g) {
  const at = (x, y) => (g[y] && g[y][x]) || 0, out = Array.from({ length: g.length * 2 }, () => []);
  g.forEach((line, y) => line.forEach((e, x) => {
    const b = at(x, y - 1), d = at(x - 1, y), f = at(x + 1, y), k = at(x, y + 1), go = b !== k && d !== f;
    out[y * 2].push(go && d === b ? d : e, go && b === f ? f : e); out[y * 2 + 1].push(go && d === k ? d : e, go && k === f ? f : e);
  }));
  return out;
}
// Doubling leaves pinholes where strokes cross. Fill any gap with letter on three sides.
function mend(g) { const on = (x, y) => (g[y] && g[y][x]) || 0; return g.map((line, y) => line.map((v, x) => (v || on(x - 1, y) + on(x + 1, y) + on(x, y - 1) + on(x, y + 1) > 2 ? 1 : 0))); }
const shapes = {};
function shape(ch, size) {                                 // size: how many pixels make one dot. 1, 2, 4, 8 and 16 are exact
  if (size % 3 === 0) {                                    // 3 and 6 are traced from the largest letters
    const big = shape(ch, 16), k = 16 / size, n = big[0].length / k;
    return shapes[ch + size] ??= Array.from({ length: 8 * size }, (_, j) => Array.from({ length: Math.round(n) }, (_, i) => big[Math.floor((j + 0.5) * k)][Math.floor((i + 0.5) * k)]));
  }
  return shapes[ch + size] ??= (() => { let g = Array.from({ length: 8 }, (_, j) => LETTERS[ch].map((b) => b >> j & 1)); for (let k = size; k > 1; k /= 2) g = grow(g); return size > 4 ? mend(mend(mend(g))) : g; })();
}
export const wide = (words, size) => [...words].reduce((n, ch) => n + (LETTERS[ch].length + 1) * size, -size);

export class Card {
  constructor(w, h) { this.w = w; this.h = h; this.px = new Float32Array(w * h * 3); }
  dot(x, y, c, a = 1) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || a <= 0) return;
    const i = (y * this.w + x) * 3; for (let k = 0; k < 3; k++) this.px[i + k] += (c[k] - this.px[i + k]) * a;
  }
  // Night sky: dark navy into the chapter's colour, with a few stars.
  sky(top, low, seed = 1) {
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const t = clamp(Math.round((y / this.h + dither(x >> 1, y >> 1) / 14) * 14) / 14);
      this.dot(x, y, mix(top, low, t));
    }
    for (let k = 0; k < 90; k++) { const x = Math.floor(noise(k, 1, seed) * this.w), y = Math.floor(noise(k, 2, seed) * this.h), a = 0.25 + noise(k, 3, seed) * 0.5; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) this.dot(x + i, y + j, [200, 214, 255], a); }
  }
  // Part of a picture, x0 y0 w h, drawn at X, Y and "scale" times its size. Sizes below 1 are averaged, so they stay smooth.
  image(s, X, Y, o = {}) {
    const { x0 = 0, y0 = 0, w = s.w - (o.x0 || 0), h = s.h - (o.y0 || 0), scale = 1, round = 0, a = 1 } = o, W = Math.round(w * scale), H = Math.round(h * scale);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (round && !inside(x, y, W, H, round)) continue;
      const u0 = Math.floor(x0 + x / scale), v0 = Math.floor(y0 + y / scale), u1 = Math.max(u0 + 1, Math.ceil(x0 + (x + 1) / scale)), v1 = Math.max(v0 + 1, Math.ceil(y0 + (y + 1) / scale));
      const sum = [0, 0, 0]; let solid = 0, all = 0;
      for (let v = v0; v < (scale >= 1 ? v0 + 1 : v1); v++) for (let u = u0; u < (scale >= 1 ? u0 + 1 : u1); u++) {
        const cover = scale >= 1 ? 1 : Math.max(0, Math.min(u + 1, x0 + (x + 1) / scale) - Math.max(u, x0 + x / scale)) * Math.max(0, Math.min(v + 1, y0 + (y + 1) / scale) - Math.max(v, y0 + y / scale));
        all += cover; if (u < 0 || v < 0 || u >= s.w || v >= s.h) continue;
        const i = (v * s.w + (o.flip ? s.w - 1 - u : u)) * 4, t = s.px[i + 3] / 255 * cover; solid += t; for (let k = 0; k < 3; k++) sum[k] += s.px[i + k] * t;
      }
      if (solid) this.dot(X + x, Y + y, sum.map((v) => v / solid), solid / all * a);
    }
  }
  box(X, Y, w, h, c, o = {}) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inside(x, y, w, h, o.round || 0)) this.dot(X + x, Y + y, c, o.a ?? 1); }
  // A glowing line round a rounded box.
  frame(X, Y, w, h, c, o = {}) {
    const { round = 12, size = 4, glow = 26 } = o;
    for (let y = -glow; y < h + glow; y++) for (let x = -glow; x < w + glow; x++) {
      const d = edge(x + 0.5, y + 0.5, w, h, round);
      if (d <= 0 && d > -size) this.dot(X + x, Y + y, c); else if (d > 0 && d < glow) this.dot(X + x, Y + y, c, 0.34 * (1 - d / glow) ** 2);
    }
  }
  // Lines of words, split at "\n". Returns the y below the last line.
  text(words, x, y, size, c, o = {}) {
    for (const line of words.split("\n")) {
      let at = o.centre ? x - Math.round(wide(line, size) / 2) : o.right ? x - wide(line, size) : x;
      for (const ch of line) {
        const g = shape(ch, size), d = o.drop ?? Math.max(2, size >> 1);
        for (const [dx, dy, col] of d ? [[d, d, [8, 9, 26]], [0, 0, c]] : [[0, 0, c]]) g.forEach((row, j) => row.forEach((v, i) => { if (v) this.dot(at + i + dx, y + j + dy, typeof col === "function" ? col(j / (7 * size)) : col); }));
        at += (LETTERS[ch].length + 1) * size;
      }
      y += (o.leading ?? 10) * size;
    }
    return y;
  }
  // A small label with an edge. Returns the x after it.
  pill(words, x, y, c, o = {}) {
    const size = o.size ?? 2, w = wide(words, size) + size * 12, h = size * 15;
    this.box(x, y, w, h, o.fill || [14, 16, 42], { round: o.round ?? size * 4, a: o.a ?? 0.92 }); this.frame(x, y, w, h, c, { round: o.round ?? size * 4, size: Math.max(2, size >> 1) + 1, glow: 10 });
    this.text(words, x + size * 6, y + size * 4, size, o.ink || [255, 255, 255], { drop: 0 });
    return x + w + 16;
  }
  // Darkens one part, so that words can be read over a picture. f(x, y) goes from 0 to 1.
  shade(c, f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) this.dot(x, y, c, clamp(f(x / this.w, y / this.h))); }
  save(path) { const c = new Canvas(this.w, this.h); writeFileSync(path, c.png((i) => [this.px[i * 3], this.px[i * 3 + 1], this.px[i * 3 + 2], 255])); }
}
function edge(x, y, w, h, r) { const dx = Math.abs(x - w / 2) - w / 2 + r, dy = Math.abs(y - h / 2) - h / 2 + r; return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r; }
function inside(x, y, w, h, r) { return edge(x + 0.5, y + 0.5, w, h, r) <= 0; }
export { hex, mix };
