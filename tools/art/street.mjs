// Lantern Street: shops and houses on the edge of the city, with nobody about.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither, random, ramp } from "./canvas.mjs";
import { R, INK, plant } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, PLASTER, TEAL, IRON, GOLD, AMBER, ROOM_H, F, make, wall, ledge, person, peek, windowAt, street, railing, gate, sign, glowPipe } from "./aether.mjs";
export const ROOM_W = 2800;
const BREAD = ramp("6b3426", "9c5430", "cf8344", "f0b568", "ffdf9c");

function roof(c, x, w, top, r, seed) {                                        // tiles in rows, and the chimney's shadow
  const h = 62; c.poly([[x - 14, top], [x + w + 14, top], [x + w - 26, top - h], [x + 26, top - h]], (i, j) => { const row = Math.floor((j - top + h) / 11), u = (i + (row % 2) * 9 + 900) % 18, v = (j - top + h) % 11; return tone(r, (v > 8 ? 0.6 : 2.6) + (u < 2 ? -1 : 0) + (noise(Math.floor((i + (row % 2) * 9) / 18), row, seed) - 0.5) * 1.6 + (v < 2 ? 1 : 0)); }, { z: 12 });
  ledge(c, x - 18, top - 4, w + 36, 12, STONE, 4.6); c.rect(x + 26, top - h - 3, w - 52, 5, tone(r, 5), { z: 15 });
}
function chimney(c, x, y, h) { c.block(x, y - h, 34, h, STONE, 2.8, { z: 11, edge: 3 }); c.block(x - 4, y - h - 6, 42, 10, STONE, 4, { z: 14, edge: 2 }); for (const i of [6, 20]) c.block(x + i, y - h - 18, 9, 14, R.rust, 3, { z: 12, edge: 2 }); }
export function awning(c, x, y, w, a, b) {
  c.poly([[x, y], [x + w, y], [x + w + 12, y + 44], [x - 12, y + 44]], (i, j, u) => { const s = Math.floor(u * 11); return mix(tone(s % 2 ? a : b, 4 - (j - y) / 16), hex("ffe0a0"), j - y < 4 ? 0.4 : 0); }, { z: 24 });
  for (let k = 0; k < 11; k++) { const q = x - 12 + (k + 0.5) * (w + 24) / 11; c.disc(q, y + 44, (w + 24) / 22, 9, (i, j) => (j < 0 ? null : tone(k % 2 ? a : b, 2.6 - j / 6)), { z: 24 }); }
  c.shade(x - 10, y + 54, w + 20, 34, (i, j) => 0.55 + 0.45 * (j - y - 54) / 34);
}
export function house(c, x, w, top, o) {
  wall(c, x, top, w, F - top, { ramp: o.ramp, seed: o.seed, plaster: o.plaster ?? 0.6, base: o.base ?? 3 });
  c.rect(x, F - 26, w, 26, (i, j) => tone(STONE, 2 + (j < 3 ? 1.6 : 0) + (i % 60 < 2 ? -1 : 0)), { z: 9 });
  for (const e of [x, x + w - 16]) for (let j = top; j < F - 26; j += 28) c.block(e + (((j - top) / 28) % 2 ? 0 : e === x ? 0 : -6), j, ((j - top) / 28) % 2 ? 16 : 22, 27, STONE, 3.6, { z: 10, edge: 2 });
  ledge(c, x - 8, F - 238, w + 16, 11, STONE, 4.2); if (o.tall) ledge(c, x - 8, F - 404, w + 16, 10, STONE, 4.2);
  roof(c, x, w, top, o.roof, o.seed); chimney(c, x + w * 0.7, top - 34, 54);
}
export function houseDoor(c, x, r, number) {
  c.block(x - 34, F - 146, 68, 146, STONE, 3.4, { z: 12, edge: 4 }); c.block(x - 25, F - 136, 50, 136, r, 2.4, { z: 10, edge: 3 }); for (const j of [F - 124, F - 62]) c.block(x - 17, j, 34, 48, r, 1.8, { z: 8, edge: 2 });
  c.ball(x + 17, F - 66, 3.4, GOLD, 4, { z: 16 }); c.rect(x - 17, F - 124, 34, 22, (i, j) => mix(hex("8a4358"), hex("ffd08a"), j / 30), { z: 6, glow: 0.3 }); write(c, x, F - 96, number, GOLD[4], 1, { centre: true }); c.block(x - 40, F - 10, 80, 12, STONE, 4, { z: 16, edge: 2 });
}
export function flowers(c, x, y, w, seed) {                                          // a window box. Every petal has stopped too
  c.block(x, y, w, 13, R.rust, 3, { z: 18, edge: 2 }); for (let i = 3; i < w - 2; i += 4) { const h = 6 + noise(i, seed) * 14; c.line(x + i, y, x + i + (noise(i, 2, seed) - 0.5) * 6, y - h, R.green[2 + (i % 3)], 2, { z: 16 }); if (noise(i, 3, seed) > 0.4) c.ball(x + i + (noise(i, 2, seed) - 0.5) * 6, y - h, 3, [R.cloth, GOLD, R.red][i % 3], 3.4, { z: 20 }); }
}
function bakery(c, x) {
  const w = 430, top = 128; house(c, x, w, top, { ramp: PLASTER, seed: 4, roof: R.rust, tall: true });
  windowAt(c, x + 40, F - 176, 214, 132, { lit: 0.8, across: 3, down: 1, frame: R.wood, behind: (wx, wy, ww, wh) => {
    for (const [j, n] of [[56, 6], [wh - 12, 5]]) { c.rect(wx, wy + j, ww, 5, R.wood[4], { z: 7 }); for (let i = 0; i < n; i++) { const bx = wx + 20 + i * (ww - 40) / (n - 1), kind = (i + j) % 3;
      if (kind === 0) { c.tube(bx - 9, wy + j - 9, bx + 9, wy + j - 9, 8, 8, BREAD, 2.6, { z: 9 }); for (const q of [-7, 0, 7]) c.line(bx + q, wy + j - 15, bx + q + 3, wy + j - 9, BREAD[4], 2, { z: 12 }); }
      else if (kind === 1) { for (let q = 0; q < 3; q++) c.tube(bx - 9 + q * 9, wy + j - 2, bx - 5 + q * 9, wy + j - 36, 3.6, 3, BREAD, 2.8, { z: 9 }); }
      else { c.ball(bx, wy + j - 9, 9, BREAD, 2.8, { z: 9 }); c.ball(bx, wy + j - 10, 3, BREAD, 0.6, { z: 13 }); } } }
  } });
  awning(c, x + 28, F - 224, 238, R.red, R.paper); sign(c, x + 147, F - 272, "BAKERY", { w: 180 });
  houseDoor(c, x + 344, R.green, "OPEN");
  windowAt(c, x + 44, F - 372, 74, 92, { lit: 0.55, curtain: R.cloth, behind: (wx, wy, ww, wh) => peek(c, wx, wy, ww, wh, (s) => person(s, 52, 130, 1.36, "read", { bun: true, flip: true })) }); flowers(c, x + 38, F - 288, 86, 3);
  windowAt(c, x + 180, F - 372, 74, 92, { lit: 0 }); windowAt(c, x + 316, F - 372, 74, 92, { lit: 0.3, curtain: R.green }); flowers(c, x + 310, F - 288, 86, 8);
}
function home(c, x) {
  const w = 400, top = 210; house(c, x, w, top, { ramp: TEAL, seed: 9, roof: R.cloth, plaster: 0.66, base: 2.6 });
  houseDoor(c, x + 76, R.red, "14"); windowAt(c, x + 170, F - 158, 180, 112, { lit: 0.7, across: 3, frame: IRON, curtain: R.brass });      // the family in it is a picture of its own
  windowAt(c, x + 48, F - 372, 74, 92, { lit: 0.4, curtain: R.red }); windowAt(c, x + 166, F - 372, 74, 92, { lit: 0 }); windowAt(c, x + 284, F - 372, 74, 92, { lit: 0.6, behind: (wx, wy, ww, wh) => peek(c, wx, wy, ww, wh, (s) => person(s, 54, 132, 1.36, "wave", { long: true, flip: true })) }); flowers(c, x + 278, F - 288, 86, 5);
}
function clockShop(c, x) {
  const w = 400, top = 150; house(c, x, w, top, { ramp: PLASTER, seed: 14, roof: TEAL, plaster: 0.5, base: 2.4, tall: true });
  windowAt(c, x + 150, F - 176, 208, 132, { lit: 0.6, across: 2, down: 1, frame: R.wood, behind: (wx, wy, ww, wh) => {
    for (let k = 0; k < 9; k++) { const cx = wx + 26 + (k % 5) * 39 + (k > 4 ? 20 : 0), cy = wy + 34 + (k > 4 ? 52 : 0) + (noise(k, 2) - 0.5) * 10, r = 13 + noise(k, 3) * 4; clock(c, cx, cy, r, [GOLD, R.wood, IRON][k % 3]); }
  } });
  sign(c, x + 254, F - 226, "CLOCKS", { w: 180 }); houseDoor(c, x + 76, R.wood, "SHUT");
  c.disc(x + 200, F - 330, 58, 58, (i, j) => tone(GOLD, 2.4 + (i * -0.4 - j) / 60 * 2), { z: 18 }); clock(c, x + 200, F - 330, 48, GOLD); for (const q of [60, 300]) windowAt(c, x + q - 16, F - 376, 58, 92, { lit: q > 100 ? 0.4 : 0, across: 2 });
}
function clock(c, x, y, r, rmp) {                                             // every one says 7:06
  c.disc(x, y, r, r, (i, j) => tone(rmp, 3 + (-i * 0.4 - j) / r * 1.4), { z: 12 }); c.disc(x, y, r - 3, r - 3, hex("ffeecb"), { z: 10, glow: 0.35 });
  for (let k = 0; k < 12; k++) { const a = k / 6 * Math.PI; c.dot(x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), INK, 11, 0.2); }
  const a = (7.1 / 12) * 6.283, b = 0.1 * 6.283; c.line(x, y, x + Math.sin(a) * (r - 3) * 0.5, y - Math.cos(a) * (r - 3) * 0.5, INK, r > 30 ? 4 : 2, { z: 12 }); c.line(x, y, x + Math.sin(b) * (r - 3) * 0.78, y - Math.cos(b) * (r - 3) * 0.78, INK, r > 30 ? 3 : 1, { z: 12 });
}
export function room() {
  const c = new Canvas(ROOM_W, ROOM_H);
  // the core's own tower, at the end of the street
  wall(c, 0, 0, 330, F, { ramp: IRON, bw: 66, bh: 44, seed: 2, base: 2.2 }); for (const x of [0, 204, 304]) c.block(x, 0, 26, F, IRON, 3, { z: 16, edge: 4 }); for (const y of [90, 300]) { c.block(0, y, 336, 22, IRON, 3.4, { z: 20, edge: 4 }); for (let i = 14; i < 330; i += 30) c.ball(i, y + 11, 3, IRON, 5, { z: 24 }); }
  windowAt(c, 236, 150, 60, 110, { lit: 0.2, down: 3 }); gate(c, 94, "THE CORE", { ramp: IRON });
  railing(c, 336, 470); bakery(c, 470); home(c, 940); railing(c, 1360, 1620); clockShop(c, 1630); railing(c, 2050, 2330);
  // the gatehouse, where the street starts to climb
  wall(c, 2330, 60, 470, F - 60, { seed: 21, bw: 52, bh: 26, base: 2.6 }); for (const x of [2330, 2766]) c.block(x, 40, 34, F - 40, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, 2318, 300, 482, 16); for (let i = 2330; i < 2800; i += 52) c.block(i, 18, 32, 44, STONE, 3.4, { z: 14, edge: 3 }); ledge(c, 2318, 56, 482, 14);
  windowAt(c, 2424, 140, 64, 110, { lit: 0.5, down: 3, behind: (wx, wy, ww, wh) => peek(c, wx, wy, ww, wh, (s) => person(s, 20, 156, 1.5, "hold", { hat: true, cup: true })) }); windowAt(c, 2640, 140, 64, 110, { lit: 0, down: 3 }); gate(c, 2680, "HILL STREET");
  c.block(2400, F - 236, 130, 150, R.wood, 2.4, { z: 14, edge: 4 }); [["LOST", 1], ["ONE CITY", 1], ["IF FOUND,", 0], ["PLEASE TELL", 0], ["ANYBODY", 0]].forEach(([w, big], i) => { if (i === 0) c.rect(2412, F - 224, 106, 126, R.paper[3], { z: 15 }); write(c, 2465, F - 212 + i * 21, w, big ? R.red[1] : R.dark[4], big ? 2 : 1, { centre: true }); });
  // a bench, a post box, a bicycle that nobody came back for
  c.block(1420, F - 44, 150, 9, R.wood, 4, { z: 22, edge: 3 }); c.block(1420, F - 78, 150, 8, R.wood, 3, { z: 18, edge: 3 }); c.block(1420, F - 62, 150, 7, R.wood, 3, { z: 18, edge: 2 }); for (const i of [12, 130]) c.block(1420 + i, F - 80, 8, 80, IRON, 2.6, { z: 16 });
  c.block(388, F - 92, 44, 92, R.red, 2.6, { z: 22, edge: 4, round: 8 }); c.rect(396, F - 72, 28, 5, INK, { z: 14 }); write(c, 410, F - 58, "POST", R.paper[3], 1, { centre: true });
  for (const x of [2130, 2196]) { c.disc(x, F - 26, 25, 25, (i, j, d) => (d > 0.8 ? IRON[4] : Math.abs(Math.atan2(j, i) * 4 % 1) < 0.14 ? IRON[3] : null), { z: 14 }); c.ball(x, F - 26, 3, GOLD, 3, { z: 18 }); } for (const [a, b, d, e] of [[2130, 26, 2156, 62], [2156, 62, 2190, 60], [2164, 28, 2190, 60], [2130, 26, 2164, 28], [2156, 66, 2164, 28], [2196, 26, 2188, 74], [2188, 74, 2178, 78]]) c.line(a, F - b, d, F - e, R.green[4], 4, { z: 20 }); c.block(2146, F - 74, 22, 6, R.wood, 2, { z: 22, round: 3 });
  plant(c, 900, F, 1.1, 4); plant(c, 2070, F, 1.2, 7);
  street(c, 0, ROOM_W, 5);
  return c;
}
// A street lamp, dark and lit. The light itself is drawn by the game.
export const lamp = (on) => make(76, 372, (c) => {
  const x = 38; c.block(x - 13, 344, 26, 28, IRON, 3, { z: 14, edge: 3 }); c.block(x - 9, 322, 18, 24, IRON, 3.6, { z: 14, edge: 2 }); c.tube(x, 330, x, 92, 5, 4, IRON, 3, { z: 10 }); for (const y of [300, 210, 120]) c.block(x - 7, y, 14, 7, GOLD, 2.2, { z: 16, edge: 2 });
  for (const s of [-1, 1]) { c.line(x, 104, x + s * 22, 92, IRON[4], 3, { z: 12 }); c.disc(x + s * 24, 88, 6, 6, (i, j, d) => (d > 0.4 ? IRON[4] : null), { z: 12 }); }
  c.rect(x - 1, 126, 2, 194, on ? GOLD[4] : GOLD[0], { z: 14, glow: on ? 1 : 0 });                                                                                        // a glass thread down the post
  c.poly([[x - 16, 84], [x + 16, 84], [x + 24, 34], [x - 24, 34]], (i, j) => { const e = Math.min(1, Math.abs(i - x) / 22); return on ? mix(hex("fff6d8"), hex("ffb04a"), e) : mix(hex("6a3a58"), hex("3a2050"), e); }, { z: 10, glow: on ? 1 : 0 });
  for (const s of [-1, 1]) c.line(x + s * 16, 84, x + s * 24, 34, IRON[4], 3, { z: 16 }); c.line(x, 84, x, 34, IRON[3], 2, { z: 14 }); c.block(x - 20, 82, 40, 8, IRON, 3.4, { z: 18, edge: 2 }); c.poly([[x - 32, 36], [x + 32, 36], [x + 10, 12], [x - 10, 12]], (i, j, u) => tone(IRON, 4.6 - u * 2.6), { z: 18 }); c.ball(x, 8, 6, GOLD, 3, { z: 20 });
});
export const paper = () => make(26, 16, (c) => { c.poly([[2, 5], [20, 1], [24, 11], [6, 15]], R.paper[2], { z: 4 }); for (let k = 0; k < 4; k++) c.line(7, 6 + k * 2, 18, 4 + k * 2, R.paper[0], 1); c.outline(INK); });
// People in one front window. The second picture is the same family, but one of
// them has turned to look at the street.
export const family = (turned) => make(180, 112, (c) => {
  person(c, 36, 138, 1.32, "reach", { skirt: true, bun: true }); person(c, 90, 128, 0.92, "stand", { turn: turned ? -1 : 1, child: true, long: true }); person(c, 146, 138, 1.36, "hold", { flip: true, cup: true });
  c.block(14, 94, 152, 18, R.wood, 3, { z: 16, edge: 3 }); for (const x of [58, 118]) { c.disc(x, 93, 11, 3, R.paper[3], { z: 18 }); c.disc(x, 91, 6, 3, R.red[3], { z: 19 }); }
  for (const x of [60, 120]) c.rect(x - 2, 0, 4, 112, IRON[3], { z: 16 }); c.rect(0, 54, 180, 4, IRON[3], { z: 16 });
});
export function all() {
  const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0));
  return { street_left: cut(0, 1400), street_right: cut(1400, 1400), lamp_off: lamp(false), lamp_on: lamp(true), newspaper: paper(), family1: family(false), family2: family(true) };
}
