// The hero: a young researcher in a long coat, with swept-back silver hair and
// the glowing Gravity Glove. He is posed like a puppet, so every animation is
// a list of joint angles and new ones are easy to add.
import { Canvas, ramp, hex, clamp, tone } from "./canvas.mjs";

const SKIN = ramp("6b3a4a", "9a5a5c", "c98472", "efb08d", "ffd2ac");
const HAIR = ramp("3f4677", "6a76ad", "9ba8d8", "cdd8f7", "f4f8ff");
const COAT = ramp("10142f", "1a2148", "273163", "384682", "5265ab", "7f95dc");
const LINING = ramp("2a1238", "4a1d58", "6d2f7c");
const DARK = ramp("0a0c1e", "12152e", "1c2142", "2b315c", "414a80");
const SCARF = ramp("5c1c5e", "8f2f86", "c74bb0", "f07bcb", "ffb0e0");
const GLOVE = ramp("0c3a55", "13698a", "25b4cf", "5ef0ff", "d8ffff");
const METAL = ramp("30365e", "56609a", "8f9cd2", "d3dcfb");
const INK = hex("070916");
export const HERO_W = 176, HERO_H = 136;
const FOOT = 128, MIDDLE = 84;

const bend = (x, y, a, b, l1, l2) => {
  const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1;
  return [kx, ky, kx + Math.sin(b) * l2, ky + Math.cos(b) * l2];
};

