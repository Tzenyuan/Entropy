// Pieces of rooms: walls, floors, pipes, furniture and machines.
import { ramp, hex, noise, smooth, tone, clamp, mix, random, dither } from "./canvas.mjs";
import { write } from "./letters.mjs";

export const R = {
  tile: ramp("2b2f55", "3a4070", "4a5288", "5a649e", "6d79b4", "8794cc", "a9b6e4"),
  wall: ramp("23264a", "2e3260", "3a4076", "475090", "5863a8", "7480c4", "98a5dd"),
  metal: ramp("1d2040", "2d325c", "424a7c", "5d679e", "7f8bc0", "a9b5e0", "dbe4fb"),
  dark: ramp("0d0f22", "141731", "1c2042", "272c56", "363d6e", "4b548c"),
  rust: ramp("301a2c", "4d2a38", "744040", "a15f4c", "cb8559", "efb574"),
  wood: ramp("2c1c30", "45293a", "633c46", "865650", "ab7760", "d09e78", "efc89a"),
  brass: ramp("3a2430", "5e3c3a", "8a5f42", "ba8a4c", "e4bd66", "ffe59b"),
  brick: ramp("33203c", "4a2e4c", "633f5c", "7d5269", "996a7b"),
  cloth: ramp("3b1f48", "5b2f63", "80447f", "a9609c", "d189bd"),
  green: ramp("12302f", "1c4a40", "2c6b50", "479162", "74ba76", "b0df94"),
  paper: ramp("7d7a96", "a5a2b8", "cbc8d4", "e8e5e4", "fbf8ef"),
  cyan: ramp("0c3a55", "13698a", "25b4cf", "5ef0ff", "e0ffff"),
  red: ramp("3d1526", "6b2130", "a3353c", "d95747", "ff8f63"),
  board: ramp("0f1f2c", "152b39", "1c3947", "254957", "33606b"),
};
export const INK = hex("0a0c1e");

// Glazed wall tiles with cracks, stains and places where they have fallen off.
export function tiles(c, x, y, w, h, o = {}) {
  const tw = o.tw || 32, th = o.th || 32, seed = o.seed || 1, r = o.ramp || R.tile, base = o.base ?? 3;
  c.rect(x, y, w, h, (i, j) => {
    const gx = x + i, gy = y + j, row = Math.floor(gy / th), sx = gx + (o.stagger && row % 2 ? tw / 2 : 0), col = Math.floor(sx / tw);
    const u = ((sx % tw) + tw) % tw, v = ((gy % th) + th) % th;
    const hole = smooth(gx, gy, 74, seed) * 0.72 + smooth(gx, gy, 22, seed + 3) * 0.28;
    if ((o.broken ?? 0.74) < hole) {                                        // brick behind missing tiles
      const br = Math.floor(gy / 10), bu = (((gx + (br % 2) * 12) % 24) + 24) % 24, bv = ((gy % 10) + 10) % 10;
      const rim = hole - (o.broken ?? 0.74) < 0.012;
      return rim ? R.dark[1] : bu < 2 || bv < 2 ? R.brick[0] : tone(R.brick, 2 + noise(Math.floor((gx + (br % 2) * 12) / 24), br, seed) * 1.9 - 0.7 + (bv === 2 ? 1 : 0));
    }
    if (u < 2 || v < 2) return tone(r, base - 2.4);
    let t = base + (noise(col, row, seed) - 0.5) * 1.1 + (smooth(gx, gy, 120, seed + 9) - 0.5) * 1.6;
    if (v < 4 || u < 4) t += 1.1; else if (v > th - 3 || u > tw - 3) t -= 1;
    if (noise(col, row, seed + 5) > 0.93 && Math.abs(u - v * 0.7 - 4 + noise(gy, 1) * 3) < 1) t -= 2;    // cracked tile
    return tone(r, t + dither(gx, gy) * 0.55);
  }, { z: 2 });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {                    // grooves between tiles
    const gy = y + j, row = Math.floor(gy / th), sx = x + i + (o.stagger && row % 2 ? tw / 2 : 0), k = gy * c.w + x + i;
    if ((((sx % tw) + tw) % tw < 2 || ((gy % th) + th) % th < 2)) c.z[k] = 1;
  }
}
export function stains(c, x, y, w, h, n, seed = 4) {                          // water running down
  const r = random(seed);
  for (let k = 0; k < n; k++) {
    const sx = x + r(w), sy = y + r(h * 0.5), len = 30 + r(120), wd = 2 + r(7);
    c.shade(Math.round(sx), Math.round(sy), Math.round(wd), Math.round(len), (i, j) => 1 - 0.26 * (1 - (j - sy) / len) * (0.5 + noise(i, 0, k)));
  }
}
export function gloom(c, x, y, w, h, f) { c.shade(x, y, w, h, (i, j) => { const v = f((i - x) / w, (j - y) / h) + dither(i, j) * 0.05; return Math.round(v * 14) / 14; }); }

