// The hero's own sketches for Chapter 2, drawn by hand in the Journal.
import { Canvas, hex, noise } from "./canvas.mjs";
const PEN = hex("4b3550"), BLUE = hex("0e7f9e"), PURPLE = hex("8a3fb0"), RED = hex("c4472f"), FAINT = hex("b99f86");
const W = 330, H = 190;
function pen(c) {
  const line = (x0, y0, x1, y1, col = PEN, w = 2.4) => { let p = [x0, y0]; for (let k = 1; k <= 8; k++) { const q = [x0 + (x1 - x0) * k / 8 + noise(k, x0) * 2 - 1, y0 + (y1 - y0) * k / 8 + noise(k, y1) * 2 - 1]; c.line(...p, ...q, col, w); p = q; } };
  return {
    line, path: (points, col, w) => { for (let i = 1; i < points.length; i++) line(...points[i - 1], ...points[i], col, w); },
    box: (x, y, w, h, col = PEN, t = 2.4) => { line(x, y, x + w, y, col, t); line(x + w, y, x + w, y + h, col, t); line(x + w, y + h, x, y + h, col, t); line(x, y + h, x, y, col, t); },
    arrow: (x0, y0, x1, y1, col = BLUE, w = 3.6) => { line(x0, y0, x1, y1, col, w); const a = Math.atan2(y1 - y0, x1 - x0); for (const s of [2.6, -2.6]) line(x1, y1, x1 + Math.cos(a + s) * 13, y1 + Math.sin(a + s) * 13, col, w); },
    ring: (x, y, r, col = PEN, w = 2.4) => { for (let a = 0; a < 6.3; a += 0.4) c.line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a + 0.42) * r, y + Math.sin(a + 0.42) * r, col, w); },
    hatch: (x, y, w, h, col, gap = 8) => { for (let k = gap; k < w + h; k += gap) line(x + Math.min(k, w), y + Math.max(0, k - w), x + Math.max(0, k - h), y + Math.min(k, h), col, 1.4); },
  };
}
const sketch = (draw) => { const c = new Canvas(W, H); draw(pen(c), c); return c; };
const cell = (p, x, y) => { p.line(x - 18, y - 10, x + 18, y - 10, PEN, 3); p.line(x - 9, y + 10, x + 9, y + 10, PEN, 5); };
const lampOf = (p, x, y) => { p.ring(x, y, 16); p.line(x - 10, y - 10, x + 10, y + 10, PEN, 1.8); p.line(x + 10, y - 10, x - 10, y + 10, PEN, 1.8); };
const coilOf = (p, x, y, n) => { for (let k = 0; k < n; k++) p.path([[x + k * 14, y + 18], [x + 7 + k * 14, y - 18], [x + 14 + k * 14, y + 18]], hex("a5562f"), 2.4); };
const cart = (p, x, y) => { p.path([[x - 16, y - 20], [x + 16, y - 20], [x + 11, y - 6], [x - 11, y - 6], [x - 16, y - 20]]); p.ring(x - 7, y - 3, 3); p.ring(x + 7, y - 3, 3); };
export const all = () => ({
  ui_hillSketch: sketch((p) => { p.path([[56, 40], [96, 80], [136, 122], [160, 142], [188, 152], [322, 152]], PEN, 3.4); p.path([[56, 40], [30, 40]], PEN, 3.4); cart(p, 42, 38); cart(p, 224, 150); p.arrow(18, 150, 18, 44, PURPLE); p.arrow(250, 134, 312, 134); }),
  ui_ballSketch: sketch((p) => { p.ring(26, 52, 11); p.arrow(44, 52, 82, 52); p.box(206, 34, 34, 34, PURPLE); p.hatch(206, 34, 34, 34, PURPLE); p.ring(26, 134, 11); p.arrow(44, 134, 122, 134); for (const [x, y] of [[206, 98], [244, 98], [206, 136], [244, 136]]) { p.box(x, y, 34, 34, PURPLE); p.hatch(x, y, 34, 34, PURPLE); } }),
  ui_springSketch: sketch((p, c) => { p.arrow(40, 164, 40, 14, PEN, 2.4); p.arrow(40, 164, 312, 164, PEN, 2.4); for (let x = 56; x < 250; x += 12) p.line(x, 162, x, 164 - (x - 40) * 0.6, PURPLE, 1.6); p.line(40, 164, 252, 36, BLUE, 3.6); p.line(252, 36, 252, 164, PURPLE, 2.4); for (let y = 100; y < 162; y += 9) c.line(146, y, 146, y + 3, FAINT, 1.6); }),
  ui_heatSketch: sketch((p) => { p.box(14, 34, 300, 34); p.hatch(14, 34, 300, 34, BLUE, 9); p.box(14, 118, 300, 34); p.hatch(14, 118, 176, 34, BLUE, 9); p.line(190, 118, 190, 152); p.hatch(190, 118, 124, 34, RED, 5); for (const x of [212, 244, 276]) p.path([[x, 110], [x + 5, 103], [x - 2, 97], [x + 4, 90]], RED, 2); }),
  // to scale: 200 + 250 in, and 200 + 250 out
  ui_sumSketch: sketch((p) => { p.box(52, 96, 76, 66); p.hatch(52, 96, 76, 66, BLUE, 9); p.box(52, 14, 76, 82); p.hatch(52, 14, 76, 82, PURPLE, 9); p.arrow(146, 92, 186, 92, PEN); p.box(204, 14, 76, 66); p.hatch(204, 14, 76, 66, RED, 5); p.box(204, 80, 76, 82); p.hatch(204, 80, 76, 82, BLUE, 9); }),
  // Chapter 3. A cell is two lines, a lamp is a ring with a cross in it.
  ui_wireSketch: sketch((p) => { cell(p, 36, 96); p.path([[36, 84], [36, 28], [96, 28]]); lampOf(p, 112, 28); p.path([[128, 28], [212, 28]]); lampOf(p, 228, 28); p.path([[244, 28], [296, 28], [296, 80]]); lampOf(p, 296, 96); p.path([[296, 112], [296, 162], [196, 162]]); p.path([[128, 162], [36, 162], [36, 108]]); p.ring(196, 162, 4, RED); p.ring(128, 162, 4, RED); }),
  ui_ohmSketch: sketch((p) => { p.box(58, 60, 212, 62); coilOf(p, 100, 91, 9); p.arrow(6, 91, 50, 91, BLUE, 5); p.arrow(280, 91, 324, 91, BLUE, 3); p.path([[64, 52], [64, 24], [264, 24], [264, 52]], PURPLE); }),
  ui_fuseSketch: sketch((p) => { for (const [y, hot] of [[52, 0], [138, 1]]) { p.box(92, y - 24, 146, 48); p.line(20, y, 92, y); p.line(238, y, 310, y); if (hot) { p.path([[92, y], [140, y + 2], [150, y + 9]], RED, 3); p.path([[238, y], [190, y - 2], [180, y + 8]], RED, 3); for (const x of [156, 166, 174]) p.line(x, y - 8, x + 3, y - 16, RED, 2); } else p.line(92, y, 238, y, BLUE, 2); } }),
  ui_oneSketch: sketch((p) => { cell(p, 36, 96); p.path([[36, 84], [36, 30], [106, 30]]); lampOf(p, 122, 30); p.path([[138, 30], [212, 30]]); lampOf(p, 228, 30); p.path([[244, 30], [296, 30], [296, 162], [36, 162], [36, 108]]); p.arrow(150, 140, 200, 140); }),
  ui_twoSketch: sketch((p) => { cell(p, 36, 96); p.path([[36, 84], [36, 24], [290, 24], [290, 80]]); lampOf(p, 290, 96); p.path([[290, 112], [290, 166], [36, 166], [36, 108]]); p.line(170, 24, 170, 80); lampOf(p, 170, 96); p.line(170, 112, 170, 166); p.arrow(192, 50, 192, 76); p.arrow(312, 40, 312, 76); }),
  ui_allSketch: sketch((p) => { p.box(18, 92, 60, 72); p.arrow(48, 80, 48, 18, PURPLE); for (let k = 0; k < 6; k++) p.path([[116, 164 - k * 12], [156, 158 - k * 12], [116, 152 - k * 12]]); p.line(108, 84, 164, 84, PEN, 4); p.arrow(136, 72, 136, 18, PURPLE); for (const [y, col] of [[40, PURPLE], [92, hex("b8862a")], [144, BLUE]]) { p.ring(276, y, 18, col); p.hatch(266, y - 8, 20, 18, col, 6); p.path([[200, y], [256, y]]); } p.line(200, 40, 200, 144); }),
});
