// A small pixel-art drawing kit. Every picture stores four things per pixel:
// its colour, how solid it is, how far it sticks out, and how much it glows.
// "How far it sticks out" becomes a normal map, which lets the game's lights
// catch edges and curves as they move.
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";

export const hex = (s) => [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
export const ramp = (...list) => list.map(hex);            // dark to light
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const tone = (r, v) => r[clamp(Math.round(v), 0, r.length - 1)];

export function noise(x, y = 0, seed = 0) {
  let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}
export function smooth(x, y, size, seed = 0) {             // soft, cloudy noise
  const fx = x / size, fy = y / size, x0 = Math.floor(fx), y0 = Math.floor(fy);
  const s = (t) => t * t * (3 - 2 * t), u = s(fx - x0), v = s(fy - y0);
  const a = noise(x0, y0, seed), b = noise(x0 + 1, y0, seed), c = noise(x0, y0 + 1, seed), d = noise(x0 + 1, y0 + 1, seed);
  return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
}
export function random(seed) { let i = 0; return (a = 1, b) => { const r = noise(i++, seed, 77); return b === undefined ? r * a : a + r * (b - a); }; }
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
export const dither = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];

export class Canvas {
  constructor(w, h) {
    this.w = w; this.h = h;
    this.rgb = new Float32Array(w * h * 3); this.a = new Float32Array(w * h);
    this.z = new Float32Array(w * h); this.glow = new Float32Array(w * h);
  }
  at(x, y) { const k = y * this.w + x; return x >= 0 && y >= 0 && x < this.w && y < this.h && this.a[k] ? [this.rgb[k * 3], this.rgb[k * 3 + 1], this.rgb[k * 3 + 2]] : null; }   // the colour here, or null
  dot(x, y, c, z, glow = 0, a = 1) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || !c) return;
    const i = y * this.w + x, k = a >= 1 || this.a[i] === 0 ? 1 : a;
    for (let j = 0; j < 3; j++) this.rgb[i * 3 + j] += (c[j] - this.rgb[i * 3 + j]) * k;
    this.a[i] = Math.max(this.a[i], a);
    if (z !== undefined) this.z[i] = z;
    this.glow[i] = a >= 1 ? glow : Math.max(this.glow[i], glow);
  }
  // c may be a colour, or a function (x, y) that gives one.
  rect(x, y, w, h, c, o = {}) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const edge = Math.min(i, j, w - 1 - i, h - 1 - j), round = o.round || 0;
      if (round && edge < round) {
        const cx = Math.max(round - i, i - (w - 1 - round), 0), cy = Math.max(round - j, j - (h - 1 - round), 0);
        if (cx * cx + cy * cy > round * round + 1) continue;
      }
      this.dot(x + i, y + j, typeof c === "function" ? c(i, j, w, h) : c, o.z === undefined ? undefined : o.z + Math.min(edge, o.bevel || 0), o.glow, o.a);
    }
  }
  // A solid block: lit top and left edges, dark bottom and right ones.
  block(x, y, w, h, r, base, o = {}) {
    const b = o.edge ?? 2;
    this.rect(x, y, w, h, (i, j) => {
      let t = base;
      if (j < b) t += 2; else if (i < b) t += 1; else if (j >= h - b) t -= 2; else if (i >= w - b) t -= 1;
      return tone(r, t);
    }, { z: o.z ?? 6, bevel: b, round: o.round, glow: o.glow });
  }
  line(x0, y0, x1, y1, c, size = 1, o = {}) {
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), r = (size - 1) / 2;
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n;
      if (size <= 1) { this.dot(x, y, c, o.z, o.glow, o.a); continue; }
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 0.6) this.dot(x + i, y + j, c, o.z, o.glow, o.a);
    }
  }
  // A rounded limb or pipe between two points, shaded like a cylinder.
  tube(x0, y0, x1, y1, r0, r1, r, base, o = {}) {
    const dx = x1 - x0, dy = y1 - y0, len = dx * dx + dy * dy || 1, m = Math.max(r0, r1) + 1;
    const lx = o.lx ?? 0.45, ly = o.ly ?? -0.75, k = o.contrast ?? 2.2;
    for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.max(y0, y1) + m; y++)
      for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.max(x0, x1) + m; x++) {
        const t = clamp(((x - x0) * dx + (y - y0) * dy) / len), rad = r0 + (r1 - r0) * t;
        const ox = x - (x0 + dx * t), oy = y - (y0 + dy * t), d = Math.hypot(ox, oy);
        if (d > rad) continue;
        const nx = ox / rad, ny = oy / rad, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const fold = o.fold ? o.fold(t, x, y) : 0;
        this.dot(x, y, tone(r, base + (nx * lx + ny * ly) * k + fold), (o.z ?? 4) + nz * rad, o.glow);
      }
  }
  ball(x, y, rad, r, base, o = {}) { this.tube(x, y, x + 0.01, y, rad, rad, r, base, o); }
  disc(x, y, rx, ry, c, o = {}) {
    for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) {
      const d = (i / rx) ** 2 + (j / ry) ** 2;
      if (d <= 1) this.dot(x + i, y + j, typeof c === "function" ? c(i, j, d) : c, o.z, o.glow, o.a);
    }
  }
  poly(points, c, o = {}) {
    const ys = points.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const hits = [];
      points.forEach((p, i) => {
        const q = points[(i + 1) % points.length];
        if ((p[1] <= y + 0.5) !== (q[1] <= y + 0.5)) hits.push(p[0] + (y + 0.5 - p[1]) / (q[1] - p[1]) * (q[0] - p[0]));
      });
      hits.sort((a, b) => a - b);
      for (let k = 0; k + 1 < hits.length; k += 2) for (let x = Math.round(hits[k]); x < Math.round(hits[k + 1]); x++)
        this.dot(x, y, typeof c === "function" ? c(x, y, (x - hits[k]) / Math.max(1, hits[k + 1] - hits[k])) : c, o.z, o.glow, o.a);
    }
  }
  cable(x0, y0, x1, y1, sag, r, size = 4, o = {}) {
    let px = x0, py = y0;
    for (let k = 1; k <= 24; k++) {
      const t = k / 24, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
      this.tube(px, py, x, y, size / 2, size / 2, r, o.base ?? 2, { z: 8, ...o }); px = x; py = y;
    }
  }
  // Change colours in place: f(x, y, colour) returns a brightness, or a colour.
  shade(x, y, w, h, f) {
    for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) {
      const k = j * this.w + i; if (!this.a[k] || this.glow[k] > 0.3) continue;
      const c = [this.rgb[k * 3], this.rgb[k * 3 + 1], this.rgb[k * 3 + 2]], v = f(i, j, c);
      const n = typeof v === "number" ? c.map((q) => q * v) : v;
      for (let q = 0; q < 3; q++) this.rgb[k * 3 + q] = n[q];
    }
  }
  paste(s, x, y, o = {}) {
    x = Math.round(x); y = Math.round(y);
    for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) {
      const k = j * s.w + (o.flip ? s.w - 1 - i : i);
      if (s.a[k]) this.dot(x + i, y + j, [s.rgb[k * 3], s.rgb[k * 3 + 1], s.rgb[k * 3 + 2]], s.z[k] + (o.z || 0), s.glow[k], s.a[k]);
    }
  }
  outline(c, o = {}) {
    const a = this.a.slice();
    const on = (x, y) => x >= 0 && y >= 0 && x < this.w && y < this.h && a[y * this.w + x] > 0.5;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++)
      if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) this.dot(x, y, c, 0, 0);
  }
  png(rgba) {
    const { w, h } = this, raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = rgba(y * w + x, x, y), o = y * (w * 4 + 1) + 1 + x * 4;
      for (let k = 0; k < 4; k++) raw[o + k] = clamp(Math.round(p[k]), 0, 255);
    }
    const chunk = (type, data) => {
      const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length); b.write(type, 4, "latin1"); data.copy(b, 8);
      b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length); return b;
    };
    const head = Buffer.alloc(13); head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
  }
  colour() { return this.png((i) => [this.rgb[i * 3], this.rgb[i * 3 + 1], this.rgb[i * 3 + 2], this.a[i] * 255]); }
  // Red and green: which way the surface faces. Blue: how much it glows.
  normal(strength = 0.5) {
    const { w, h, z } = this, at = (x, y) => z[clamp(y, 0, h - 1) * w + clamp(x, 0, w - 1)];
    return this.png((i, x, y) => {
      const dx = (at(x - 1, y) - at(x + 1, y)) * strength, dy = (at(x, y + 1) - at(x, y - 1)) * strength, n = Math.hypot(dx, dy, 1);
      return [127.5 + dx / n * 127, 127.5 + dy / n * 127, this.glow[i] * 255, 255];
    });
  }
  save(name) {
    mkdirSync("assets/art", { recursive: true }); mkdirSync("assets/normal", { recursive: true });
    writeFileSync(`assets/art/${name}.png`, this.colour()); writeFileSync(`assets/normal/${name}.png`, this.normal());
  }
}
const TABLE = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function crc(b) { let c = 0xffffffff; for (const v of b) c = TABLE[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