// A walkable floor: a strip of lit surface, a worn edge, then the structure below.
export function floor(c, x, y, w, h, seed = 2) {
  c.rect(x, y - 8, w, 26, (i, j) => {
    const gx = x + i, s = ((gx - (j - 8) * 0.9) % 96 + 96) % 96;
    if (j > 21) return tone(R.metal, j === 22 ? 6 : 5 - (j - 22) * 0.8 - (noise(gx, 0, seed) > 0.9 ? 2 : 0));
    if (s < 1.5) return R.metal[1];
    return tone(R.metal, 3 + j * 0.06 + (smooth(gx * 0.35, j * 3, 22, seed) - 0.5) * 2.4 + dither(gx, j) * 0.6 - (j < 3 ? 1.5 : 0));
  }, { z: 4 });
  c.rect(x, y + 18, w, h - 18, (i, j) => {
    const gx = x + i, bay = gx % 128;
    if (j < 6) return tone(R.dark, 1 + (j > 4 ? 1 : 0));
    if (bay < 14) return tone(R.metal, bay < 3 ? 4 : bay > 11 ? 1 : 2.4);
    if (j < 10) return R.metal[3];
    return tone(R.dark, 1.4 + (smooth(gx, j, 30, seed) - 0.5) * 2 + dither(gx, j) * 0.5);
  }, { z: 3 });
  for (let i = x + 7; i < x + w; i += 128) for (const j of [16, 40, 64]) if (y + 18 + j < c.h) c.ball(i, y + 18 + j, 3, R.metal, 4, { z: 5 });
  for (const [dy, r, rad] of [[44, R.rust, 8], [70, R.metal, 6]]) {
    if (dy + 8 > h) continue;
    pipe(c, x, y + dy + 6, x + w, y + dy + 6, rad, r, 90 + dy);
  }
}
export function pipe(c, x0, y0, x1, y1, r, rmp = R.metal, gap = 90) {
  c.tube(x0, y0, x1, y1, r, r, rmp, 3, { z: 6, lx: 0.5, contrast: 2.6 });
  const n = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  for (let k = gap / 2; k < n; k += gap) c.tube(x0 + dx * k - dx * 3, y0 + dy * k - dy * 3, x0 + dx * k + dx * 3, y0 + dy * k + dy * 3, r + 2.5, r + 2.5, rmp, 3.6, { z: 8, contrast: 2.4 });
}
export function rivets(c, x, y, w, h, gap, r = R.metal) {
  for (let i = 0; i <= w; i += gap) for (const j of [0, h]) c.ball(x + i, y + j, 1.8, r, 4, { z: 9 });
}
export function beam(c, x, y, w, h) {                                       // an upright steel column
  c.block(x, y, w, h, R.metal, 2, { z: 12, edge: 3 });
  c.rect(x + w * 0.3, y, w * 0.4, h, (i) => tone(R.metal, i < 2 ? 0 : 1.4), { z: 9 });
  for (let j = y + 14; j < y + h; j += 40) { c.ball(x + 6, j, 2, R.metal, 4, { z: 14 }); c.ball(x + w - 6, j, 2, R.metal, 4, { z: 14 }); }
}
export function door(c, x, y, w, h) {                                       // y is the floor line
  c.block(x - 10, y - h - 12, w + 20, h + 12, R.metal, 3, { z: 12, edge: 4 });
  c.rect(x, y - h, w, h, (i, j) => {
    const m = Math.abs(i - w / 2);
    if (m < 1.5) return R.dark[0];
    if (m < 4) return R.metal[5];
    const p = j % 58;
    return tone(R.wall, 3 + (p < 3 ? 1.6 : p > 54 ? -1.6 : 0) + (i < 3 ? 1 : 0) + dither(i, j) * 0.5);
  }, { z: 8 });
  for (let i = 0; i < w; i++) for (let j = 0; j < 14; j++) c.dot(x + i, y - 26 + j, (i + j) % 16 < 8 ? R.brass[4] : R.dark[1], 9);
  c.rect(x + w / 2 - 9, y - h * 0.58, 18, 26, (i, j) => R.dark[i && j ? 1 : 3], { z: 12, round: 3 });
  c.rect(x + w / 2 - 5, y - h * 0.58 + 5, 10, 10, R.cyan[3], { z: 13, glow: 1 });
}
export function lampBar(c, x, y, w) {
  c.block(x - 6, y - 6, w + 12, 9, R.metal, 3, { z: 14 });
  c.rect(x, y + 3, w, 5, (i, j) => (j < 3 ? R.cyan[4] : R.cyan[3]), { z: 14, glow: 1 });
}
export function vent(c, x, y, w, h) {
  c.block(x, y, w, h, R.metal, 2, { z: 10 });
  for (let j = 7; j < h - 6; j += 7) { c.rect(x + 7, y + j, w - 14, 4, R.dark[0], { z: 4 }); c.rect(x + 7, y + j + 4, w - 14, 1, R.metal[4], { z: 9 }); }
}
export function poster(c, x, y, w, h, kind) {
  c.rect(x, y, w, h, (i, j) => (noise(i >> 1, j >> 1, kind) > 0.94 ? R.paper[1] : tone(R.paper, 2.4 - (j / h) * 0.8)), { z: 5 });
  if (kind === 1) {                                                          // the lift, drawn long ago
    c.rect(x + w / 2 - 14, y + 22, 28, 34, R.board[2], { z: 5 }); c.rect(x + w / 2 - 11, y + 25, 22, 28, R.paper[2], { z: 5 });
    c.line(x + w / 2, y + 22, x + w / 2, y + 8, R.cyan[1], 3); c.poly([[x + w / 2 - 6, y + 12], [x + w / 2 + 6, y + 12], [x + w / 2, y + 4]], R.cyan[1]);
    c.line(x + w / 2, y + 56, x + w / 2, y + 70, R.cloth[1], 3); c.poly([[x + w / 2 - 6, y + 68], [x + w / 2 + 6, y + 68], [x + w / 2, y + 76]], R.cloth[1]);
    for (let j = 84; j < h - 6; j += 6) c.rect(x + 8, y + j, w - 16 - (j % 4) * 5, 2, R.paper[0]);
  } else if (kind === 2) {                                                   // THE CITY FLIES
    c.rect(x + 5, y + 5, w - 10, h - 30, (i, j) => tone(R.cloth, 1 + j / 16), { z: 5 });
    c.disc(x + w / 2, y + h * 0.36, w * 0.24, w * 0.24, R.brass[4]);
    for (let i = 0; i < 6; i++) c.rect(x + 9 + i * 9, y + h - 44 - noise(i, 3) * 22, 7, 20 + noise(i, 3) * 22, R.board[1]);
    c.rect(x + 9, y + h - 24, w - 18, 5, R.board[1]); write(c, x + w / 2, y + h - 17, "ABOVE", R.board[1], 1, { centre: true });
  } else for (let j = 8; j < h - 6; j += 6) c.rect(x + 6, y + j, w - 12 - noise(j, kind) * 18, 2, noise(j, kind) > 0.8 ? R.red[2] : R.paper[0]);
  c.poly([[x + w - 11, y + h], [x + w, y + h - 11], [x + w, y + h]], R.paper[0], { z: 6 });
  for (const i of [4, w - 6]) c.ball(x + i, y + 3, 2, R.red, 2.6, { z: 8 });
}
export function shelf(c, x, y, w, seed) {
  const r = random(seed); let i = x + 5;
  while (i < x + w - 10) {
    const kind = r();
    if (kind < 0.62) { const bw = 5 + r(6), bh = 22 + r(16), rmp = [R.cloth, R.green, R.wall, R.rust, R.brass, R.board][Math.floor(r(6))]; c.block(i, y - bh, bw, bh, rmp, 2 + r(1.5), { edge: 1, z: 9 }); c.rect(i + 1, y - bh + 5, bw - 2, 2, rmp[rmp.length - 1], { z: 10 }); i += bw + 1; }
    else if (kind < 0.8) { c.block(i, y - 17, 13, 17, R.brass, 2, { round: 3, z: 9 }); c.rect(i + 3, y - 11, 7, 7, R.paper[2], { z: 10 }); i += 16; }
    else if (kind < 0.92) { c.tube(i + 7, y - 9, i + 7, y - 6, 6, 6, R.cyan, 1.4, { z: 9 }); c.rect(i + 5, y - 22, 5, 8, R.metal[4], { z: 9 }); i += 17; }
    else i += 12;
  }
  c.block(x, y, w, 7, R.wood, 4, { z: 13 }); c.rect(x, y + 7, w, 5, R.dark[0], { a: 0.45 });
  for (const bx of [x + 10, x + w - 16]) c.poly([[bx, y + 7], [bx + 6, y + 7], [bx + 6, y + 20]], R.metal[2], { z: 8 });
}
export function plant(c, x, y, k = 1, seed = 3) {
  c.poly([[x - 15 * k, y - 26 * k], [x + 15 * k, y - 26 * k], [x + 11 * k, y], [x - 11 * k, y]], (i, j, u) => tone(R.rust, 4.4 - u * 3), { z: 12 });
  c.rect(x - 17 * k, y - 30 * k, 34 * k, 6 * k, (i, j) => tone(R.rust, j < 2 ? 5 : 3), { z: 14 });
  const r = random(seed);
  for (let i = 0; i < 15; i++) {
    const a = -1.35 + i / 14 * 2.7 + r(-0.12, 0.12), len = (30 + r(26)) * k; let px = x, py = y - 28 * k;
    for (let q = 1; q <= 8; q++) { const t = q / 8, nx = x + Math.sin(a) * len * t * (1 + t * 0.25), ny = y - 28 * k - Math.cos(a) * len * t + len * 0.55 * t * t * Math.abs(Math.sin(a)); c.tube(px, py, nx, ny, 3.4 * (1 - t * 0.7) * k, 3 * (1 - t * 0.7) * k, R.green, 2 + (i % 3), { z: 12 + (i % 4) }); px = nx; py = ny; }
  }
}
export function dial(c, x, y, rad, o) {                                       // a big round gauge
  c.disc(x, y + 4, rad + 11, rad + 11, R.dark[0], { a: 0.6 });
  c.disc(x, y, rad + 9, rad + 9, (i, j) => tone(R.brass, 2.6 + (i * 0.4 - j) / (rad + 9) * 2.4), { z: 14 });
  c.disc(x, y, rad + 5, rad + 5, (i, j) => tone(R.brass, 1.6 - (i * 0.4 - j) / rad * 1.6), { z: 11 });
  c.disc(x, y, rad, rad, (i, j) => mix(hex("d9c7a2"), hex("8f7566"), clamp(Math.hypot(i, j + rad * 0.3) / rad * 0.8)), { z: 9, glow: 0.12 });
  const at = (v) => { const a = (-0.75 + 1.5 * (v - o.min) / (o.max - o.min)) * Math.PI; return [Math.sin(a), -Math.cos(a)]; };
  if (o.good !== undefined) for (let v = o.good - o.width; v <= o.good + o.width; v += (o.max - o.min) / 700) { const [i, j] = at(v); c.line(x + i * (rad - 9), y + j * (rad - 9), x + i * (rad - 3), y + j * (rad - 3), hex("2fae62"), 2, { z: 9, glow: 0.5 }); }
  for (let v = o.min; v <= o.max + 1e-6; v += o.step) {
    const [i, j] = at(v), big = Math.abs(v / o.big - Math.round(v / o.big)) < 1e-6;
    c.line(x + i * (rad - (big ? 11 : 7)), y + j * (rad - (big ? 11 : 7)), x + i * (rad - 3), y + j * (rad - 3), hex("3a2430"), big ? 2 : 1, { z: 9 });
    if (big) write(c, x + i * (rad - 19) + 1, y + j * (rad - 19) - 3, o.label ? o.label(v) : String(v), hex("3a2430"), 1, { centre: true });
  }
  write(c, x, y - 17, o.name, hex("7a3b3b"), 1, { centre: true });       // the live number goes below
}
export function screen(c, x, y, w = 92) {                                     // a little number display
  c.block(x - w / 2 - 3, y - 3, w + 6, 26, R.metal, 3, { z: 13 }); c.rect(x - w / 2, y, w, 20, (i, j) => (j % 3 ? hex("0a1c2c") : hex("0d2436")), { z: 9, glow: 0.4 });
}
export function toolboard(c, x, y, w, h) {
  c.block(x, y, w, h, R.wood, 2, { z: 7 });
  for (let j = 8; j < h - 4; j += 8) for (let i = 8; i < w - 4; i += 8) c.dot(x + i, y + j, R.wood[0], 5);
  c.tube(x + 16, y + 14, x + 16, y + 46, 2.5, 2.5, R.wood, 5, { z: 12 }); c.block(x + 7, y + 10, 20, 9, R.metal, 4, { z: 13 });   // hammer
  c.tube(x + 40, y + 14, x + 40, y + 50, 3, 3, R.metal, 4, { z: 12 }); c.disc(x + 40, y + 13, 7, 7, R.metal[4], { z: 12 }); c.disc(x + 40, y + 9, 3, 4, R.wood[1], { z: 7 }); // spanner
  c.line(x + 58, y + 14, x + 70, y + 50, R.metal[5], 3, { z: 12 }); c.line(x + 72, y + 14, x + 60, y + 50, R.metal[4], 3, { z: 12 });
  c.tube(x + 90, y + 14, x + 90, y + 30, 3.4, 3, R.red, 3, { z: 12 }); c.line(x + 90, y + 30, x + 90, y + 52, R.metal[5], 2, { z: 12 });
}
