// Draws the 15 pictures about the game, 1500 x 1000 (3:2), for project pages.
// The scenes are real screenshots, 1280 x 720, taken while playing. Run from
// the project folder: node tools/art/gallery.mjs <folder of screenshots> [numbers]
import { mkdirSync } from "node:fs";
import { clamp, hex } from "./canvas.mjs";
import { Card, read, wide } from "./card.mjs";

const [, , SHOTS, ...only] = process.argv, OUT = "docs/gallery", W = 1500, H = 1000;
const WHITE = [255, 255, 255], PALE = hex("cdd3ff"), CYAN = hex("5ef0ff"), GOLD = hex("ffc65c"), PINK = hex("f07bcb"), GREEN = hex("7dffb0"), ICE = hex("a9b8ff");
// Each chapter's colours: the sky behind the card, and its bright one.
const LOOK = { 1: { top: hex("0a0a24"), low: hex("3d2270"), ink: CYAN }, 2: { top: hex("1c0b2c"), low: hex("7c2c4c"), ink: GOLD }, 3: { top: hex("070a2a"), low: hex("232a86"), ink: ICE } };
const shot = (name) => read(`${SHOTS}/${name}.png`);
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function say(card, words, x, y, size, c, o = {}) {        // words that stop the script if they don't fit
  for (const line of words.split("\n")) if (x + wide(line, size) > W - 50) throw new Error("Too long: " + line);
  return card.text(words, x, y, size, c, o);
}
function start(look) { const c = new Card(W, H); c.sky(look.top, look.low, look.ink[0]); return c; }
function heading(c, look, small, big, words) { say(c, small, 110, 42, 4, look.ink); say(c, big, 110, 88, 8, WHITE); say(c, words, 110, 170, 4, PALE); }

