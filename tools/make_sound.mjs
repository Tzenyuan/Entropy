// Makes every sound in the game from maths. Run: node tools/make_sound.mjs
// Each sound is a function of time that returns a number between -1 and 1.
import { writeFileSync, mkdirSync } from "node:fs";
const RATE = 22050, TAU = Math.PI * 2, sin = (f, t) => Math.sin(TAU * f * t);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
const soft = (size) => { let v = 0; return () => (v += (rnd() - v) * size); };   // smaller size = darker noise
const fade = (t, inn, out, long) => Math.min(1, t / inn, (long - t) / out);
function save(name, long, f, loop = 0, RATE = 22050) {
  const n = Math.floor(RATE * long), extra = Math.floor(RATE * loop), s = new Float32Array(n + extra);
  for (let i = 0; i < s.length; i++) s[i] = f(i / RATE);
  for (let i = 0; i < extra; i++) { const k = i / extra; s[i] = s[i] * k + s[n + i] * (1 - k); }     // blend the end into the start
  let top = 0.01; for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(s[i]));
  const b = Buffer.alloc(44 + n * 2); b.write("RIFF"); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(s[i] / top * 30000), 44 + i * 2);
  writeFileSync(`assets/sound/${name}.wav`, b);
}
mkdirSync("assets/sound", { recursive: true });
const hit = (dark, drop, tone = 0, f = 80) => { const a = soft(dark); return (t) => a() * Math.exp(-t * drop) * 3 + sin(f * Math.exp(-t * 6) + 30, t) * tone * Math.exp(-t * drop * 0.6); };
save("step", 0.14, hit(0.25, 34, 0.5, 90)); save("jump", 0.2, ((a) => (t) => a() * Math.sin(Math.PI * t / 0.2) ** 2)(soft(0.35)));
save("thud", 0.4, hit(0.12, 13, 1.3, 95)); save("crash", 1.6, ((a, b) => (t) => a() * Math.exp(-t * 3.2) * 4 + b() * Math.exp(-t * 9) * 1.4 + (sin(143, t) + sin(211, t) + sin(397, t) * 0.6) * 0.3 * Math.exp(-t * 4) + sin(46, t) * Math.exp(-t * 3))(soft(0.08), soft(0.7)));
save("click", 0.05, ((a) => (t) => a() * Math.exp(-t * 150) + sin(1500, t) * 0.5 * Math.exp(-t * 170))(soft(0.8)));
save("clunk", 0.4, ((a) => (t) => a() * Math.exp(-t * 28) * 2 + (sin(118, t) + sin(263, t) * 0.6 + sin(417, t) * 0.3) * Math.exp(-t * 14) + (t > 0.09 ? sin(182, t) * Math.exp(-(t - 0.09) * 20) : 0))(soft(0.3)));
save("chalk", 0.42, ((a) => (t) => a() * (0.4 + 0.6 * Math.abs(sin(11, t))) * fade(t, 0.03, 0.12, 0.42))(soft(0.9)));
save("lift_up", 0.6, (t) => sin(260 + t * 420, t) * 0.5 * fade(t, 0.05, 0.4, 0.6) + sin(520 + t * 840, t) * 0.2 * fade(t, 0.2, 0.3, 0.6));
save("rumble", 3, ((a, b) => (t) => (a() * 5 + sin(38, t) * 0.4 * (1 + b() * 4)) * fade(t, 0.25, 1.9, 3))(soft(0.02), soft(0.01)));
save("hum", 1, (t) => { let v = 0; for (let k = 1; k < 9; k++) v += sin(55 * k, t) / k * (k % 2 ? 1 : 0.55); return v + sin(110, t) * 0.3 * (1 + sin(7, t) * 0.4); });
save("wind", 8, ((a, b) => (t) => a() * (0.6 + b() * 9))(soft(0.045), soft(0.0006)), 1.5);
save("blip_nova", 0.05, (t) => (sin(720, t) + sin(1080, t) * 0.4) * fade(t, 0.004, 0.03, 0.05)); save("blip_you", 0.05, (t) => Math.sign(sin(230, t)) * 0.4 * fade(t, 0.004, 0.03, 0.05));
save("chirp", 0.34, (t) => (t < 0.13 ? sin(900 + t * 3200, t) * fade(t, 0.01, 0.05, 0.13) : t > 0.17 ? sin(1300 + Math.sin(t * 60) * 60, t) * 0.8 * fade(t - 0.17, 0.01, 0.1, 0.17) : 0));
save("flutter", 0.6, ((a) => (t) => a() * Math.max(0, Math.sin(TAU * 15 * t)) ** 2 * (1 - t / 0.6))(soft(0.4)));
save("page", 0.35, ((a) => (t) => a() * Math.sin(Math.PI * t / 0.35) ** 1.5 * (0.5 + t * 3))(soft(0.6))); save("door", 0.8, ((a) => (t) => (a() * 1.4 + sin(64 + t * 24, t) * 0.4) * fade(t, 0.08, 0.3, 0.8) + (t > 0.6 ? sin(90, t) * Math.exp(-(t - 0.6) * 20) : 0))(soft(0.12)));
save("shove", 0.7, ((a) => (t) => a() * Math.sin(Math.PI * Math.min(1, t / 0.7)) ** 2 * 2 + sin(150 - t * 90, t) * 0.5 * Math.exp(-t * 7))(soft(0.16)));
save("net", 0.8, ((a) => (t) => a() * Math.exp(-t * 12) * 1.5 + sin(92 + Math.sin(t * 38) * 16, t) * Math.exp(-t * 5))(soft(0.3)));
save("hatch", 0.5, ((a) => (t) => a() * 1.5 * fade(t, 0.02, 0.2, 0.5) + sin(180 + t * 260, t) * 0.25 * fade(t, 0.02, 0.2, 0.5))(soft(0.3)));
save("whoosh", 0.9, ((a) => (t) => a() * Math.sin(Math.PI * Math.min(1, t / 0.9)) ** 3 * (1 + t) * 2)(soft(0.09)));
save("snap", 1.2, ((a, b) => (t) => b() * Math.exp(-t * 40) * 2 + (sin(620, t) + sin(947, t) * 0.7 + sin(1531, t) * 0.5) * 0.4 * Math.exp(-t * 6) + a() * 4 * Math.exp(-t * 5))(soft(0.06), soft(0.9)));
save("clamp", 1.6, ((a) => (t) => a() * Math.exp(-t * 11) * 4 + (sin(98, t) + sin(147, t) * 0.8 + sin(233, t) * 0.5 + sin(391, t) * 0.25) * 0.6 * Math.exp(-t * 3.2) + sin(44, t) * Math.exp(-t * 5))(soft(0.1)));
save("static", 1.2, ((a) => (t) => a() * (0.5 + 0.5 * Math.sign(Math.sin(t * 91) + Math.sin(t * 37.3))) * fade(t, 0.01, 0.25, 1.2))(soft(0.85)));
save("shutdown", 1.8, (t) => { const f = 260 * Math.exp(-t * 1.5); let v = 0; for (let k = 1; k < 7; k++) v += Math.sin(TAU * k * 260 * (1 - Math.exp(-t * 1.5)) / 1.5) / k; return v * fade(t, 0.01, 0.9, 1.8) * (f > 0 ? 1 : 0); });
save("old_voice", 0.09, ((a) => (t) => (Math.sign(sin(118, t)) * 0.5 + a() * 0.6) * fade(t, 0.006, 0.05, 0.09))(soft(0.5)));
save("hiss", 1.5, ((a) => (t) => a() * fade(t, 0.12, 0.7, 1.5) * 1.6)(soft(0.75)));
save("clink", 0.6, (t) => (sin(2100, t) + sin(3170, t) * 0.7 + sin(4730, t) * 0.4) * Math.exp(-t * 13) + sin(900, t) * 0.4 * Math.exp(-t * 30));
save("gravity", 0.7, (t) => (sin(150 - t * 60, t) * 0.8 + sin(225 - t * 90, t) * 0.4 + sin(75, t) * 0.7) * fade(t, 0.02, 0.5, 0.7) * (0.75 + 0.25 * sin(22, t)));
save("croak", 0.3, ((a) => (t) => (Math.sign(sin(105 + t * 60, t)) * 0.5 + a()) * (0.5 + 0.5 * Math.sign(sin(34, t))) * fade(t, 0.02, 0.1, 0.3))(soft(0.3)));
save("alarm", 0.5, (t) => (Math.sign(sin(196, t)) * 0.4 + sin(147, t) * 0.6) * (t % 0.25 < 0.17 ? 1 : 0) * fade(t, 0.01, 0.06, 0.5));
save("water", 6, ((a, b, c) => (t) => a() * (0.7 + b() * 6) + c() * 0.25)(soft(0.3), soft(0.002), soft(0.9)), 1);
save("meow", 0.5, (t) => { const f = 520 + 260 * Math.sin(Math.PI * t / 0.5) ** 0.8; return (sin(f, t) * 0.6 + sin(f * 2, t) * 0.35 + sin(f * 3, t) * 0.15) * fade(t, 0.05, 0.25, 0.5); });
save("shimmer", 2.2, (t) => { let v = 0; for (let k = 0; k < 7; k++) { const at = k * 0.13; if (t > at) v += sin([660, 880, 990, 1320, 1485, 1760, 1980][k] * (1 + 0.004 * Math.sin(t * 9 + k)), t) * Math.exp(-(t - at) * 2.6) * 0.4; } return v * fade(t, 0.02, 0.8, 2.2); });
save("blip_echo", 0.09, (t) => (sin(880, t) * 0.6 + sin(1320, t) * 0.4) * fade(t, 0.01, 0.06, 0.09));
save("static_blip", 0.07, ((a) => (t) => a() * fade(t, 0.004, 0.04, 0.07))(soft(0.6)));
const bell = (f, t) => (t < 0 ? 0 : (sin(f, t) + sin(f * 2.01, t) * 0.35 * Math.exp(-t * 4) + sin(f * 3.9, t) * 0.12 * Math.exp(-t * 9)) * Math.exp(-t * 2.6) * Math.min(1, t * 200));
const N = (n) => 440 * 2 ** ((n - 69) / 12);                                     // piano key numbers to pitch
save("chime", 1.4, (t) => bell(N(74), t) + bell(N(81), t - 0.1) * 0.9);
const pad = (n, t, k = 1) => { let v = 0; for (const d of [-0.004, 0.003]) for (let h = 1; h < 6; h++) v += sin(N(n) * h * (1 + d), t) / h ** 1.7; return v * k; };
save("swell", 8, (t) => fade(t, 1.8, 4.5, 8) * [50, 57, 62, 66, 69].reduce((v, n, i) => v + pad(n, t, 0.3 + (i > 2) * Math.min(1, t / 3) * 0.2), 0) + [74, 78, 81, 86].reduce((v, n, i) => v + bell(N(n), t - 1 - i * 0.35) * 0.5, 0));
// The music: four slow chords under a broken music-box tune.
const CHORDS = [[38, 53, 57, 60], [34, 53, 58, 62], [41, 53, 57, 64], [36, 52, 55, 60]], TUNE = [[0.5, 77], [2, 76], [3, 72], [6, 69], [8.5, 74], [10, 77], [11, 81], [16.5, 79], [18, 77], [19, 72], [22, 76], [25, 72], [26.5, 69], [29, 67]];
save("music", 32, (t) => {
  let v = 0; for (let k = -1; k < 5; k++) { const a = t - k * 8, on = Math.max(0, Math.min(1, (a + 1.2) / 2.4, (9.2 - a) / 2.4)); if (on) for (const n of CHORDS[(k + 4) % 4]) v += pad(n, t, on * (n < 45 ? 0.5 : 0.2)); }
  for (const [at, n] of TUNE) for (const [wait, k] of [[0, 0.42], [0.75, 0.17], [1.5, 0.08]]) for (const wrap of [0, 32]) { const a = t - at - wait + wrap; if (a > 0 && a < 4) v += bell(N(n), a) * k; }
  return v;
}, 0.5);
// Layers that play over the music, each as long as the tune, so rooms can have
// their own mood without the music ever stopping. They follow its four chords.
const chord = (t) => CHORDS[Math.floor(t / 8) % 4], pluck = (f, a) => (a < 0 ? 0 : (sin(f, a) + sin(f * 2, a) * 0.3 * Math.exp(-a * 5)) * Math.exp(-a * 3.2) * Math.min(1, a * 160));
save("harp", 32, (t) => { let v = 0; for (let k = 0; k < 5; k++) { const step = Math.floor(t * 2) - k, a = t - step / 2; if (step < 0) continue; const c = chord(step / 2 + 0.01), n = c[1 + [0, 1, 2, 1, 2, 0, 1, 2][step % 8] % 3] + (step % 8 > 3 ? 12 : 0) + 12; v += pluck(N(n), a) * (step % 4 === 0 ? 0.55 : 0.32); } return v; }, 0, 22050);
save("pulse", 32, ((a) => (t) => { const b = t % 0.5, c = chord(t), n = c[0] + (Math.floor(t * 2) % 4 === 3 ? 7 : 0); return (Math.sign(sin(N(n), t)) * 0.16 + sin(N(n), t) * 0.7) * Math.exp(-b * 6) * Math.min(1, b * 120) + a() * Math.exp(-((t + 0.25) % 0.5) * 60) * 0.35; })(soft(0.85)), 0, 11025);
save("drums", 32, ((a, b) => (t) => { const m = t % 2, thump = (x) => (x < 0 ? 0 : sin(46 + 40 * Math.exp(-x * 26), x) * Math.exp(-x * 7)); return thump(m) + thump(m - 0.34) * 0.7 + thump(m - 1.5) * 0.35 + b() * 3 * (0.12 + 0.1 * Math.sin(TAU * t / 8)) + sin(N(chord(t)[0]) , t) * (0.5 + 0.5 * sin(6, t)) * 0.14; })(soft(0.5), soft(0.03)), 0, 11025);
save("sparkle", 0.7, (t) => [86, 90, 93, 98].reduce((v, n, i) => v + bell(N(n), t - i * 0.055) * 0.5, 0) * fade(t, 0.001, 0.25, 0.7));
// Chapter 2: the same tune, warmer. Slow strings that swell with each chord,
// and a soft clock under them that never quite keeps going.
save("strings", 32, (t) => {
  let v = 0; for (let k = -1; k < 5; k++) { const a = t - k * 8, on = Math.max(0, Math.min(1, (a + 0.8) / 3, (9.4 - a) / 2.6)); if (!on) continue; const c = CHORDS[(k + 4) % 4], swell = 0.55 + 0.45 * Math.sin(Math.PI * clampTo(a / 8)) ** 2;
    for (const [n, g] of [[c[1], 0.5], [c[2] + 12, 0.34], [c[3] + 12, 0.3], [c[0] + 12, 0.45]]) for (const d of [-0.0035, 0.0005, 0.004]) { const f = N(n) * (1 + d), wob = 0.012 * Math.sin(TAU * 5.1 * t + n); for (let h = 1; h < 7; h++) v += Math.sin(TAU * f * h * t + wob * h * 6) / h ** 1.5 * g * on * swell * 0.4; } }
  return v;
}, 0.5);
save("ticks", 32, ((a) => (t) => { const step = Math.floor(t * 2), b = t % 0.5, skip = step % 16 === 13 || step % 16 === 15, c = chord(t); return (skip ? 0 : (a() * Math.exp(-b * 90) * 0.5 + sin(step % 2 ? 1650 : 1980, b) * 0.35 * Math.exp(-b * 60))) + (step % 4 === 0 ? pluck(N(c[0] + 12), b) : step % 8 === 6 ? pluck(N(c[1]), b) * 0.8 : 0) * 1.3; })(soft(0.8)));
save("blip_wren", 0.055, ((a) => (t) => (Math.sign(sin(340, t)) * 0.35 + sin(510, t) * 0.3 + a() * 0.35) * fade(t, 0.004, 0.03, 0.055))(soft(0.7)));
// Chapter 3: thunder a long way off, somebody humming the tune, and a layer
// for the storm: thin high notes that answer each other, like signals.
save("thunder", 3.6, ((a, b) => (t) => (a() * 6 + sin(34, t) * 0.3) * fade(t, 0.5, 2.6, 3.6) * (0.5 + 0.5 * Math.abs(b() * 14)))(soft(0.012), soft(0.004)), 0, 11025);
save("humming", 4.8, ((a) => (t) => { let v = 0; for (const [at, long, n, bent] of [[0.1, 0.5, 65, 0], [0.7, 0.5, 64, 0.2], [1.3, 0.8, 60, 0], [2.3, 0.4, 65, 0], [2.8, 0.5, 63, 0.55], [3.6, 0.35, 65, 0], [4.0, 0.7, 64, 0.1]]) { const s = t - at; if (s < 0 || s > long) continue; const f = N(n + bent) * (1 + 0.006 * Math.sin(TAU * 5.4 * s)); v += (sin(f, s) + sin(f * 2, s) * 0.35 + sin(f * 3, s) * 0.1 + a() * 0.25) * fade(s, 0.07, 0.12, long); } return v; })(soft(0.2)));
save("signal", 32, ((a) => (t) => { let v = 0; for (let k = 0; k < 4; k++) { const step = Math.floor(t * 4) - k, s = t - step / 4; if (step < 0) continue; const c = chord(step / 4 + 0.01), on = [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0][step % 16]; if (on) v += pluck(N(c[1 + (step * 5) % 3] + 24), s) * (step % 32 > 15 ? 0.3 : 0.5); } const c = chord(t); return v + (sin(N(c[0] + 12), t) + sin(N(c[0] + 12) * 1.004, t)) * 0.16 + a() * 0.05 * (1 + sin(0.25, t)); })(soft(0.9)), 0, 11025);
function clampTo(v) { return Math.max(0, Math.min(1, v)); }
