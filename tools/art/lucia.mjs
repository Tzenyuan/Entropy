// Six chalk drawings by Lucia, Tomas's daughter. Drawn the way a child draws:
// big heads, simple suns, and everybody smiling.
import { hex, noise, smooth, dither, mix } from "./canvas.mjs";
import { INK, R } from "./parts.mjs";
import { make, pen, hoop, CHALK as K } from "./aether.mjs";
const W = 120, H = 90, card = [hex("4a4468"), hex("5a5278")];

function paper(c, seed) {
  c.poly([[3, 4], [W - 4, 2], [W - 2, H - 5], [5, H - 2]], (x, y) => mix(card[0], card[1], smooth(x, y, 18, seed) + dither(x, y) * 0.2), { z: 5 });
  for (const [x, y] of [[8, 7], [W - 9, 6]]) c.ball(x, y, 3, R.red, 3, { z: 12 });
}
const sun = (c, x, y, r) => { hoop(c, x, y, r, K.yellow); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; pen(c, [[x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3)], [x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7)]], K.yellow); } };
function face(c, x, y, r, col, asleep) {
  hoop(c, x, y, r, col); for (const s of [-1, 1]) { if (asleep) pen(c, [[x + s * r * 0.4 - 2, y - r * 0.1], [x + s * r * 0.4, y + 1], [x + s * r * 0.4 + 3, y - r * 0.1]], col, 1); else c.rect(x + s * r * 0.36 - 1, y - r * 0.3, 2, 3, col); }
  pen(c, [[x - r * 0.45, y + r * 0.25], [x, y + r * 0.6], [x + r * 0.45, y + r * 0.25]], col, 1);
}
function man(c, x, y, k, col, arms) { face(c, x, y - 20 * k, 8 * k, col); pen(c, [[x - 7 * k, y - 24 * k], [x - 8 * k, y - 29 * k], [x + 8 * k, y - 29 * k], [x + 7 * k, y - 24 * k]], K.yellow); pen(c, [[x, y - 12 * k], [x, y + 6 * k], [x - 6 * k, y + 18 * k]], col); pen(c, [[x, y + 6 * k], [x + 6 * k, y + 18 * k]], col); for (const [i, j] of arms) pen(c, [[x, y - 6 * k], [x + i * k, y + j * k]], col); }
const ground = (c) => pen(c, [[8, 78], [40, 76], [80, 79], [W - 8, 76]], K.green);

// Where there is no wall to pin one to, it stands on her little easel.
export const easel = () => make(100, 150, (c) => { for (const [a, b] of [[20, 4], [80, 96]]) c.tube(50 + (a - 50) * 0.3, 4, b, 146, 3.4, 3.4, R.wood, 3.4, { z: 8 }); c.tube(50, 6, 50, 138, 3, 3, R.wood, 1.6, { z: 4 }); c.block(8, 92, 84, 8, R.wood, 4, { z: 16, edge: 2 }); for (const [x, col] of [[20, K.pink], [32, K.yellow], [70, K.blue]]) c.rect(x, 88, 9, 4, col, { z: 18 }); c.outline(INK); });
export const drawing = (n) => make(W, H, (c) => {
  paper(c, n);
  if (n === 1) {                                                             // smiling houses
    ground(c); sun(c, 100, 20, 7); [[14, 40, K.red], [48, 32, K.blue], [82, 44, K.pink]].forEach(([x, y, col]) => { pen(c, [[x, 76], [x, y], [x + 24, y], [x + 24, 76]], col); pen(c, [[x - 3, y], [x + 12, y - 13], [x + 27, y]], K.yellow); for (const i of [7, 17]) c.rect(x + i - 1, y + 9, 3, 4, K.white); pen(c, [[x + 5, y + 20], [x + 12, y + 25], [x + 19, y + 20]], K.white); });
  } else if (n === 2) {                                                      // the cart, Papa and a sandwich
    pen(c, [[10, 26], [48, 66], [110, 68]], K.green); hoop(c, 32, 45, 4, K.white); hoop(c, 42, 56, 4, K.white); pen(c, [[24, 36], [36, 26], [52, 44], [40, 54]], K.blue); c.rect(35, 36, 2, 3, K.white); c.rect(41, 42, 2, 3, K.white); pen(c, [[32, 42], [35, 47], [39, 48]], K.white, 1);
    man(c, 84, 46, 0.95, K.pink, [[-14, -16], [16, -18]]); pen(c, [[96, 30], [112, 26], [110, 18], [96, 22], [96, 30]], K.yellow); pen(c, [[97, 26], [111, 22]], K.red); c.rect(101, 22, 2, 2, K.white); c.rect(107, 20, 2, 2, K.white);
  } else if (n === 3) {                                                      // Papa's heart
    ground(c); man(c, 26, 58, 0.95, K.blue, [[18, -8], [-12, 4]]); const pts = []; for (let k = 0; k <= 20; k++) { const a = k / 20 * 6.283, s = Math.sin(a); pts.push([80 + 1.7 * 16 * s ** 3, 42 - 1.55 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]); } pen(c, pts, K.red, 3); hoop(c, 80, 38, 7, K.yellow); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; pen(c, [[80 + Math.cos(a) * 9, 38 + Math.sin(a) * 9], [80 + Math.cos(a) * 14, 38 + Math.sin(a) * 14]], K.yellow, 1); }
  } else if (n === 4) {                                                      // soup
    pen(c, [[28, 46], [34, 68], [50, 74], [70, 74], [86, 68], [92, 46], [28, 46]], K.blue); pen(c, [[32, 52], [88, 52]], K.red, 3); for (const x of [44, 60, 76]) pen(c, [[x, 38], [x + 4, 32], [x - 2, 26], [x + 3, 19]], K.white); pen(c, [[92, 40], [106, 18]], K.yellow, 3); hoop(c, 108, 14, 5, K.yellow); hoop(c, 18, 24, 5, K.pink); hoop(c, 24, 66, 4, K.pink, 1);
  } else if (n === 5) {                                                      // one hand, every window
    man(c, 22, 54, 0.95, K.pink, [[16, -10], [-10, 6]]); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 68 + i * 16, y = 18 + j * 20; pen(c, [[x, y], [x + 9, y], [x + 9, y + 11], [x, y + 11], [x, y]], K.yellow); pen(c, [[37, 45], [x, y + 6]], [K.blue, K.green, K.white][j], 1); } ground(c);
  } else {                                                                   // tired lights
    ground(c); pen(c, [[58, 76], [58, 46]], K.blue, 3); face(c, 58, 32, 15, K.yellow, true); pen(c, [[42, 18], [58, 8], [74, 18]], K.blue); for (const [x, y, s] of [[82, 26, 5], [92, 18, 7], [104, 9, 9]]) pen(c, [[x, y], [x + s, y], [x, y + s], [x + s, y + s]], K.white); pen(c, [[14, 74], [14, 60], [22, 54], [30, 60], [30, 74]], K.pink);
  }
  c.outline(INK);
});
