// The Signal Tower: hollow, tall, and full of cable. The walkways cross in
// front of a big cut-away mast that leads up to the beacon.
import { Canvas, hex, mix, tone, noise, clamp, dither } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, F, ROOM_H, Y, tall, make } from "./aether.mjs";
import { STEEL, VIOLET, TRACE, GLASS, BLACK, board, chip, lip, post, deck, insulator, wire, plate, gate, monitor } from "./circuit.mjs";
export const W = 1960, H = 1320;
export const LEDGES = [[400, 530, 112], [560, 650, 160], [690, 850, 208], [872, 966, 256], [756, 828, 304], [644, 728, 344], [524, 606, 396], [400, 490, 448], [652, 824, 450]];

function spool(c, x, y, r, wound) {                                            // a drum of cable, on its side
  c.disc(x, y, r, r, (i, j, d) => tone(STEEL, 3 + (-i * 0.4 - j) / r * 1.6 + (d > 0.9 ? 1 : 0)), { z: 18 }); c.disc(x, y, r * 0.78, r * 0.78, (i, j, d) => tone(wound, 2.4 + (Math.floor(d * 9) % 2 ? 1 : 0) - j / r), { z: 14 }); c.disc(x, y, r * 0.3, r * 0.3, (i, j) => tone(STEEL, 3 - j / r * 3), { z: 20 }); c.disc(x, y, r * 0.12, r * 0.12, INK, { z: 8 });
}
function platform(c, x0, x1, u) {
  const x = x0 * 2, w = (x1 - x0) * 2, y = Y(u); lip(c, x, y, w, 16, STEEL, 4); c.rect(x + 4, y + 16, w - 8, 6, (i, j) => ((i + j) % 24 < 12 ? GOLD[2] : BLACK[1]), { z: 12 });
  for (const s of [x + 10, x + w - 20]) { c.block(s, y + 20, 10, 34, STEEL, 2.4, { z: 14, edge: 2 }); c.line(s + 5, y + 54, s < x + w / 2 ? s + 34 : s - 24, y + 22, STEEL[3], 4, { z: 10 }); }
}
function dish(c, x, y, r) {                                                    // a big listening dish that nobody answers
  c.tube(x, y + 20, x + 20, y + 110, 9, 13, STEEL, 2.6, { z: 10 }); c.poly([[x - r, y - r * 0.62], [x + r * 0.62, y + r], [x + r * 0.2, y + r * 0.86], [x - r * 0.3, y + r * 0.42], [x - r * 0.86, y - r * 0.2]], (i, j) => tone(STEEL, 3.6 - (i - x + j - y) / r * 1.2), { z: 18 });
  c.line(x - r, y - r * 0.62, x + r * 0.62, y + r, STEEL[6], 4, { z: 24 }); c.line(x - 14, y + 14, x + r * 0.6, y - r * 0.5, STEEL[4], 4, { z: 26 }); c.ball(x + r * 0.6, y - r * 0.5, 9, R.red, 3, { z: 30, glow: 0.5 });
}
export function room() {
  tall(H); const c = new Canvas(W, H);
  board(c, 0, 0, W, F, { seed: 31, base: 1.35, live: 0.2, sparse: 15000, ph: 170 });
  // the tall windows, open to the storm
  for (const [x, y, w, h] of [[250, 170, 190, 330], [1180, 80, 260, 190], [1560, 230, 230, 330], [120, 640, 150, 300]]) {
    c.block(x - 16, y - 16, w + 32, h + 32, STEEL, 2.6, { z: 16, edge: 5 }); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (y + j) * W + x + i; c.a[k] = 0; }
    for (let i = 1; i < 3; i++) c.block(x + w * i / 3 - 4, y, 8, h, STEEL, 3, { z: 14, edge: 2 }); c.block(x, y + h * 0.5 - 4, w, 8, STEEL, 3, { z: 14, edge: 2 }); lip(c, x - 24, y + h + 10, w + 48, 14, STEEL, 4);
  }
  // the mast: two legs and cross braces, right up through the roof
  for (const x of [610, 1010]) { c.block(x, 0, 30, F, STEEL, 2.8, { z: 13, edge: 5 }); for (let y = 24; y < F; y += 52) c.ball(x + 15, y, 4, STEEL, 5, { z: 18 }); }
  for (let y = 0; y < F - 40; y += 190) { c.line(640, y, 1010, y + 180, STEEL[2], 8, { z: 8 }); c.line(1010, y, 640, y + 180, STEEL[1], 8, { z: 7 }); c.block(630, y + 176, 390, 14, STEEL, 2.6, { z: 11, edge: 3 }); }
  for (let k = 0; k < 5; k++) c.tube(780 + k * 22, 0, 780 + k * 22, F, 7, 7, k % 2 ? VIOLET : BLACK, 2.4, { z: 9 }); for (let y = 60; y < F; y += 150) c.block(768, y, 122, 16, BLACK, 3, { z: 18, edge: 3 });
  // the beacon's room at the top
  c.block(1290, Y(560), 380, 26, STEEL, 3, { z: 14, edge: 4 }); for (const x of [1300, 1640]) insulator(c, x, Y(560) + 32, 6); plate(c, 1460, Y(572), "BEACON 1", { w: 170 });
  for (const [a, b, u] of LEDGES) platform(c, a, b, u);
  // drums of cable, Suri's bench and kettle, a sign, a dish
  spool(c, 150, F - 58, 58, VIOLET); spool(c, 262, F - 42, 42, R.red); spool(c, 190, F - 146, 40, STEEL); spool(c, 1180, F - 52, 52, VIOLET); spool(c, 1290, F - 38, 38, BLACK); spool(c, 1236, F - 122, 34, R.brass);
  spool(c, 896, Y(450) - 34, 34, VIOLET); spool(c, 960, Y(450) - 26, 26, R.red);
  c.block(1400, F - 78, 200, 12, STEEL, 4.4, { z: 24, edge: 3 }); for (const x of [1410, 1578]) c.block(x, F - 66, 12, 66, STEEL, 2.6, { z: 16, edge: 2 }); c.block(1420, F - 44, 160, 8, STEEL, 3, { z: 14, edge: 2 });
  c.block(1424, F - 112, 40, 34, STEEL, 4, { z: 28, edge: 3, round: 10 }); c.line(1462, F - 102, 1478, F - 112, STEEL[5], 5, { z: 26 }); c.disc(1444, F - 116, 12, 4, STEEL[5], { z: 30 }); c.line(1424, F - 90, 1360, F - 200, R.red[3], 3, { z: 12 }); c.line(1360, F - 200, 1360, F - 420, R.red[2], 3, { z: 12 });  // the kettle's own wire
  c.block(1500, F - 100, 18, 22, R.cloth, 3, { z: 28, edge: 2 }); c.block(1536, F - 90, 48, 12, R.paper, 3, { z: 26, edge: 2 }); for (let k = 0; k < 3; k++) c.rect(1540, F - 98 - k * 7, 40, 6, tone([R.green, R.brass, R.cloth][k], 3), { z: 25 });
  c.block(1712, F - 190, 60, 10, STEEL, 3.6, { z: 18, edge: 2 }); c.ball(1736, F - 176, 5, GOLD, 4, { z: 24 });     // the hook where the bag hangs
  c.block(652, F - 372, 200, 92, R.paper, 2.6, { z: 16, edge: 4 }); ["PLEASE", "DO NOT CLIMB", "THE TOWER"].forEach((t, i) => write(c, 752, F - 360 + i * 25, t, i === 1 ? R.red[2] : R.dark[1], 2, { centre: true, z: 16 }));
  dish(c, 420, Y(448) - 200, 104);
  monitor(c, 300, F - 340, 300, 172); monitor(c, 1130, Y(208) - 150, 128, 84);
  chip(c, 1290, F - 320, 150, 70, "RELAY"); chip(c, 1840, F - 520, 90, 60, "UP");
  gate(c, 94, "THE RIM"); gate(c, 1900, null); plate(c, 1846, F - 250, "ENGINE", { w: 150, k: 2 });
  for (const x of [0, W - 26]) post(c, x, 0, 26, F);
  deck(c, 0, W, 14);
  return c;
}
export function all() {
  const r = room(), cut = (x, y) => make(W / 2, H / 2, (c) => c.paste(r, -x, -y));
  return { tower_up_left: cut(0, 0), tower_up_right: cut(W / 2, 0), tower_low_left: cut(0, H / 2), tower_low_right: cut(W / 2, H / 2) };
}