export function draw(p) {
  const c = new Canvas(HERO_W, HERO_H);
  const { legs, arms, lean = 0, drop = 0, breathe = 0, flow = 0, rise = 0, sway = 0, nod = 0, glove = 0.75 } = p;
  // Angles: 0 hangs straight down, positive swings forward. Knees bend back.
  const reach = legs.map(([a, b]) => Math.cos(a) * 19 + Math.cos(a - b) * 18);
  const hipY = p.air !== undefined ? FOOT - 42 - p.air : FOOT - 5 - Math.max(...reach) + drop;
  const hipX = MIDDLE, chestX = hipX + lean, chestY = hipY - 27 + breathe;
  const headX = chestX + 2 + lean * 0.35, headY = chestY - 17 + nod;

  // --- scarf tails, streaming behind
  for (const [dy, len, base] of [[3, 30, 1], [0, 36, 2]]) {
    let x = chestX - 6, y = chestY - 6 + dy;
    for (let k = 0; k < len; k++) {
      const t = k / len, down = clamp(1 - flow * 0.95, 0.08, 1) - rise;
      const wave = Math.sin(k * 0.24 - sway * 1.3 + dy) * (0.25 + flow * 0.55);
      x -= 0.35 + flow * 0.8; y += down * 0.95 + wave * 0.55;
      c.tube(x, y, x, y + 0.1, 3.6 - t * 1.1, 3.6 - t, SCARF, base + (Math.sin(k * 0.24 - sway * 1.3) > 0.5 ? 1 : 0), { z: 1 });
      if (k > len - 4) c.dot(x, y + 2, SCARF[4]);
    }
  }
  const arm = (i) => {
    const near = i === 0, [a, b] = arms[i], sx = chestX + (near ? -3 : 4), sy = chestY + 1;
    const [ex, ey, hx, hy] = bend(sx, sy, a, a + b, 13.5, 12.5), z = near ? 14 : 0, dim = near ? 0 : -1;
    c.tube(sx, sy, ex, ey, 6.2, 5.2, COAT, 3 + dim, { z, fold: (t) => (t > 0.72 && t < 0.86 ? -1 : 0) });
    if (near && p.bare) {                                   // before he finds the glove
      c.tube(ex, ey, hx - (hx - ex) * 0.1, hy - (hy - ey) * 0.1, 5, 4.4, COAT, 3, { z });
      c.tube(hx - (hx - ex) * 0.2, hy - (hy - ey) * 0.2, hx, hy, 4.8, 4.8, COAT, 4, { z: z + 1 });
      c.ball(hx + Math.sin(a + b) * 2.5, hy + Math.cos(a + b) * 2.5, 3.8, SKIN, 3, { z: z + 1 });
    } else if (near) {
      c.tube(ex, ey, hx, hy, 5, 4.6, DARK, 3, { z });
      const at = (t) => [ex + (hx - ex) * t, ey + (hy - ey) * t];
      for (const t of [0.15, 0.55]) { const [x, y] = at(t); c.tube(x, y, x + 0.1, y, 4.9, 4.9, METAL, 1.6, { z: z + 1 }); }
      const [vx, vy] = at(0.35), [wx, wy] = at(0.9);
      c.line(vx, vy, wx, wy, GLOVE[3], 2, { z: z + 3, glow: glove });
      c.ball(hx, hy, 5, GLOVE, 1.6, { z: z + 1, contrast: 1.6 });
      c.ball(hx + 0.5, hy, 2.6, GLOVE, 3.6, { z: z + 4, glow: glove });
      c.tube(hx, hy, hx + Math.sin(a + b + 0.35) * 5, hy + Math.cos(a + b + 0.35) * 5, 2.4, 1.6, GLOVE, 1.6, { z });
    } else {
      c.tube(ex, ey, hx - (hx - ex) * 0.12, hy - (hy - ey) * 0.12, 4.4, 4, COAT, 2, { z });
      c.tube(hx - (hx - ex) * 0.2, hy - (hy - ey) * 0.2, hx, hy, 4.4, 4.4, COAT, 3, { z });
      c.ball(hx + Math.sin(a + b) * 2.5, hy + Math.cos(a + b) * 2.5, 3.5, SKIN, 2, { z });
    }
  };
  const leg = (i) => {
    const near = i === 0, [a, b] = legs[i], x = hipX + (near ? -1.5 : 2), d = near ? 0 : -1;
    const [kx, ky, fx, fy] = bend(x, hipY, a, a - b, 19, 18);
    c.tube(x, hipY, kx, ky, 6.4, 5.2, DARK, 3 + d, { z: near ? 5 : 0 });
    c.tube(kx, ky, fx, fy, 5, 4, DARK, 3 + d, { z: near ? 5 : 0, fold: (t) => (t < 0.12 ? 1 : 0) });
    const tilt = clamp((a - b) * -0.6, -0.2, 0.9), bx = kx + (fx - kx) * 0.45, by = ky + (fy - ky) * 0.45;   // boot
    c.tube(bx, by, fx, fy, 5.4, 5, DARK, 1.6 + d, { z: near ? 7 : 1 });
    c.line(bx - 4, by, bx + 4, by, near ? GLOVE[2] : GLOVE[1], 1.6, { z: 9, glow: near ? 0.35 : 0 });
    const tx = fx + 9 * Math.cos(tilt), ty = fy + 1.5 + 9 * Math.sin(tilt);
    c.tube(fx - 1, fy + 0.6, tx, ty, 4.4, 3.2, DARK, 2 + d, { z: near ? 7 : 1 });
    c.line(fx - 5 * Math.cos(tilt), fy + 4.2 - 5 * Math.sin(tilt), tx + 2 * Math.cos(tilt), ty + 2.8, METAL[near ? 1 : 0], 1.8, { z: 8 });
  };
  // Coat tails hang from the waist. They lag behind movement and lift in a fall.
  const tail = (x0, w0, w1, len, r, base, lag, z) => {
    let last = null;
    for (let k = 0; k <= len; k++) {
      const t = k / len, back = flow * 21 * t ** 1.35 + Math.sin(t * 4.2 - sway + lag) * (0.6 + flow * 2.6) * t + rise * 9 * t;
      const y = hipY - 5 + k * (1 - Math.max(rise, 0) * 0.85 - flow * 0.2) - Math.max(rise, 0) * 5 * t;
      const w = w0 + (w1 - w0) * t, x = hipX + x0 - back;
      for (const yy of last !== null && Math.abs(y - last) > 1 ? [last, y] : [y])
        c.rect(x - w, yy, w, 2, (i) => {
          const u = i / w, crease = Math.sin(u * 9 + lag * 2 + t * 1.6 + sway * 0.4);
          return tone(r, base + (u < 0.1 ? 1.4 : 0) + (crease > 0.72 ? 1 : crease < -0.66 ? -1 : 0) - t * 0.7);
        }, { z: z + 2 });
      last = y;
    }
  };
  arm(1);
  tail(9, 15, 17, 32, LINING, 1, 1.4, 0);
  leg(1); leg(0);
  tail(1, 9, 15, 33, COAT, 3, 0, 9);

  // --- body: broad shoulders, open coat, belt
  for (let k = -4; k <= 25; k++) {
    const t = clamp(k / 25), x = chestX + (hipX - chestX) * t, half = k < 0 ? 5.5 + (k + 4) * 0.95 : 9.4 - 2.4 * t;
    c.rect(x - half, chestY + k, half * 2, 1, (i) => {
      const u = i / (half * 2);
      if (u > 0.56 && u < 0.86 && k > -1) return tone(DARK, 2 + (u > 0.72 ? 1 : 0) - (k % 7 === 6 ? 1 : 0));   // vest
      if (u >= 0.5 && u <= 0.58) return COAT[5];                                                           // lapel
      return tone(COAT, 3 + (u < 0.1 ? 1 : 0) + (k < 0 ? 1 : 0) - (u > 0.28 && u < 0.36 && k > 8 ? 1 : 0) - t * 0.4);
    }, { z: 11 });
  }
  c.line(chestX + 3, chestY + 2, chestX + 3.5 - lean * 0.6, hipY - 7, GLOVE[3], 1, { z: 12, glow: 0.6 });
  c.rect(hipX - 7, hipY - 4, 15, 4, (i, j) => tone(DARK, j ? 1 : 3), { z: 13 });
  c.rect(hipX + 3, hipY - 5, 5, 5, (i, j) => METAL[i && j ? 2 : 3], { z: 14 });
  c.rect(hipX - 5, hipY - 2, 5, 6, (i, j) => tone(COAT, j ? 2 : 4), { z: 14 });

  // --- head
  c.tube(headX - 2, headY + 7, chestX, chestY - 2, 3.8, 4.2, SKIN, 1.4, { z: 9 });
  c.tube(headX - 1, headY - 1, headX + 1.5, headY + 3.5, 9.4, 7.4, SKIN, 3, { z: 10, contrast: 1.1 });
  c.poly([[headX - 1, headY + 5], [headX + 8.5, headY + 4], [headX + 7, headY + 9.5], [headX + 3.5, headY + 11.5], [headX - 2, headY + 9]], (x, y) => tone(SKIN, y > headY + 9 ? 2 : 3), { z: 16 });
  const px = (x, y, w, h, col, glow) => c.rect(headX + x, headY + y, w, h, col, { z: 19, glow });
  px(9, 2, 2, 2, SKIN[4]); px(9, 4, 1, 1, SKIN[2]);                                   // nose
  px(5, 8, 3, 1, SKIN[1]);                                                            // mouth, almost a smirk
  px(8, 7, 1, 1, SKIN[1]);
  if (p.blink) { px(3, 2, 5, 1, INK); } else {
    px(2, 0, 6, 1, INK); px(3, 1, 5, 4, [238, 244, 255]); px(5, 1, 3, 4, GLOVE[1]); px(6, 2, 2, 3, INK); px(5, 1, 1, 2, GLOVE[4]); px(4, 5, 3, 1, SKIN[2]);
  }
  px(2, -2, 3, 1, HAIR[0]); px(4, -3, 5, 1, HAIR[0]);                                   // brow
  px(-4, 1, 4, 6, SKIN[2]); px(-3, 2, 2, 3, SKIN[1]);                                   // ear
  px(-5, 0, 3, 3, METAL[2]); px(-4, 1, 1, 1, GLOVE[4], 1);                              // earpiece
  // --- hair: a dark base, then sharp locks swept back
  c.tube(headX - 4, headY - 5, headX + 2, headY - 7, 9.2, 7.6, HAIR, 2, { z: 14, contrast: 1.3 });
  c.poly([[headX - 12, headY - 6], [headX - 5, headY - 6], [headX - 4, headY + 5], [headX - 8, headY + 9], [headX - 12, headY + 2]], (x, y, u) => HAIR[u > 0.6 ? 1 : 0], { z: 13 });
  const lock = (x, y, a, len, w, base) => {
    const wind = flow * 0.35, tw = Math.sin(sway + x) * 0.05, ang = a * (1 - wind) - rise * 0.45 + tw, l = len * (1 + flow * 0.18);
    const ex = headX + x - Math.cos(ang) * l, ey = headY + y - Math.sin(ang) * l, nx = Math.sin(ang) * w, ny = -Math.cos(ang) * w;
    c.poly([[headX + x + nx, headY + y - ny * -1], [headX + x - nx, headY + y + ny * -1], [ex, ey]], (i, j, u) => tone(HAIR, base + (u < 0.35 ? 1 : u > 0.75 ? -1 : 0)), { z: 18 });
  };
  lock(-6, 5, -0.55, 12, 3.4, 0); lock(-6, 1, -0.28, 15, 4, 1); lock(-6, -3, 0.0, 17, 4.6, 2);
  lock(-3, -7, 0.24, 20, 5, 2); lock(2, -10, 0.44, 19, 5, 3); lock(7, -10.5, 0.62, 15, 4.4, 3);
  c.poly([[headX - 3, headY - 11], [headX + 7, headY - 12], [headX + 11, headY - 7], [headX + 9, headY - 4], [headX, headY - 5]], (x, y) => tone(HAIR, y < headY - 9 ? 4 : 3), { z: 19 });
  c.poly([[headX + 5, headY - 8], [headX + 10, headY - 9], [headX + 13.5, headY - 3 + flow], [headX + 12, headY + 2 + flow], [headX + 9, headY - 4]], (x, y, u) => HAIR[u > 0.5 ? 4 : 3], { z: 20 });   // loose strand
  c.line(headX - 8, headY - 9, headX - 1, headY - 13, HAIR[4], 1.8, { z: 20 });

  // --- scarf wrapped round the neck, and the raised collar
  c.tube(chestX - 6, chestY - 5, chestX + 7, chestY - 4.5, 4.4, 4, SCARF, 2.2, { z: 15, fold: (t) => (Math.abs(t - 0.4) < 0.07 ? -1 : 0) });
  c.poly([[chestX - 10, chestY + 1], [chestX - 10, chestY - 10], [chestX - 6, chestY - 7], [chestX - 4, chestY]], (x, y, u) => COAT[u < 0.4 ? 5 : 3], { z: 16 });
  arm(0);
  c.outline(INK);
  return c;
}

