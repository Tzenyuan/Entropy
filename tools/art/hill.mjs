// Hill Street: houses climbing a hillside, and the two rails in front of them.
import { Canvas, hex, tone, noise, smooth, dither } from "./canvas.mjs";
import { R, INK, plant } from "./parts.mjs";
import { write } from "./letters.mjs";
import { STONE, PLASTER, TEAL, IRON, GOLD, F, Y, ROOM_H, tall, raised, make, wall, ledge, person, peek, windowAt, street, railing, gate, sign, glowPipe } from "./aether.mjs";
import { house, houseDoor, flowers, awning } from "./street.mjs";
import { rail, trestle, heightMarks } from "./machines.mjs";
export const ROOM_W = 3552;
const SMALL = { foot: 290, y: 80, scale: 14, height: 5, track: 7.6, gap: 2.6 }, BIG = { foot: 816, y: 80, scale: 14, height: 24, track: 63, gap: 4 };

function terrace(c, x, w, lift, seed) {                                        // the hillside, held back by a stone wall
  wall(c, x, F - lift, w, lift, { seed, bw: 56, bh: 26, base: 1.7 }); ledge(c, x - 4, F - lift - 6, w + 8, 14, STONE, 4);
  for (let i = x + 20; i < x + w - 20; i += 46) if (noise(i, seed) > 0.45) for (let k = 0; k < 9; k++) c.ball(i + (noise(k, i) - 0.5) * 30, F - lift + 6 + noise(k, 2, i) * 34, 4, R.green, 1 + noise(k, 3, i) * 2, { z: 14 });
}
function steps(c, x, w, low, high) { const n = Math.round((high - low) / 12); for (let k = 0; k < n; k++) c.block(x + w - (k + 1) * w / n, F - low - (k + 1) * 12, (k + 1) * w / n, 12, STONE, 3 + (k % 2) * 0.4, { z: 8 + k * 0.2, edge: 2 }); }
const at = (k, pose, o) => (wx, wy, ww, wh, c) => pose && peek(c, wx, wy, ww, wh, (s) => person(s, ww * 0.3, wh * 1.42, k, pose, o));
function cottage(c, x, w, o) {                                                 // a narrow house with one window up and one down
  const top = F - (o.h || 330); house(c, x, w, top, { ramp: o.ramp, seed: o.seed, roof: o.roof, plaster: o.plaster ?? 0.62, base: 2.6 });
  houseDoor(c, x + (o.door ?? 56), o.colour, o.number);
  const wx = x + w - 112; windowAt(c, wx, F - 150, 74, 92, { lit: o.low ?? 0.5, curtain: o.curtain, behind: o.who && ((a, b, d, e) => at(1.36, ...o.who)(a, b, d, e, c)) }); flowers(c, wx - 6, F - 66, 86, o.seed);
  if ((o.h || 330) > 300) for (const [i, lit] of [[34, o.up ?? 0], [w - 104, o.up2 ?? 0.4]]) windowAt(c, x + i, F - (o.h || 330) + 26, 66, 60, { lit, down: 1 });
}
function stall(c, x) {                                                         // where Tomas Reyes eats free on Fridays
  for (const i of [0, 214]) c.tube(x + i, F - 6, x + i, F - 236, 4, 4, R.wood, 3, { z: 12 }); wall(c, x - 6, F - 122, 226, 122, { ramp: R.wood, bw: 226, bh: 22, base: 3, seed: 3 }); c.block(x - 14, F - 130, 242, 14, R.wood, 4.4, { z: 22, edge: 3 });
  c.rect(x + 6, F - 212, 202, 84, (i, j) => tone(R.rust, 1.2 + (j > 70 ? 0.8 : 0) + dither(i, j) * 0.4), { z: 3 }); c.block(x + 20, F - 176, 172, 6, R.wood, 3.4, { z: 10, edge: 1 }); for (let k = 0; k < 7; k++) c.block(x + 28 + k * 23, F - 194 + (k % 3) * 3, 14, 18 - (k % 3) * 3, [R.green, R.brass, R.red][k % 3], 3, { z: 12, edge: 2, round: 3 });
  for (const [i, k] of [[40, 1], [108, 1.15], [172, 1]]) { const bx = x + i, by = F - 134; for (const [j, r, base] of [[0, R.brass, 3.4], [-5, R.green, 3.4], [-8, R.red, 3], [-12, R.brass, 4]]) c.tube(bx - 14 * k, by + j, bx + 14 * k, by + j, 4, 4, r, base, { z: 24 }); c.line(bx, by - 26, bx, by - 14, R.wood[5], 2, { z: 28 }); c.ball(bx, by - 26, 2.6, R.green, 4, { z: 28 }); }
  awning(c, x - 4, F - 254, 222, R.brass, R.paper); sign(c, x + 107, F - 284, "SANDWICHES", { w: 176 }); c.block(x + 30, F - 100, 154, 62, R.board, 3, { z: 20, edge: 4 }); [["TOMAS REYES", 1], ["EATS FREE", 1], ["ON FRIDAYS", 1]].forEach(([w, k], i) => write(c, x + 107, F - 90 + i * 16, w, hex("fff3cf"), k, { centre: true, z: 22 }));
}
export function tower(c, x, w, seed) {                                                // a gate tower. The gate itself hangs in it, and moves
  wall(c, x - w / 2, F - 420, w, 420, { seed, bw: 44, bh: 24, base: 2.7 }); for (const s of [x - w / 2, x + w / 2 - 22]) c.block(s, F - 430, 22, 430, STONE, 3.4, { z: 14, edge: 4 });
  c.rect(x - 34, F - 268, 68, 268, (i, j) => tone(STONE, 0.4 + (i < 8 ? 0.8 : 0) + dither(i, j) * 0.4), { z: 1 }); for (const s of [x - 42, x + 33]) c.block(s, F - 270, 10, 270, IRON, 3.4, { z: 18, edge: 2 }); c.block(x - 46, F - 282, 92, 16, IRON, 4, { z: 20, edge: 3 });
  ledge(c, x - w / 2 - 10, F - 300, w + 20, 12); ledge(c, x - w / 2 - 10, F - 432, w + 20, 14); for (let i = x - w / 2; i < x + w / 2 - 10; i += 38) c.block(i, F - 460, 24, 30, STONE, 3.4, { z: 14, edge: 3 });
}
export function room() {
  tall(1000); const c = new Canvas(ROOM_W, ROOM_H);
  wall(c, 0, F - 560, 210, 560, { seed: 21, bw: 52, bh: 26, base: 2.4 }); c.block(182, F - 570, 30, 570, STONE, 3.2, { z: 16, edge: 4 }); ledge(c, -4, F - 300, 222, 16); ledge(c, -4, F - 572, 222, 16); windowAt(c, 62, F - 470, 64, 110, { lit: 0.4, down: 3 }); gate(c, 94, "LANTERN ST");
  // the hillside: higher and higher to the left
  terrace(c, 700, 240, 330, 5); terrace(c, 940, 250, 210, 8); terrace(c, 1190, 250, 100, 11); c.rect(212, F - 330, 488, 330, (i, j) => tone(STONE, 1.1 + (noise(Math.floor((i + (Math.floor(j / 26) % 2) * 28) / 56), Math.floor(j / 26), 4) - 0.5) * 1.1 + (j % 26 < 2 || (i + (Math.floor(j / 26) % 2) * 28) % 56 < 2 ? -0.8 : 0) + dither(i, j) * 0.5), { z: 3 }); ledge(c, 208, F - 336, 500, 14, STONE, 4);
  raised(330, () => { cottage(c, 236, 220, { ramp: TEAL, seed: 31, roof: R.rust, colour: R.brass, number: "2", h: 250, low: 0.6, curtain: R.cloth }); cottage(c, 470, 230, { ramp: PLASTER, seed: 32, roof: TEAL, colour: R.red, number: "4", h: 280, who: ["wave", { long: true }] }); cottage(c, 716, 214, { ramp: PLASTER, seed: 36, roof: R.cloth, colour: R.green, number: "6", h: 240, low: 0.2, curtain: R.red }); });
  raised(210, () => cottage(c, 950, 230, { ramp: TEAL, seed: 41, roof: R.rust, colour: R.cloth, number: "8", h: 260, who: ["read", { bun: true }] }));
  raised(100, () => cottage(c, 1204, 226, { ramp: PLASTER, seed: 44, roof: R.cloth, colour: R.brass, number: "10", h: 270, low: 0.7, who: ["hold", { cup: true, hat: true }] }));
  cottage(c, 1462, 230, { ramp: TEAL, seed: 47, roof: R.rust, colour: R.red, number: "12", h: 290, low: 0.3, curtain: R.brass });
  // the low wall at the back of the practice hill keeps the eye on the machine
  for (const x of [268, 610]) { c.block(x, F - 300, 14, 300, STONE, 2.8, { z: 12, edge: 3 }); } plant(c, 640, F, 1.1, 5);
  railing(c, 1692, 1852); stall(c, 1862); railing(c, 2092, 2300); tower(c, 2424, 236, 51);
  railing(c, 2542, 2760); cottage(c, 2770, 236, { ramp: PLASTER, seed: 61, roof: TEAL, colour: R.green, number: "14", h: 340, up: 0.5, who: ["reach", { skirt: true, bun: true }] }); railing(c, 3006, 3214); tower(c, 3320, 206, 54);
  wall(c, 3423, F - 560, 130, 560, { seed: 23, bw: 52, bh: 26, base: 2.6 }); ledge(c, 3410, F - 572, 150, 16); ledge(c, 3410, F - 300, 150, 14); gate(c, 3470, "YARD");
  street(c, 0, ROOM_W, 9);
  c.shade(944, 0, 700, F, (i, j) => (j < F - 2 * (816 - i / 2) - 20 ? 1 : 0.7)); trestle(c, BIG); rail(c, BIG); heightMarks(c, BIG, 5); trestle(c, SMALL); rail(c, SMALL); heightMarks(c, SMALL, 1);
  return c;
}
export function all() { const r = room(), cut = (x, w) => make(w, ROOM_H, (c) => c.paste(r, -x, 0)); return { hill_left: cut(0, 1776), hill_right: cut(1776, 1776) }; }
