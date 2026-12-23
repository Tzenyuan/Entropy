// Turns the 5 x 7 letters into the game's own fonts. Each doubling rounds off
// the stair-steps, so letters stay clear at higher resolution.
import { writeFileSync, mkdirSync } from "node:fs";
import { Canvas } from "./canvas.mjs";
import { LETTERS } from "./letters.mjs";

function twice(g) {                                       // the "Scale2x" method
  const h = g.length, w = g[0].length, at = (x, y) => (g[y] && g[y][x]) || 0, out = Array.from({ length: h * 2 }, () => Array(w * 2).fill(0));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const e = at(x, y), b = at(x, y - 1), d = at(x - 1, y), f = at(x + 1, y), k = at(x, y + 1), go = b !== k && d !== f;
    out[y * 2][x * 2] = go && d === b ? d : e; out[y * 2][x * 2 + 1] = go && b === f ? f : e;
    out[y * 2 + 1][x * 2] = go && d === k ? d : e; out[y * 2 + 1][x * 2 + 1] = go && k === f ? f : e;
  }
  return out;
}
export function font(name, doublings, edge) {
  const k = 2 ** doublings, chars = [], pad = 2, c = new Canvas(512, doublings > 1 ? 512 : 256);
  let x = pad, y = pad; const cell = 8 * k + edge * 2 + pad;
  for (const ch in LETTERS) {
    const cols = LETTERS[ch]; let g = Array.from({ length: 8 }, (_, j) => cols.map((b) => (b >> j) & 1));
    for (let i = 0; i < doublings; i++) g = twice(g);
    const w = g[0].length + edge * 2, h = g.length + edge * 2; if (x + w + pad > c.w) { x = pad; y += cell; }
    const on = (i, j) => g[j] && g[j][i];
    for (let j = -edge; j < h - edge; j++) for (let i = -edge; i < w - edge; i++) {
      if (on(i, j)) c.dot(x + edge + i, y + edge + j, [255, 255, 255]);
      else if (edge) { let near = 0; for (let q = -edge; q <= edge; q++) for (let r = -edge; r <= edge; r++) near ||= on(i + r, j + q); if (near) c.dot(x + edge + i, y + edge + j, [8, 9, 26]); }
    }
    chars.push(`char id=${ch.codePointAt(0)} x=${x} y=${y} width=${w} height=${h} xoffset=${-edge} yoffset=${-edge} xadvance=${g[0].length + k} page=0 chnl=15`);
    x += w + pad;
  }
  mkdirSync("assets/fonts", { recursive: true }); writeFileSync(`assets/fonts/${name}.png`, c.colour());
  writeFileSync(`assets/fonts/${name}.fnt`, [`info face="${name}" size=${8 * k} bold=0 italic=0 charset="" unicode=1 stretchH=100 smooth=0 aa=1 padding=0,0,0,0 spacing=1,1 outline=0`,
    `common lineHeight=${11 * k} base=${7 * k} scaleW=${c.w} scaleH=${c.h} pages=1 packed=0`, `page id=0 file="${name}.png"`, `chars count=${chars.length}`, ...chars, ""].join("\n"));
}