// A whole screenshot at its real size, under a heading.
function framed(chapter, name, small, big, words) {
  const look = LOOK[chapter], c = start(look); heading(c, look, small, big, words);
  c.image(shot(name), 110, 232, { round: 14 }); c.frame(106, 228, 1288, 728, look.ink, { round: 16 }); return c;
}
// Part of a screenshot at twice its size, filling the card. "low" puts the words at the bottom.
function full(chapter, name, x0, y0, small, big, words, low) {
  const look = LOOK[chapter], c = new Card(W, H); c.image(shot(name), 0, 0, { x0, y0, w: 750, h: 500, scale: 2 });
  c.shade(look.top, (x, y) => 0.93 * (low ? step(0.56, 0.76, y) : 1 - step(0.24, 0.42, y)));
  const y = low ? 722 : 56, end = (say(c, small, 70, y, 4, look.ink), say(c, big, 70, y + 48, 8, WHITE, { leading: 10 })); say(c, words, 70, end + 6, 4, PALE); return c;
}
// A chapter: one large scene and two smaller ones, each [screenshot, x, y].
function chapter(n, name, words, [a, b, d], topics) {
  const look = LOOK[n], c = start(look); say(c, "CHAPTER " + n, 60, 42, 4, look.ink); say(c, name, 60, 88, 8, WHITE); say(c, words, 60, 170, 4, PALE);
  for (const [[file, x0, y0], x, y, w, h] of [[a, 60, 232, 900, 620], [b, 990, 232, 450, 295], [d, 990, 557, 450, 295]]) { c.image(shot(file), x, y, { x0, y0, w, h, round: 14 }); c.frame(x - 3, y - 3, w + 6, h + 6, look.ink, { round: 16, size: 3 }); }
  let x = 60; for (const t of topics) x = c.pill(t, x, 896, look.ink, { size: 4, round: 14 }); if (x > W - 40) throw new Error("Too many topics"); return c;
}
function loop() {
  const look = LOOK[1], c = start(look); say(c, "HOW EVERY PUZZLE WORKS", 60, 42, 4, CYAN); say(c, "Experiment first, explain after", 60, 88, 8, WHITE);
  [["1 Explore", "street760", 560, 300, GOLD], ["2 Experiment", "gar1", 430, 128, CYAN], ["3 Predict", "lift2", 330, 220, PINK], ["4 Run it", "hill2", 380, 210, GOLD], ["5 Record", "journal4", 640, 62, GREEN]].forEach(([words, file, x0, y0, ink], i) => {
    const x = 60 + i % 3 * 470, y = 200 + Math.floor(i / 3) * 400;
    c.image(shot(file), x, y, { x0, y0, w: 440, h: 290, round: 14 }); c.frame(x - 3, y - 3, 446, 296, ink, { round: 16, size: 3 }); c.text(words, x + 4, y + 316, 4, ink);
  });
  say(c, "Wrong tries\ncost nothing.", 1004, 640, 4, WHITE, { leading: 12 }); say(c, "Each one shows\nyou why.", 1004, 750, 4, PALE, { leading: 12 }); return c;
}
function made() {
  const look = LOOK[1], c = start(look); heading(c, look, "MADE FROM SCRATCH", "Every pixel drawn by code", "Scripts in the repo make every picture and sound.");
  const shelf = (names, floor, scale) => {                 // pictures side by side, standing on a line, spread evenly
    const list = names.map((n) => trim(read(`assets/art/${n}.png`))), gap = (1280 - list.reduce((n, s) => n + s.w * scale, 0)) / (list.length - 1); let x = 110;
    if (gap < 8) throw new Error("Shelf too full: " + names);
    for (const s of list) { c.image(s.picture, Math.round(x), floor - s.h * scale, { x0: s.x, y0: s.y, w: s.w, h: s.h, scale }); x += s.w * scale + gap; }
    c.box(90, floor, 1320, 6, hex("8f86ea")); c.box(90, floor + 6, 1320, 6, hex("1a1744"));
  };
  shelf(["run01", "run03", "run05", "run07", "run09", "run11"], 460, 2);
  shelf(["bot_watch01", "radio", "crate_60", "cart1", "launcher", "cat1", "coil_frame", "thrower"], 640, 1);
  shelf(["tower2", "core05", "wheel_small", "globe01", "echo_think01", "tower4"], 950, 1); return c;
}
// Finds the part of a picture that isn't empty.
function trim(s) {
  let x = s.w, y = s.h, r = 0, b = 0;
  for (let j = 0; j < s.h; j++) for (let i = 0; i < s.w; i++) if (s.px[(j * s.w + i) * 4 + 3] > 20) { x = Math.min(x, i); y = Math.min(y, j); r = Math.max(r, i + 1); b = Math.max(b, j + 1); }
  return { picture: s, x, y, w: r - x, h: b - y };
}
const CARDS = {
  "01-a-falling-city": () => full(1, "wake2", 440, 100, "THE STORY", "You wake in a falling city", "Gravity is failing, and you can't remember anything."),
  "02-how-it-plays": loop,
  "03-machines-not-quizzes": () => framed(1, "core3", "NO MULTIPLE CHOICE", "Machines, not quizzes", "Pull the lever, set the force, and see if you were right."),
  "04-chapter-1": () => chapter(1, "The Falling City", "Gravity is out of control. Cross what's left of it.", [["gap1", 300, 60], ["hall790", 420, 210], ["lift2", 420, 420]], ["Gravity", "Newton's Laws", "Acceleration"]),
  "05-chapter-2": () => chapter(2, "The City of Silence", "The machines have stopped. Restart them with energy.", [["street200", 325, 30], ["hill2", 380, 210], ["energy1100", 400, 150]], ["Work", "Kinetic energy", "Potential energy"]),
  "06-chapter-3": () => chapter(3, "The Last Signal", "A storm surrounds the Engine. Rebuild the circuits.", [["rim1000", 250, 0], ["tower730", 560, 110], ["exchange300", 470, 220]], ["Voltage", "Current", "Resistance", "Ohm's Law"]),
  "07-the-drop": () => framed(1, "drop3", "PUZZLE: THE DROP", "Steel or paper first?", "Pump out the air, pull the lever, and watch them fall."),
  "08-change-gravity": () => full(1, "gar3", 450, 90, "PUZZLE: THE HEAVY SWITCH", "Change gravity,\nthen jump over trees", "The crate's mass stays the same. Its weight doesn't.", true),
  "09-the-gap": () => framed(1, "gap1", "PUZZLE: THE GAP", "Every push pushes back", "Shove a 240 kg crate, and it sends you across the gap."),
  "10-the-slope": () => framed(2, "hill2", "PUZZLE: THE SLOPE", "Turn height into speed", "The bar shows the energy change. The total never does."),
  "11-the-flywheel": () => framed(2, "yard3", "PUZZLE: THE FLYWHEEL YARD", "Speed counts twice", "Throw it twice as fast, and it has four times the energy."),
  "12-the-burning-fuse": () => framed(3, "fuse3", "PUZZLE: THE BURNING FUSE", "Too much current!", "Lower a bridge in a storm, without melting its fuse."),
  "13-two-paths": () => framed(3, "exchange1060", "PUZZLE: TWO PATHS", "Keep the hospital lit", "Wire the city so that one broken lamp can't darken it all."),
  "14-the-journal": () => framed(2, "journal4", "THE RESEARCH JOURNAL", "Physics, in your own notes", "Solve a puzzle, and its page explains what you found."),
  "15-made-from-scratch": made,
};
mkdirSync(OUT, { recursive: true });
for (const name in CARDS) if (!only.length || only.includes(name.slice(0, 2))) CARDS[name]().save(`${OUT}/${name}.png`);
