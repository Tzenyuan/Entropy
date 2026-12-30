// Draws every picture in the game. Run from the project folder: node tools/art/make.mjs
// To draw only some of them, name their jobs: node tools/art/make.mjs street faces
// Pictures go to assets/art, and their matching light maps to assets/normal.
// Each job is separate, so four run side by side, each on its own processor core.
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { allFrames } from "./hero.mjs";
import * as prologue from "./prologue.mjs";
import * as hall from "./hall.mjs";
import * as garden from "./garden.mjs";
import * as city from "./city.mjs";
import * as lift from "./lift_room.mjs";
import * as screens from "./screens.mjs";
import * as wake from "./wake_room.mjs";
import * as menu from "./menu.mjs";
import * as life from "./life.mjs";
import * as gap from "./gap.mjs";
import * as drop from "./drop.mjs";
import * as people from "./people.mjs";
import * as core from "./core.mjs";
import * as ending from "./ending.mjs";
import * as aether from "./aether.mjs";
import * as faces from "./faces.mjs";
import * as street from "./street.mjs";
import * as machines from "./machines.mjs";
import * as hill from "./hill.mjs";
import * as yard from "./yard.mjs";
import * as post from "./post.mjs";
import * as centre from "./centre.mjs";
import * as energy from "./energy.mjs";
import * as rim from "./rim.mjs";
import * as wiring from "./wiring.mjs";
import * as tower from "./tower.mjs";
import * as door from "./door.mjs";
import * as bridge from "./bridge.mjs";
import * as exchange from "./exchange.mjs";
import * as engine from "./engine.mjs";
import * as folk from "./folk.mjs";
import * as morning from "./morning.mjs";
import * as notebook from "./notebook.mjs";
import { drawing, easel } from "./lucia.mjs";
import { font } from "./font.mjs";

const two = (n) => String(n).padStart(2, "0");
const each = (list) => { for (const name in list) save(name, list[name]); };
const made = [];
function save(name, picture) { made.push(name); picture.save(name); }

