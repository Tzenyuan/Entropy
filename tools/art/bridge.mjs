// The Storm Bridge: three pieces of walkway with nothing between them, and a
// machine at each gap that lowers the next span.
import { Canvas, hex, mix, tone, noise, smooth, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, F, ROOM_H, Y, tall, make } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, rail, insulator, pylon, wire, plate, gate, monitor } from "./circuit.mjs";
export const W = 3000, DECKS = [[0, 560], [740, 1100], [1280, 1500]];         // in units, like the room

function walkway(c, x0, x1, seed, open = [true, true]) {                       // plates on top, a steel truss underneath
  const w = x1 - x0;
  c.rect(x0, F - 10, w, 34, (i, j) => { const gx = x0 + i, stud = (gx + (Math.floor(j / 8) % 2) * 8) % 16 < 5 && j % 8 > 2 && j % 8 < 5; if (gx % 96 < 2) return STEEL[1]; return tone(STEEL, 2.5 + j * 0.03 + (smooth(gx * 0.3, j * 3, 26, seed) - 0.5) * 2 + (stud ? 0.9 : 0) - (j < 3 ? 1.2 : 0) + dither(gx, j) * 0.5); }, { z: 5 });
  c.block(x0, F + 24, w, 16, STEEL, 3.8, { z: 16, edge: 3 }); c.block(x0, F + 118, w, 12, STEEL, 2.8, { z: 14, edge: 3 });
  for (let i = 0; i < w - 20; i += 78) { const a = x0 + i, b = Math.min(x1, a + 78); c.line(a, F + 40, b, F + 120, STEEL[3], 7, { z: 10 }); c.line(b, F + 40, a, F + 120, STEEL[2], 7, { z: 8 }); c.block(a - 4, F + 34, 9, 92, STEEL, 2.6, { z: 13, edge: 2 }); c.ball(a, F + 124, 6, STEEL, 4.4, { z: 20 }); }
  for (let k = 0; k < 3; k++) c.tube(x0, F + 66 + k * 9, x1, F + 66 + k * 9, 4, 4, k % 2 ? VIOLET : BLACK, 2.8, { z: 7, lx: 0 });
  for (const [e, x, s] of [[open[0], x0, 1], [open[1], x1, -1]]) if (e) { c.block(s > 0 ? x : x - 22, F - 12, 22, 58, STEEL, 3.6, { z: 22, edge: 4 }); for (let j = 0; j < 50; j++) for (let i = 0; i < 18; i++) c.dot(s > 0 ? x + 2 + i : x - 20 + i, F - 8 + j, (i + j) % 20 < 10 ? GOLD[3] : BLACK[1], 24);
    for (let k = 0; k < 4; k++) c.line(x, F + 62 + k * 9, x - s * (14 + noise(k, seed) * 26), F + 78 + k * 16, k % 2 ? VIOLET[3] : BLACK[3], 5, { z: 8 }); }             // torn cables
}
function stand(c, dx) {                                                        // where one gap's machine sits
  const X = (u) => (u + dx) * 2; c.block(X(342), Y(104), 282, 14, STEEL, 4.4, { z: 26, edge: 3 }); for (const u of [348, 474]) c.block(X(u), Y(104) + 14, 14, F - Y(104) - 14, STEEL, 2.6, { z: 16, edge: 2 }); c.block(X(352), F - 34, 240, 8, STEEL, 3, { z: 14, edge: 2 });
  for (const u of [262, 526]) c.tube(X(u), F, X(u), Y(312), 6, 5, STEEL, 3, { z: 10 }); insulator(c, X(262), Y(208) - 22, 4); c.block(X(258), Y(318), 548, 12, STEEL, 3.6, { z: 14, edge: 3 }); for (let u = 270; u < 524; u += 20) c.line(X(u), Y(318) + 12, X(u + 10), Y(300), STEEL[2], 4, { z: 7 }); c.block(X(262), Y(300), 530, 6, STEEL, 2.6, { z: 11, edge: 1 });
  c.block(X(506), Y(196), 56, 108, BLACK, 2.6, { z: 16, edge: 4 }); for (const u of [186, 148]) c.block(X(511), Y(u), 36, 12, GOLD, 3, { z: 24, edge: 2 }); c.block(X(479), Y(182), 48, 34, BLACK, 2.6, { z: 16, edge: 3 }); write(c, X(491), Y(178), "3 A", GOLD[5], 1, { centre: true, z: 20, glow: 0.7 }); write(c, X(491), Y(171), "FUSE", GOLD[5], 1, { centre: true, z: 20, glow: 0.7 });
  c.block(X(490), Y(136), 132, F - Y(136), STEEL, 2.8, { z: 24, edge: 6 }); c.disc(X(530), Y(98), 32, 32, (i, j, d) => tone(STEEL, 3.4 + (-i * 0.4 - j) / 32 * 1.4 + (d > 0.8 ? 1 : 0)), { z: 30 }); c.disc(X(530), Y(98), 20, 20, BLACK[1], { z: 22 }); for (let k = 0; k < 5; k++) c.rect(X(496), Y(126) + 12 + k * 18, 26, 6, BLACK[1], { z: 22 }); write(c, X(530), Y(74), "MOTOR 3 A", STEEL[6], 1, { centre: true, z: 30 });
}
const fuseBox = (c, x) => { c.block(x - 40, F - 46, 80, 46, R.red, 2.4, { z: 22, edge: 4 }); c.rect(x - 32, F - 44, 64, 10, INK, { z: 14 }); for (let k = 0; k < 6; k++) c.tube(x - 27 + k * 11, F - 52, x - 27 + k * 11, F - 38, 4, 4, k % 3 ? GLASS : GOLD, 3.6, { z: 20 }); c.block(x - 40, F - 32, 80, 32, R.red, 3, { z: 26, edge: 3 }); write(c, x, F - 22, "FUSES", R.paper[3], 2, { centre: true, z: 28 }); };
export function room() {
  tall(800); const c = new Canvas(W, ROOM_H);
  // the wall the player came out of, and the wall they are going to
  board(c, 0, 0, 190, F, { seed: 81, base: 1.3, ramp: VIOLET, live: 0.1 }); post(c, 168, 0, 30, F); lip(c, -4, F - 330, 210, 18, STEEL, 3.6); gate(c, 94, "DARK DOOR");
  board(c, 2690, 0, 310, F, { seed: 91, base: 1.6, live: 0.3 }); post(c, 2680, 0, 34, F); post(c, 2970, 0, 30, F); lip(c, 2664, 150, 340, 20, STEEL, 3.8); lip(c, 2664, 330, 340, 14, STEEL, 3.4); monitor(c, 2744, 190, 128, 84); gate(c, 2910, null); plate(c, 2830, F - 262, "EXCHANGE", { w: 190 });
  walkway(c, 0, 1120, 4, [false, true]); walkway(c, 1480, 2200, 7); walkway(c, 2560, 3000, 9, [true, false]);
  pylon(c, 400, 210, [0]); pylon(c, 2620, 170, [0]); wire(c, 190, 170, 334, 258, 20, BLACK, 6); wire(c, 466, 258, 1110, 330, 70, VIOLET, 6); wire(c, 2686, 222, 2990, 190, 14, BLACK, 6);
  rail(c, 204, 470); rail(c, 1490, 1560); rail(c, 2576, 2690);
  stand(c, 0); stand(c, 540); fuseBox(c, 456); fuseBox(c, 1540);
  c.block(300, F - 30, 70, 30, R.wood, 2.4, { z: 20, edge: 3 }); c.poly([[334, F - 30], [360, F - 30], [361, F - 38], [348, F - 44], [346, F - 62], [330, F - 62]], (i, j) => tone(R.wood, 3 - (j - F + 62) / 20), { z: 22 }); c.rect(330, F - 32, 32, 4, INK, { z: 22 });      // one boot, on its box
  c.block(238, F - 236, 116, 62, GOLD, 3, { z: 18, edge: 4 }); write(c, 296, F - 226, "DANGER", R.red[1], 2, { centre: true, z: 20 }); write(c, 296, F - 206, "HIGH VOLTAGE", R.dark[1], 1, { centre: true, z: 20 }); write(c, 300, F - 193, "VERY", hex("2a55c8"), 1, { centre: true, z: 20 });
  c.block(2590, F - 50, 96, 50, R.wood, 2.4, { z: 20, edge: 4 }); for (let k = 0; k < 8; k++) c.tube(2602 + k * 10, F - 58, 2604 + k * 10, F - 44, 4, 4, BLACK, 2 + (k % 3), { z: 18 }); c.rect(2604, F - 34, 68, 22, R.paper[3], { z: 24 }); write(c, 2638, F - 28, "OOPS", R.red[1], 1, { centre: true, z: 25 });
  return c;
}
// One span of the bridge, hinged at its left end.
export const span = () => make(372, 44, (c) => {
  c.rect(0, 4, 372, 14, (i, j) => tone(STEEL, 3.4 + (i % 46 < 2 ? -1.6 : 0) - j * 0.06 + dither(i, j) * 0.5), { z: 12 }); c.block(0, 0, 372, 6, STEEL, 5, { z: 18, edge: 1 }); c.block(0, 32, 372, 8, STEEL, 3, { z: 12, edge: 2 });
  for (let i = 0; i < 360; i += 40) { c.line(i, 18, i + 20, 34, STEEL[3], 5, { z: 9 }); c.line(i + 20, 34, i + 40, 18, STEEL[2], 5, { z: 8 }); } for (let i = 340; i < 372; i++) for (let j = 6; j < 18; j++) c.dot(i, j, (i + j) % 16 < 8 ? GOLD[3] : BLACK[1], 14); c.disc(8, 20, 13, 13, (i, j, d) => tone(GOLD, 3.6 - (i + j) / 13 - (d < 0.4 ? 1.6 : 0)), { z: 24 });
});
export const fuse = (state) => make(28, 78, (c) => {
  c.rect(5, 12, 18, 54, (i, j) => (state === "burnt" ? mix(hex("1a1420"), hex("46384c"), noise(i >> 1, j >> 2, 3)) : mix(hex("4f58b8"), hex("aeb6ff"), clamp(1 - Math.abs(i - 6) / 9))), { z: 14, a: state === "burnt" ? 1 : 0.75, round: 3 });
  if (state === "burnt") { c.line(14, 12, 13, 28, BLACK[3], 2, { z: 18 }); c.line(14, 66, 15, 50, BLACK[3], 2, { z: 18 }); } else for (let j = 12; j < 66; j++) c.rect(13 + Math.sin(j * 0.5) * 2, j, 2, 1, GOLD[4], { z: 18 });
  for (const y of [0, 62]) c.block(2, y, 24, 14, GOLD, 3.2, { z: 20, edge: 2 }); c.outline(INK);
});
export const fuseGlow = () => make(28, 78, (c) => { for (let j = 12; j < 66; j++) { const x = 14 + Math.sin(j * 0.5) * 2; for (let i = 0; i < 28; i++) { const k = clamp(1 - Math.abs(i - x) / 11) ** 2; if (k > 0.03) c.dot(i, j, [255 * k, 150 * k, 60 * k]); } } });
export function all() {
  const r = room(), cut = (a, b) => make((b - a) * 2, ROOM_H, (c) => c.paste(r, -a * 2, 0));
  return { bridge_near: cut(...DECKS[0]), bridge_mid: cut(...DECKS[1]), bridge_far: cut(...DECKS[2]), bridge_span: span(), fuse_new: fuse("new"), fuse_burnt: fuse("burnt"), fuse_glow: fuseGlow() };
}
