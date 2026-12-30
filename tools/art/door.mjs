// The Dark Door: Suri's camp in front of a round door that lost its power. She
// tested parts here, with batteries made from jam jars.
import { Canvas, hex, mix, tone, noise, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, F, ROOM_H, Y, tall, make } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, deck, insulator, wire, plate, gate, monitor } from "./circuit.mjs";
export const W = 2000, DOOR = [1740, 136, 144];                               // the round doorway: x, height in units, radius

function calendar(c, x, y) {
  c.block(x, y, 92, 118, R.paper, 3, { z: 14, edge: 2 }); c.rect(x + 3, y + 3, 86, 24, R.red[2], { z: 14 }); write(c, x + 46, y + 9, "SUNDAY", R.paper[3], 1, { centre: true, z: 15 });
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { write(c, x + 9 + i * 13, y + 36 + j * 16, "7", R.dark[2], 1, { z: 15 }); if (j * 6 + i < 23) c.line(x + 7 + i * 13, y + 45 + j * 16, x + 15 + i * 13, y + 35 + j * 16, R.red[2], 1, { z: 15 }); }
}
function coat(c, x, y) {                                                       // navy, like the player's
  const N = ["141d45", "1f2c63", "2f4186", "4a63b4", "7d96dc"].map(hex); c.ball(x, y - 6, 5, GOLD, 3, { z: 18 });
  c.poly([[x - 12, y], [x + 12, y], [x + 26, y + 20], [x + 32, y + 138], [x - 32, y + 138], [x - 26, y + 20]], (i, j) => tone(N, 2 + Math.sin((i - x) * 0.34) * 0.9 - (j - y) / 160 + (Math.abs(i - x) < 2 ? -1.4 : 0)), { z: 16 });
  for (const s of [-1, 1]) c.tube(x + s * 24, y + 20, x + s * 32, y + 96, 8, 7, N, 2.2, { z: 18 }); c.poly([[x - 12, y], [x, y + 26], [x + 12, y], [x + 16, y + 10], [x, y + 40], [x - 16, y + 10]], N[3], { z: 20 }); for (let k = 0; k < 3; k++) c.ball(x + 6, y + 58 + k * 24, 2.4, GOLD, 4, { z: 20 });
}
function camp(c) {                                                             // somebody lived here for a while
  c.block(330, F - 34, 76, 34, R.wood, 2.4, { z: 18, edge: 3 }); for (const x of [336, 392]) c.block(x, F - 34, 8, 34, R.wood, 3.4, { z: 20, edge: 2 });
  c.block(190, F - 20, 126, 20, VIOLET, 2.6, { z: 16, edge: 5, round: 6 }); c.block(190, F - 32, 40, 18, R.paper, 2.8, { z: 20, edge: 4, round: 8 }); c.poly([[232, F - 24], [316, F - 24], [318, F - 4], [236, F - 4]], (i, j) => tone(R.red, 2.6 + (Math.floor((i + j) / 9) % 2 ? 0.8 : 0)), { z: 20 });
  coat(c, 214, 330); calendar(c, 300, 356);
}
function workbench(c) {
  c.block(396, Y(104), 660, 14, STEEL, 4.6, { z: 26, edge: 3 }); for (const x of [410, 720, 1030]) c.block(x, Y(104) + 14, 14, F - Y(104) - 14, STEEL, 2.6, { z: 16, edge: 2 }); c.block(424, F - 30, 606, 9, STEEL, 3, { z: 14, edge: 2 }); c.block(424, Y(104) + 14, 606, 18, STEEL, 2, { z: 18, edge: 3 });
  for (let k = 0; k < 9; k++) { const x = 450 + k * 34; if (k === 4) continue; c.block(x, F - 54, 24, 24, GLASS, 1 + (k % 3), { z: 18, edge: 2, round: 4 }); c.block(x + 2, F - 60, 20, 7, [GOLD, R.red, STEEL][k % 3], 3, { z: 20, edge: 1 }); }       // the empty jars
  for (const [x, r] of [[790, VIOLET], [860, R.red], [940, STEEL]]) { c.disc(x, F - 46, 17, 17, (i, j, d) => (d > 0.42 ? tone(r, 3 + (Math.floor(d * 8) % 2) - j / 16) : null), { z: 16 }); }
  // the shelf above, with the jars still waiting to be batteries
  c.block(824, 208, 210, 10, STEEL, 4, { z: 18, edge: 2 }); for (const x of [840, 1010]) c.line(x, 218, x, 232, STEEL[3], 4, { z: 10 }); for (let k = 0; k < 6; k++) { const x = 834 + k * 33; c.block(x, 176 - (k % 2) * 4, 26, 32 + (k % 2) * 4, [R.red, R.brass, R.cloth][k % 3], 2.6, { z: 20, edge: 3, round: 5 }); c.block(x + 2, 169 - (k % 2) * 4, 22, 8, GOLD, 3.4, { z: 22, edge: 1 }); c.rect(x + 5, 186, 16, 9, R.paper[3], { z: 22 }); }
}
function doorway(c) {
  const [x, u, r] = DOOR, y = Y(u);
  c.block(x - r - 90, 60, 2 * r + 190, F - 60, STEEL, 1.6, { z: 12, edge: 6 }); board(c, x - r - 80, 70, 2 * r + 170, F - 74, { seed: 77, base: 1.1, live: 0.06, ramp: VIOLET, sparse: 14000 });
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283, i = x + Math.cos(a) * (r + 24), j = y + Math.sin(a) * (r + 24); if (j < F - 8) c.ball(i, j, 7, STEEL, 4.4, { z: 26 }); }
  c.disc(x, y, r + 40, r + 40, (i, j, d) => (d * (r + 40) > r + 8 && y + j < F ? tone(STEEL, 3.2 + (-i * 0.4 - j) / r * 1.4 + (Math.floor((Math.atan2(j, i) + 3.2) * 3.8) % 2 ? 0.5 : -0.2) + dither(i + 900, j + 900) * 0.4) : null), { z: 18 });
  for (let k = 0; k < 24; k++) { const a = (k + 0.5) / 24 * 6.283, i = x + Math.cos(a) * (r + 24), j = y + Math.sin(a) * (r + 24); if (j < F - 8) c.ball(i, j, 5, STEEL, 5, { z: 28 }); }
  for (let j = -r - 2; j <= r + 2; j++) for (let i = -r - 2; i <= r + 2; i++) if (Math.hypot(i, j) <= r + 1 && y + j < F) c.a[(y + j) * W + x + i] = 0;      // a hole: the door and the light are behind it
  plate(c, x, 84, "AUTHORISED STAFF ONLY", { w: 330 });
  // the box that drives the two bolts
  c.block(1532, Y(214), 74, (214 - 78) * 2, STEEL, 2.6, { z: 24, edge: 6 }); for (const u2 of [172, 108]) { c.block(1540, Y(u2) - 20, 60, 40, BLACK, 2, { z: 18, edge: 3 }); c.ball(1554, Y(u2), 7, GLASS, 1, { z: 24 }); }
  write(c, 1569, Y(196), "2 AMPS", GOLD[5], 1, { centre: true, z: 26, glow: 0.7 }); write(c, 1569, Y(132), "1 AMP", GOLD[5], 1, { centre: true, z: 26, glow: 0.7 });
}
export function room() {
  tall(800); const c = new Canvas(W, ROOM_H);
  board(c, 0, 0, W, F, { seed: 52, base: 1.45, live: 0.18, sparse: 13000 });
  for (const x of [420, 1120]) post(c, x, 0, 34, F); lip(c, 0, 132, 1480, 18, STEEL, 3.4); for (let k = 0; k < 4; k++) c.tube(0, 92 + k * 9, 1500, 92 + k * 9, 4, 4, k % 2 ? VIOLET : BLACK, 2.6, { z: 9, lx: 0 });
  gate(c, 94, null); plate(c, 116, F - 250, "TOWER", { w: 130 }); camp(c); monitor(c, 480, 186, 300, 172); workbench(c);
  c.block(1258, Y(104), 292, 14, STEEL, 4.4, { z: 26, edge: 3 }); for (const x of [1268, 1524]) c.block(x, Y(104) + 14, 14, F - Y(104) - 14, STEEL, 2.6, { z: 16, edge: 2 }); c.block(1282, F - 34, 242, 8, STEEL, 3, { z: 14, edge: 2 });
  chip(c, 1290, F - 74, 110, 34, "12 V ONLY");
  doorway(c); post(c, 0, 0, 24, F); post(c, W - 24, 0, 24, F); deck(c, 0, W, 21);
  return c;
}
// The door itself: a thick wheel of steel that rolls away into the wall.
export const door = () => make(300, 300, (c) => {
  c.disc(150, 150, 149, 149, (i, j, d) => { const a = Math.atan2(j, i), n = Math.hypot(i, j); return tone(STEEL, 2.3 + (-i * 0.4 - j) / 150 * 1.1 + (n > 138 ? 1 : n > 128 ? -1.4 : 0) + (Math.abs(n - 92) < 3 ? -1.4 : Math.abs(n - 97) < 2 ? 1 : 0) + dither(i + 900, j + 900) * 0.5); }, { z: 16 });
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.5; c.tube(150 + Math.cos(a) * 34, 150 + Math.sin(a) * 34, 150 + Math.cos(a) * 88, 150 + Math.sin(a) * 88, 11, 9, STEEL, 3.4, { z: 20 }); c.ball(150 + Math.cos(a) * 112, 150 + Math.sin(a) * 112, 9, VIOLET, 3, { z: 24 }); }
  c.disc(150, 150, 42, 42, (i, j) => tone(VIOLET, 3 - (i * 0.4 + j) / 42 * 1.6), { z: 26 }); c.disc(150, 150, 28, 28, BLACK[1], { z: 18 }); for (let k = 0; k < 3; k++) c.disc(150, 150, 24 - k * 8, 24 - k * 8, (i, j, d) => (d > 0.72 ? GLASS[1 + k] : null), { z: 20 });
  for (const [x, w] of [[2, 26]]) for (const y of [70, 198]) c.block(x + 8, y, w, 34, BLACK, 1.6, { z: 10, edge: 3 });
});
// What is behind it: a lit corridor, and the storm at the far end.
export const beyond = () => make(300, 300, (c) => {
  c.rect(0, 0, 300, 300, (i, j) => { const d = Math.max(Math.abs(i - 150), Math.abs(j - 170) * 1.05) / 150; return d < 0.34 ? mix(hex("dfe4ff"), hex("5a62d8"), d * 2.6) : tone(STEEL, 1.6 + d * 2.2 + (Math.floor(d * 14) % 2 ? 0.6 : -0.4) + dither(i, j) * 0.4); }, { z: 4, glow: 0.35 });
  c.line(150, 170, 0, 300, STEEL[1], 4); c.line(150, 170, 300, 300, STEEL[1], 4); c.line(178, 130, 150, 196, hex("ffffff"), 3, { glow: 1 }); c.line(150, 196, 166, 216, hex("ffffff"), 2, { glow: 1 }); for (const x of [58, 242]) c.rect(x - 4, 60, 8, 90, hex("cfe0ff"), { glow: 1 });
});
export const bolt = () => make(104, 34, (c) => { c.tube(4, 16.5, 96, 16.5, 14, 14, STEEL, 4, { z: 16, lx: 0.1 }); c.block(0, 0, 18, 34, GOLD, 2.6, { z: 24, edge: 3 }); for (const x of [30, 44]) c.rect(x, 3, 5, 28, STEEL[2], { z: 12 }); c.disc(98, 16.5, 5, 13, STEEL[6], { z: 14 }); });
export const jar = () => make(34, 48, (c) => {
  c.block(1, 10, 32, 38, GLASS, 2, { z: 16, edge: 4, round: 7 }); c.rect(5, 20, 24, 24, (i, j) => mix(hex("8fe6ff"), hex("4a6cf0"), j / 24), { z: 14, glow: 0.7, round: 4 }); c.block(11, 14, 4, 26, GOLD, 3, { z: 20, edge: 1 }); c.block(19, 14, 4, 26, STEEL, 5, { z: 20, edge: 1 });
  c.block(3, 5, 28, 9, GOLD, 3, { z: 24, edge: 2 }); c.rect(15, 0, 4, 6, GOLD[5], { z: 22 }); c.rect(6, 22, 3, 14, [255, 255, 255], { a: 0.5, z: 18 });
});
export const knife = (part) => (part === "base" ? make(56, 36, (c) => { c.block(0, 20, 56, 16, BLACK, 3, { z: 16, edge: 3 }); for (const x of [6, 40]) c.block(x, 4, 10, 18, GOLD, 3.4, { z: 20, edge: 2 }); })
  : make(16, 76, (c) => { c.block(5, 22, 6, 52, GOLD, 4, { z: 14, edge: 1 }); c.tube(8, 4, 8, 22, 6, 6, R.red, 3, { z: 20 }); c.outline(INK); }));
export function all() {
  const r = room(), cut = (x) => make(W / 2, ROOM_H, (c) => c.paste(r, -x, 0));
  return { door_left: cut(0), door_right: cut(W / 2), dark_door: door(), door_beyond: beyond(), door_bolt: bolt(), jam_jar: jar(), knife_base: knife("base"), knife_lever: knife("lever") };
}
