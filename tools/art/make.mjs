// Draws every picture in the game. Run from the project folder: node tools/art/make.mjs
// Pictures go to assets/art, and their matching light maps to assets/normal.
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
import { font } from "./font.mjs";

const all = { ...allFrames(), ...lift.props(), ...lift.effects() };
const used = new Set();                       // two pictures with one name would overwrite each other
function save(name, picture) {
  if (used.has(name)) throw new Error(`Two pictures are called ${name}`);
  used.add(name); picture.save(name);
}
for (const name in all) save(name, all[name]);
save("lift_lower", lift.lower()); save("lift_upper", lift.upper());
save("wake_room", wake.room()); save("slab_small", wake.slab(128, 60, 3)); save("slab_big", wake.slab(192, 70, 8)); save("iris", wake.iris());
save("ledge", menu.ledge()); save("title", menu.title()); [5, 9, 14].forEach((s, i) => save("shard" + (i + 1), menu.shard(s, i + 4)));
for (let i = 0; i < 10; i++) save(`stare${String(i + 1).padStart(2, "0")}`, menu.heroBack(i / 10 * Math.PI * 2));
const robots = life.robots(); for (const name in robots) save(name, robots[name]);
for (const [name, draw, count] of [["bird", life.bird, 6], ["drone", life.drone, 4], ["wave", life.wave, 16]]) for (let i = 0; i < count; i++) save(name + String(i + 1).padStart(2, "0"), draw(i));
[0, 0, 0, 1, 1, 0, 2, 3, 2, 3, 0, 0].forEach((pose, i) => save("perch" + String(i + 1).padStart(2, "0"), life.perch(pose)));
save("gap_start", gap.start()); save("gap_middle", gap.middle()); save("gap_end", gap.end()); save("field", gap.field()); save("sheen", gap.sheen());
const adrift = gap.props(); for (const name in adrift) save(name, adrift[name]);
for (const kind of ["watch", "crate", "think"]) for (let i = 0; i < 8; i++) save(`echo_${kind}0${i + 1}`, people.echo(kind, i));
save("radio", people.radio()); save("ui_cole", people.coleFace()); save("ui_radio", people.radioFace()); save("ui_message", people.messageFace());
const tubes = drop.all(); for (const name in tubes) save(name, tubes[name]);
const green = garden.all(); for (const name in green) save(name, green[name]);
const story = prologue.all(); for (const name in story) save("story_" + name, story[name]);
const trams = hall.all(); for (const name in trams) save(name, trams[name]);
const well = core.all(); for (const name in well) save(name, well[name]);
save("video_figure", ending.figure()); save("video_static", ending.snow());
save("card_far", ending.cardFar()); save("card_near", ending.cardNear());
save("sky_near", city.sky(900, 420, 330)); save("sky", city.sky()); save("skyline", city.skyline());
[[150, 240, 3], [110, 170, 4], [190, 300, 9], [84, 130, 12]].forEach(([w, h, seed], i) => save("tower" + (i + 1), city.building(w, h, seed)));
[16, 26, 40].forEach((s, i) => save("rock" + (i + 1), city.rock(s, i + 2)));
for (const name of ["you", "nova", "frame", "key", "page", "liftSketch", "pushSketch", "stopSketch", "dropSketch", "switchSketch", "cartSketch"]) save("ui_" + name, screens[name]());
font("pixel", 1, 1); font("title", 2, 2); font("chalk", 1, 0);