// Every animation, with the glove. Those he needs before finding it are drawn
// a second time without it, with names that start with "bare_".
export function allFrames() {
  const out = heroFrames(), bare = heroFrames(true);
  for (const name in bare) if (/^(idle|run|crank|pull|jump|fall|land)\d/.test(name)) out["bare_" + name] = bare[name];
  return out;
}

export function heroFrames(bare = false) {
  const hero = (p) => draw({ ...p, bare }), out = {}, T = Math.PI * 2;
  const loop = (name, n, f) => { for (let i = 0; i < n; i++) out[`${name}${String(i + 1).padStart(2, "0")}`] = hero(f(i / n * T, i)); };
  const stand = [[0.16, 0.06], [-0.2, 0.04]];
  loop("idle", 10, (p, i) => ({ legs: stand, arms: [[-0.16, 0.35], [0.12, 0.3]], breathe: Math.round(0.5 + 0.8 * Math.sin(p)), nod: Math.sin(p - 0.6) * 0.6, flow: 0.07 + 0.03 * Math.sin(p), sway: p, blink: i === 7 }));
  const run = (arms) => (p) => ({
    legs: [p, p + Math.PI].map((q) => [0.92 * Math.sin(q) + 0.12, 0.28 + 1.5 * Math.max(0, Math.cos(q + 0.25)) ** 1.2]),
    arms: arms || [p + Math.PI, p].map((q) => [0.95 * Math.sin(q), 1.35]),
    lean: 6, flow: 0.95, sway: p * 2, breathe: Math.abs(Math.sin(p)) * -1.5, nod: 1,
  });
  loop("run", 12, run());
  loop("carry", 10, (p) => ({ legs: stand, arms: [[1.75 + Math.sin(p) * 0.04, 0.35], [0.35, 1.2]], breathe: Math.round(0.5 + 0.8 * Math.sin(p)), flow: 0.12, sway: p, glove: 1, lean: -1 }));
  loop("haul", 12, run([[1.8, 0.35], [0.6, 1.3]]));
  loop("crank", 8, (p) => ({ legs: [[0.5, 0.35], [-0.42, 0.12]], arms: [[1.25 + Math.sin(p) * 0.32, 0.35 + Math.cos(p) * 0.35], [1.05 + Math.sin(p) * 0.32, 0.45 + Math.cos(p) * 0.35]], lean: 6 + Math.sin(p) * 1.5, flow: 0.1, sway: p, nod: 1 }));
  out.pull01 = hero({ legs: stand, arms: [[1.9, 0.5], [0.2, 0.4]], lean: 2, flow: 0.08 });
  out.pull02 = hero({ legs: [[0.45, 0.5], [-0.4, 0.2]], arms: [[1.15, 0.5], [0.1, 0.5]], lean: 6, flow: 0.2, nod: 1 });
  out.pull03 = hero({ legs: [[0.5, 0.65], [-0.45, 0.3]], arms: [[0.55, 0.45], [-0.1, 0.6]], lean: 7, flow: 0.25, nod: 2 });
  loop("jump", 2, (p) => ({ legs: [[1.05, 1.65], [-0.45, 0.6]], arms: [[-0.8, 0.7], [1.8, 0.6]], lean: 3, flow: 0.4, rise: -0.12, sway: p, air: 6 }));
  loop("fall", 4, (p) => ({ legs: [[0.6, 0.85], [-0.4, 1.05]], arms: [[-1.7, -0.3], [2.0, 0.3]], lean: 1, flow: 0.3, rise: 0.62, sway: p * 2, air: 4 }));
  out.land01 = hero({ legs: [[1.3, 2.25], [-0.25, 1.55]], arms: [[0.1, 0.5], [-0.6, 0.4]], lean: 9, flow: 0.15, rise: 0.3, nod: 2 });
  out.land02 = hero({ legs: [[0.8, 1.25], [-0.35, 0.8]], arms: [[-0.1, 0.5], [-0.2, 0.4]], lean: 5, flow: 0.15, rise: 0.1, nod: 1 });
  loop("float", 6, (p) => ({ legs: [[0.35, 0.7], [-0.25, 0.6]], arms: [[-1.35 + Math.sin(p) * 0.1, -0.3], [1.5 + Math.sin(p) * 0.1, 0.3]], flow: 0.2, rise: 0.4, sway: p, air: 5 }));
  // where there is no gravity: along the rail, holding a crate, and pushing off
  loop("glide", 10, (p) => ({ legs: [[-0.5 + Math.sin(p) * 0.08, 0.55], [-0.82 - Math.sin(p) * 0.08, 0.35]], arms: [[1.15 + Math.sin(p) * 0.5, 0.3], [1.15 - Math.sin(p) * 0.5, 0.3]], lean: 9, flow: 0.7, rise: 0.25, sway: p, air: 9, nod: 1 }));
  loop("grip", 6, (p) => ({ legs: [[0.4, 0.9], [-0.15, 0.8]], arms: [[1.75 + Math.sin(p) * 0.04, 0.3], [0.7, 1.1]], flow: 0.18, rise: 0.3, sway: p, air: 6, glove: 1 }));
  out.shove01 = hero({ legs: [[0.9, 1.7], [0.45, 1.6]], arms: [[0.75, 1.5], [0.65, 1.5]], lean: 4, flow: 0.1, rise: 0.2, air: 8, glove: 1 });
  out.shove02 = hero({ legs: [[0.55, 0.9], [0.1, 0.9]], arms: [[1.6, 0.05], [1.48, 0.1]], lean: 1, flow: 0.05, rise: 0.3, sway: 1, air: 8, glove: 1 });
  loop("drift", 6, (p) => ({ legs: [[0.75 + Math.sin(p) * 0.05, 0.8], [0.3, 0.9]], arms: [[1.35 + Math.sin(p) * 0.08, 0.2], [1.0, 0.4]], lean: -3, flow: 0, rise: 0.38, sway: p, air: 7 }));
  // both hands on the big lever, with the wind of the fall in his hair and coat
  loop("brace", 8, (p) => ({ legs: [[0.52, 0.4], [-0.44, 0.14]], arms: [[1.5 + Math.sin(p) * 0.03, 0.3], [1.32 + Math.sin(p) * 0.03, 0.45]], lean: 5, breathe: Math.sin(p) * 0.6, flow: 0.22, rise: 0.62 + Math.sin(p * 2) * 0.05, sway: p * 2, nod: 1, glove: 1 }));
  return out;
}