const JOBS = {
  hero: () => each(allFrames()),
  lift: () => { each({ ...lift.props(), ...lift.effects() }); save("lift_lower", lift.lower()); save("lift_upper", lift.upper()); },
  wake: () => { save("wake_room", wake.room()); save("slab_small", wake.slab(128, 60, 3)); save("slab_big", wake.slab(192, 70, 8)); save("iris", wake.iris()); },
  menu: () => { save("ledge", menu.ledge()); save("title", menu.title()); [5, 9, 14].forEach((s, i) => save("shard" + (i + 1), menu.shard(s, i + 4))); for (let i = 0; i < 10; i++) save("stare" + two(i + 1), menu.heroBack(i / 10 * Math.PI * 2)); },
  life: () => {
    each(life.robots());
    for (const [name, draw, count] of [["bird", life.bird, 6], ["drone", life.drone, 4], ["wave", life.wave, 16]]) for (let i = 0; i < count; i++) save(name + two(i + 1), draw(i));
    [0, 0, 0, 1, 1, 0, 2, 3, 2, 3, 0, 0].forEach((pose, i) => save("perch" + two(i + 1), life.perch(pose)));
  },
  gap: () => { save("gap_start", gap.start()); save("gap_middle", gap.middle()); save("gap_end", gap.end()); save("field", gap.field()); save("sheen", gap.sheen()); each(gap.props()); },
  people: () => { for (const kind of ["watch", "crate", "think", "boast", "heart", "feel", "meter", "fuse", "tired"]) for (let i = 0; i < 8; i++) save(`echo_${kind}0${i + 1}`, people.echo(kind, i)); save("radio", people.radio()); save("ui_cole", people.coleFace()); save("ui_radio", people.radioFace()); save("ui_suri", people.suriFace()); save("ui_message", people.messageFace()); },
  drop: () => each(drop.all()),
  garden: () => each(garden.all()),
  prologue: () => { const story = prologue.all(); for (const name in story) save("story_" + name, story[name]); },
  hall: () => each(hall.all()),
  core: () => each(core.all()),
  ending: () => { save("video_figure", ending.figure()); save("video_face", ending.figure(true)); save("video_static", ending.snow()); save("card_far", ending.cardFar()); save("card_near", ending.cardNear()); save("city_far", ending.cityFar()); save("city_near", ending.cityNear()); },
  city: () => {
    save("sky_near", city.sky(900, 420, 330)); save("sky", city.sky()); save("skyline", city.skyline());
    [[150, 240, 3], [110, 170, 4], [190, 300, 9], [84, 130, 12]].forEach(([w, h, seed], i) => save("tower" + (i + 1), city.building(w, h, seed)));
    [16, 26, 40].forEach((s, i) => save("rock" + (i + 1), city.rock(s, i + 2)));
  },
  screens: () => { for (const name of ["you", "nova", "frame", "key", "page", "liftSketch", "pushSketch", "stopSketch", "dropSketch", "switchSketch", "cartSketch"]) save("ui_" + name, screens[name]()); },
  fonts: () => { font("pixel", 1, 1); font("title", 2, 2); font("chalk", 1, 0); },
  // Chapter 2: the same city at sunset, then its rooms in play order.
  sunset: () => {
    save("sun_sky", city.sky(1010, 330, 236, city.SUNSET)); save("sun_skyline", city.skyline(city.SUNSET)); save("viaduct", aether.viaduct(city.SUNSET.far));
    [[150, 240, 3], [110, 170, 4], [190, 300, 9]].forEach(([w, h, seed], i) => save("sun_tower" + (i + 1), city.building(w, h, seed, city.SUNSET)));
    save("pulse_light", aether.pulse()); save("city_door", aether.cityDoor()); save("gangway", aether.gangway());
  },
  faces: () => { save("ui_wren", faces.wren()); save("ui_tomas", faces.tomas(people.G)); save("ui_file", faces.file()); for (let n = 1; n <= 6; n++) save("drawing" + n, drawing(n)); save("easel", easel()); },
  street: () => each(street.all()),
  machines: () => each(machines.all()),
  hill: () => each(hill.all()),
  yard: () => each(yard.all()),
  post: () => each(post.all()),
  centre: () => each(centre.all()),
  energy: () => each(energy.all()),
  // Chapter 3: night, close to the Engine.
  storm: () => { save("storm_sky", city.sky(800, 350, 320, city.STORM)); save("storm_skyline", city.skyline(city.STORM)); [16, 26, 40].forEach((s, i) => save("storm_rock" + (i + 1), city.rock(s, i + 12, city.STORM))); [[150, 240, 3], [110, 170, 4]].forEach(([w, h, seed], i) => save("storm_tower" + (i + 1), city.building(w, h, seed, city.STORM))); },
  rim: () => each(rim.all()),
  wiring: () => each(wiring.all()),
  tower: () => each(tower.all()),
  door: () => each(door.all()),
  bridge: () => each(bridge.all()),
  exchange: () => each(exchange.all()),
  engine: () => each(engine.all()),
  morning: () => each(morning.all()),
  folk: () => {
    for (const [who, pose, count] of [["tomas", "chair", 8], ["lucia", "walk", 8], ["lucia", "stand", 8], ["lucia", "chair", 8], ["wren", "haul", 8], ["wren", "carry", 8], ["baker", "walk", 8], ["clerk", "walk", 8], ["kid1", "floor", 8], ["kid2", "floor", 8], ["kid3", "floor", 8]]) for (let i = 0; i < count; i++) save(`${who}_${pose}${two(i + 1)}`, folk.folk(who, pose, i, count));
    save("ui_tomas_awake", folk.tomasFace()); save("ui_lucia", folk.luciaFace());
  },
  notebook: () => each(notebook.all()),
};

if (isMainThread) {
  const wanted = process.argv.slice(2), jobs = Object.keys(JOBS).filter((name) => !wanted.length || wanted.includes(name));
  const from = {};                              // two pictures with one name would overwrite each other
  const work = () => { const job = jobs.shift(); if (job) worker(job); };
  const worker = (job) => new Worker(new URL(import.meta.url), { argv: [job] }).on("error", (e) => { console.error(`${job}: ${e.stack}`); process.exit(1); }).on("message", (names) => {
    for (const name of names) { if (from[name]) { console.error(`Two pictures are called ${name}, in ${from[name]} and ${job}`); process.exitCode = 1; } from[name] = job; }
  }).on("exit", work);
  for (let i = 0; i < 4; i++) work();
} else { JOBS[process.argv[2]](); parentPort.postMessage(made); }
