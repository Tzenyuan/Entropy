// The working electrical parts of Chapter 3: lamps, supplies, the big wire
// coil, cable ends and Suri's Multimeter. Several rooms share them.
import { Canvas, hex, mix, tone, clamp, dither, noise } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";
import { write } from "./letters.mjs";
import { GOLD, make } from "./aether.mjs";
import { STEEL, VIOLET, GLASS, BLACK } from "./circuit.mjs";

const WARM = [hex("fff8dc"), hex("ffd884"), hex("e8903c")];
const COPPER = ["4a1f1a", "7c3a26", "b5613a", "e08e55", "ffc592", "ffe9cf"].map(hex);
export function terminal(c, x, y, word) {                                      // a brass post that a cable clips on to
  c.block(x - 7, y + 4, 14, 14, BLACK, 3, { z: 16, edge: 2 }); c.tube(x, y - 7, x, y + 6, 4, 4, GOLD, 3.4, { z: 20 }); c.ball(x, y - 7, 6, GOLD, 4, { z: 26 });
  if (word) write(c, x, y + 22, word, GOLD[5], 1, { centre: true, z: 18, glow: 0.5 });
}
// A lamp on a stand. Its two posts are 28 pixels each side of the middle and
// 76 above the floor, and the bulb is at 132.
const LW = 104, LH = 176;
export const lamp = (full = true) => make(LW, LH, (c) => {
  const x = LW / 2, f = LH; c.block(x - 38, f - 12, 76, 12, STEEL, 3.6, { z: 20, edge: 3 }); c.block(x - 24, f - 22, 48, 12, STEEL, 2.8, { z: 17, edge: 2 });
  c.tube(x, f - 22, x, f - 104, 6, 5, STEEL, 3, { z: 12 }); c.block(x - 34, f - 68, 68, 14, VIOLET, 2.4, { z: 18, edge: 3 }); for (const s of [-28, 28]) terminal(c, x + s, f - 76);
  c.block(x - 14, f - 108, 28, 12, GOLD, 2.6, { z: 20, edge: 2 }); c.block(x - 11, f - 116, 22, 9, GOLD, 3.4, { z: 18, edge: 2 });
  if (!full) { c.rect(x - 9, f - 116, 18, 6, BLACK[0], { z: 14 }); return; }                                   // an empty socket
  c.disc(x, f - 136, 25, 27, (i, j, d) => (d > 0.86 ? GLASS[3] : mix(hex("241a58"), hex("0f0c34"), clamp(d * 0.8 + j / 90))), { z: 16 }); c.disc(x - 9, f - 146, 5, 8, GLASS[4], { z: 22, a: 0.7 });
  c.line(x - 8, f - 118, x - 9, f - 136, STEEL[4], 2, { z: 18 }); c.line(x + 8, f - 118, x + 9, f - 136, STEEL[4], 2, { z: 18 }); for (let k = -8; k < 8; k++) c.rect(x + k, f - 138 + Math.sin(k * 1.6) * 3, 2, 2, GOLD[2], { z: 18 });
  for (const s of [-1, 1]) c.line(x + s * 25, f - 112, x + s * 27, f - 150, STEEL[4], 2, { z: 26 }); c.poly([[x - 32, f - 156], [x + 32, f - 156], [x + 14, f - 172], [x - 14, f - 172]], (i, j, u) => tone(STEEL, 4.6 - u * 2.4), { z: 24 });
});
// A lamp bulb on its own, to carry and to swap.
export const bulb = () => make(54, 76, (c) => {
  c.disc(27, 28, 25, 27, (i, j, d) => (d > 0.86 ? GLASS[3] : mix(hex("3a2c86"), hex("1a1550"), clamp(d * 0.8 + j / 90))), { z: 16 }); c.disc(18, 18, 5, 8, GLASS[4], { z: 22, a: 0.7 });
  c.line(19, 48, 18, 28, STEEL[4], 2, { z: 18 }); c.line(35, 48, 36, 28, STEEL[4], 2, { z: 18 }); for (let k = -8; k < 8; k++) c.rect(27 + k, 26 + Math.sin(k * 1.6) * 3, 2, 2, GOLD[3], { z: 18 }); c.block(16, 52, 22, 20, GOLD, 3.2, { z: 20, edge: 2 }); for (const y of [57, 63]) c.rect(16, y, 22, 2, GOLD[1], { z: 16 }); c.outline(INK);
});
export const lampLight = () => make(54, 58, (c) => { c.disc(27, 29, 25, 27, (i, j, d) => mix(WARM[0], d < 0.5 ? WARM[1] : WARM[2], d), { glow: 1 }); for (let k = -8; k < 8; k++) c.rect(27 + k, 28 + Math.sin(k * 1.6) * 3, 2, 3, [255, 255, 255], { glow: 1 }); });
// The supply: two posts, a dial's worth of screen, and jars of stored push.
export const supply = () => make(150, 130, (c) => {
  c.block(4, 34, 142, 90, STEEL, 2.6, { z: 20, edge: 5 }); c.block(0, 116, 150, 14, STEEL, 3.6, { z: 24, edge: 3 }); c.block(10, 26, 130, 14, STEEL, 4, { z: 22, edge: 3 });
  c.block(34, 50, 82, 34, BLACK, 2, { z: 14, edge: 3 }); c.rect(38, 54, 74, 26, hex("0c1244"), { z: 10, glow: 0.4 }); write(c, 75, 94, "SUPPLY", STEEL[5], 1, { centre: true, z: 22 });
  for (const x of [14, 124]) for (let k = 0; k < 4; k++) c.rect(x, 54 + k * 9, 12, 4, BLACK[1], { z: 14 }); terminal(c, 31, 12); terminal(c, 119, 12); write(c, 51, 14, "+", R.red[4], 2, { glow: 0.6 }); write(c, 91, 14, "-", hex("9dbbff"), 2, { glow: 0.6 });
});
export const plug = () => make(30, 24, (c) => { c.block(2, 8, 18, 10, R.red, 3, { z: 14, edge: 2, round: 3 }); c.block(18, 5, 10, 6, GOLD, 4, { z: 16, edge: 1 }); c.block(18, 15, 10, 6, GOLD, 3, { z: 14, edge: 1 }); c.outline(INK); });
export const postLight = () => make(40, 40, (c) => c.disc(20, 20, 20, 20, (i, j, d) => { const k = (1 - d) ** 2; return k > 0.03 ? [230 * k, 246 * k, 255 * k] : null; }));
export const beam = () => make(520, 150, (c) => c.poly([[0, 71], [520, 0], [520, 150], [0, 79]], (i, j) => { const w = 4 + i * 0.137, k = clamp(1 - Math.abs(j - 75) / w) ** 1.3 * (1 - i / 520) ** 1.2; return [255 * k, 236 * k, 190 * k]; }));
// Suri's Multimeter: a dial for the needle, and a small window for the number.
export const multi = () => make(72, 100, (c) => {
  c.block(2, 2, 68, 94, R.red, 2.4, { z: 22, edge: 5, round: 8 }); c.block(8, 8, 56, 82, BLACK, 2.6, { z: 24, edge: 3, round: 5 });
  c.disc(36, 38, 25, 25, (i, j, d) => (d > 0.9 ? GOLD[3] : mix(hex("fff4d6"), hex("d9c79a"), clamp(d * 0.7 + j / 60))), { z: 20, glow: 0.35 });
  for (let k = 0; k <= 12; k++) { const a = (k / 12 - 0.5) * 1.5 * Math.PI, big = k % 3 === 0; c.line(36 + Math.sin(a) * (big ? 16 : 19), 38 - Math.cos(a) * (big ? 16 : 19), 36 + Math.sin(a) * 22, 38 - Math.cos(a) * 22, INK, big ? 2 : 1, { z: 20 }); }
  c.rect(13, 67, 46, 18, hex("0d2430"), { z: 18, glow: 0.4 }); for (const x of [22, 50]) c.disc(x, 94, 5, 4, x < 30 ? R.red[4] : hex("6f7cff"), { z: 26 }); c.outline(INK);
});
export const multiHand = () => make(8, 44, (c) => { c.poly([[3, 22], [5, 22], [4.6, 2], [3.4, 2]], R.red[2], { z: 10 }); c.ball(4, 22, 3.4, BLACK, 3, { z: 14 }); });
export const clip = (r) => make(22, 26, (c) => { c.poly([[3, 2], [10, 2], [11, 14], [8, 24], [4, 14]], (i) => tone(r, 4 - i / 6), { z: 12 }); c.poly([[12, 2], [19, 2], [18, 14], [14, 24], [11, 14]], (i) => tone(r, 5 - i / 6), { z: 12 }); c.line(8, 16, 11, 25, STEEL[6], 2, { z: 14 }); c.line(14, 16, 12, 25, STEEL[5], 2, { z: 14 }); c.outline(INK); });
// The coil: a clay core on a stand, one picture for each turn of wire, and the slider.
export const coilFrame = () => make(214, 100, (c) => {
  c.block(6, 88, 202, 12, STEEL, 3.6, { z: 20, edge: 3 }); c.tube(18, 48, 196, 48, 17, 17, R.wall, 2.2, { z: 6, lx: 0 });
  for (const x of [4, 188]) { c.block(x, 18, 22, 74, STEEL, 2.8, { z: 22, edge: 4 }); terminal(c, x + 11, 48); } c.tube(14, 8, 200, 8, 3, 3, GOLD, 3.2, { z: 14, lx: 0 }); for (const x of [8, 192]) c.block(x, 0, 14, 22, GOLD, 2.6, { z: 20, edge: 2 });
});
export const coilTurn = () => make(18, 52, (c) => { for (let k = -26; k < 26; k++) { const x = 9 + Math.sin(k / 26 * 1.5) * -3.4; for (let i = -4; i < 4; i++) c.dot(x + i, 26 + k, tone(COPPER, 3.4 - i * 0.5 - (Math.abs(k) / 26) ** 2 * 2.4 - (k > 0 ? 0.6 : 0)), 14 + 6 * Math.sqrt(1 - (k / 26) ** 2) - Math.abs(i)); } });
export const coilSlide = () => make(34, 50, (c) => { c.block(4, 0, 26, 16, GOLD, 3.2, { z: 26, edge: 3 }); c.rect(8, 6, 18, 3, GOLD[1], { z: 22 }); c.poly([[13, 16], [21, 16], [19, 40], [17, 48], [15, 40]], (i, j) => tone(GOLD, 4.4 - (i - 13) / 4), { z: 22 }); c.outline(INK); });
export const bag = (open) => make(84, 92, (c) => {
  c.line(18, 40, 30, 4, R.wood[3], 4, { z: 10 }); c.line(66, 40, 54, 4, R.wood[2], 4, { z: 10 }); c.line(30, 4, 54, 4, R.wood[3], 4, { z: 10 }); c.block(36, 0, 12, 8, STEEL, 4, { z: 14, edge: 2 });
  c.block(6, 34, 72, 56, R.wood, 2.8, { z: 18, edge: 5, round: 8 }); c.block(16, 58, 52, 26, R.wood, 3.4, { z: 22, edge: 3, round: 4 }); write(c, 42, 67, "S.L.", R.paper[3], 1, { centre: true, z: 24 });
  if (open) { c.rect(12, 32, 60, 12, R.wood[0], { z: 12 }); c.poly([[8, 32], [76, 32], [70, 18], [14, 18]], (i, j) => tone(R.wood, 2 - (j - 18) / 20), { z: 10 }); for (const [x, r] of [[24, STEEL], [60, R.green]]) c.tube(x, 36, x + 3, 20, 3, 3, r, 3.6, { z: 14 }); }
  else { c.block(4, 32, 76, 24, R.wood, 3.8, { z: 26, edge: 3, round: 6 }); c.block(36, 48, 12, 12, GOLD, 3, { z: 30, edge: 2 }); }
  c.outline(INK);
});
export function all() {
  return { lamp3: lamp(), lamp3_empty: lamp(false), bulb: bulb(), lamp3_light: lampLight(), supply: supply(), plug: plug(), post_light: postLight(), beacon_beam: beam(), multi: multi(), multi_hand: multiHand(), clip_red: clip(R.red), clip_blue: clip(VIOLET), coil_frame: coilFrame(), coil_turn: coilTurn(), coil_slide: coilSlide(), bag: bag(false), bag_open: bag(true) };
}
