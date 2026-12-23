// Small things that live in the world: a cleaning robot, birds, a lost
// delivery drone, and a screen that is still measuring something.
import { Canvas, hex, ramp, tone, noise } from "./canvas.mjs";
import { R, INK } from "./parts.mjs";

const SHELL = ramp("3b3f6e", "5d649c", "8b94cc", "b9c3ee", "e2e8ff", "ffffff"), EYE = ramp("0c3a55", "13698a", "25b4cf", "5ef0ff", "e8ffff");

// look: where the eye points (-1 to 1 each way).  wide: surprised.  lift: off the ground.
function robot({ turn = 0, bob = 0, lookX = 0.5, lookY = 0.2, wide = 0, blink = 0, lift = 0, brush = 0 }) {
  const c = new Canvas(64, 60), X = 30, F = 56 - lift, y = F - 9 - bob;
  for (const x of [-11, 11]) { c.disc(X + x, F - 5, 5, 5, (i, j) => tone(R.dark, 2 - j * 0.3), { z: 3 }); c.line(X + x, F - 5, X + x + Math.cos(turn + x) * 3, F - 5 + Math.sin(turn + x) * 3, SHELL[1], 1.6, { z: 5 }); }
  c.tube(X + 15, y, X + 22, F - 6, 2.4, 2, R.metal, 3, { z: 4 });                                   // brush arm, then bristles
  for (let k = -5; k <= 5; k++) c.line(X + 22 + k * 0.7, F - 7, X + 22 + k * 1.2 + Math.sin(brush + k) * 1.6, F - 0.5, R.brass[3 + (k & 1)], 1.4, { z: 4 });
  c.rect(X + 17, F - 9, 11, 3, SHELL[2], { z: 6 });
  c.rect(X - 17, y - 7, 34, 9, (i, j) => tone(SHELL, 3 - j * 0.3 + (i < 4 ? 1 : i > 29 ? -1 : 0)), { z: 8, round: 3 }); c.rect(X - 17, y - 3, 34, 2, R.brass[4], { z: 9 });
  for (let j = 0; j < 20; j++) { const w = Math.sqrt(1 - (j / 20) ** 2) * 16; c.rect(X - w, y - 7 - j, w * 2, 1, (i) => { const u = i / (w * 2); return tone(SHELL, 3.4 - (u - 0.35) * 3 + j / 16); }, { z: 8 + Math.sqrt(400 - j * j) * 0.4 }); }
  c.rect(X - 9, y - 21, 21, 13, INK, { z: 15, round: 5 });                                          // the face
  const ex = X + 1.5 + lookX * 4, ey = y - 14.5 - lookY * 2.5, r = 3.6 + wide * 1.4;
  if (blink) c.rect(ex - 4, ey, 8, 2, EYE[3], { glow: 1 }); else { c.disc(ex, ey, r, r, (i, j, d) => EYE[d > 0.6 ? 2 : 3], { glow: 1 }); c.rect(ex - 2, ey - 2, 2, 2, EYE[4], { glow: 1 }); }
  c.line(X - 8, y - 24, X - 11 - bob, y - 33 - wide * 3, SHELL[1], 1.6, { z: 8 }); c.ball(X - 11 - bob, y - 34 - wide * 3, 2.2, wide ? R.red : R.brass, 4, { z: 9, glow: 1 });
  c.outline(INK); return c;
}
export function robots() {
  const out = {}, name = (s, i) => s + String(i + 1).padStart(2, "0");
  for (let i = 0; i < 6; i++) out[name("bot_roll", i)] = robot({ turn: i * 0.52, bob: i === 2 || i === 3 ? 1 : 0, brush: i * 1.05, lookY: -0.6 });
  [[0.8, 0], [0.8, 0], [0.8, 0], [0.3, 0], [-0.5, 0], [-0.5, 0], [0.8, 1], [0.8, 0]].forEach(([x, b], i) => { out[name("bot_think", i)] = robot({ lookX: x, blink: b }); });
  [0, 0, 0, 1, 0, 0].forEach((b, i) => { out[name("bot_watch", i)] = robot({ lookX: 0.9, lookY: 1, blink: b, bob: i % 3 === 0 ? 1 : 0 }); });
  out.bot_shock01 = robot({ wide: 1, lookX: 0.4, lookY: 0.6, bob: 2, lift: 2 });
  return out;
}
const FEATHER = ramp("4a4590", "6c64b8", "938adb", "bcb3f5", "e6e0ff"), BEAK = hex("ffb27d");
export function bird(i) {
  const c = new Canvas(26, 24), up = [8, 3, -3, -7, -2, 4][i];
  c.poly([[12, 12], [16, 12], [15, 12 - up * 1.2]], FEATHER[1]);                                    // far wing
  c.tube(8, 13, 17, 12, 2, 2.4, FEATHER, 3); c.line(8, 13, 3, 14, FEATHER[2], 2); c.disc(19, 11, 2.4, 2.2, () => FEATHER[4], { z: 4 }); c.rect(21, 11, 3, 1, BEAK); c.dot(20, 10, INK);
  c.poly([[9, 12], [15, 12], [9, 12 - up * 1.4], [6, 12 - up]], FEATHER[4]); return c;
}
export function perch(i) {                                                    // 0 upright, 1 looking back, 2 and 3 pecking
  const c = new Canvas(26, 24), down = i > 1 ? 1 : 0, F = 23;
  c.line(12, F - 4, 12, F - 1, BEAK, 1); c.line(15, F - 4, 15, F - 1, BEAK, 1); c.line(7, F - 7, 2, F - 5, FEATHER[1], 2.4);
  c.ball(12, F - 8, 5.2, FEATHER, 3, { z: 4 }); c.tube(7, F - 8, 13, F - 8, 2.4, 2.8, FEATHER, 1.6, { z: 7 });
  const x = down ? 19 : i === 1 ? 14 : 16, y = down ? F - 5 - (i === 3 ? -2 : 0) : F - 14;
  c.tube(14, F - 10, x, y, 2.6, 2.4, FEATHER, 3.4, { z: 5 }); c.ball(x, y, 3, FEATHER, 4, { z: 6 });
  if (down) c.line(x + 1, y + 2, x + 3, y + 4, BEAK, 1.6); else c.rect(i === 1 ? x - 5 : x + 3, y, 3, 1.5, BEAK);
  c.dot(i === 1 ? x - 1 : x + 1, y - 1, INK); return c;
}
export function drone(i) {                                                    // still trying to deliver its parcel
  const c = new Canvas(72, 58), N = ramp("1d1c4e", "2a2964", "3a3a7d", "5254a0", "7b80c8", "b2b8ee");
  for (const x of [12, 60]) { c.line(x, 14, x, 22, N[3], 3); const w = [13, 8, 3, 9][i]; c.rect(x - w, 12, w * 2, 2, N[5], { a: 0.8 }); }
  c.line(12, 21, 60, 21, N[3], 4); c.block(24, 15, 24, 14, N, 3, { round: 4 }); c.rect(38, 19, 7, 5, hex("7df3ff"), { glow: 1 });
  c.rect(26, 26, 3, 3, i < 2 ? hex("ff6b5a") : N[1], { glow: i < 2 ? 1 : 0 });
  c.line(30, 29, 28, 36, N[2], 1.5); c.line(42, 29, 44, 36, N[2], 1.5); c.block(25, 36, 22, 17, ramp("3d2448", "57335a", "7a4a6c", "9c6680", "c08a96"), 2); c.rect(34, 36, 4, 17, hex("d8a8a0")); return c;
}
export function wave(i) {                                                     // the city's height, always going down a little
  const c = new Canvas(80, 46);
  c.rect(0, 0, 80, 46, (x, y) => {
    const u = x + i * 5, line = 12 + x * 0.2 + Math.sin(u * 0.157 * 2) * 4 + Math.sin(u * 0.157 * 5) * 2.4;
    return Math.abs(y - line) < 1.5 ? hex("ffb86b") : x === 79 - (i * 10) % 80 ? hex("7a3a48") : y % 9 === 0 || x % 16 === 0 ? hex("5a2a40") : hex("3f1d30");
  }, { glow: 0.85 });
  c.rect(4, 38, 26, 4, hex("ff7a6b"), { glow: i % 4 < 2 ? 1 : 0.3 }); return c;
}
