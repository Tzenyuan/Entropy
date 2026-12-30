-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local save = require("game.save")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end

-- A fresh copy of the starting state, as when the page opens.
local function fresh()
	package.loaded["game.state"] = nil
	return require("game.state")
end

local played = fresh()
played.opening, played.asleep = false, false
played.place = { room = "lift", x = 1200.4, y = 576 }
played.solved.dead_lift, played.seen.waking, played.seen.lift_room = true, true, true
played.xp, played.hints = 60, 1
played.experiments = { { mass = 150, force = 1500, acceleration = 0 }, { mass = 150, force = 1800, acceleration = 2 } }
played.weighed[150] = true
played.held, played.shake = 2, 7

local back = fresh()
check("a saved game loads", save.unpack(save.pack(played), back))
check("XP and hints come back", back.xp == 60 and back.hints == 1)
check("finished puzzles and seen moments come back", back.solved.dead_lift and back.seen.waking and back.seen.lift_room)
check("the player's place comes back", back.place.room == "lift" and back.place.x == 1200 and back.place.y == 576)
check("the lift waits upstairs when the player is upstairs", back.lift.height == 16)
check("experiments come back in order", #back.experiments == 2 and back.experiments[2].force == 1800)
check("accelerations are worked out again", back.experiments[1].acceleration == 0 and back.experiments[2].acceleration == 2)
check("balanced masses are still known", back.weighed[150] and not back.weighed[100])
check("the opening doesn't play again", not back.opening and not back.asleep)
check("passing things are not saved", back.held == nil and back.shake == 0)

check("nothing saved: a new game", not save.unpack({}, fresh()))
check("a save from another version is ignored", not save.unpack({ version = 999 }, fresh()))

local early = fresh()
early.place = { room = "wake", x = 150, y = 64 }
back = fresh()
save.unpack(save.pack(early), back)
check("leaving during the first conversation plays it again", back.opening and back.asleep)

local odd = save.pack(played)
odd.solved = {}
back = fresh()
save.unpack(odd, back)
check("nobody is upstairs before the lift is fixed", back.place.y == 64 and back.lift.height == 0)

odd = save.pack(played)
odd.place, odd.xp, odd.experiments = { room = "nowhere" }, "many", { { mass = 0 }, "?" }
back = fresh()
check("a damaged save still opens", save.unpack(odd, back))
check("damaged parts go back to the start", back.place.room == "wake" and back.xp == 0 and #back.experiments == 0)

played.pushed["60"], played.pushed["240"] = true, true
played.place = { room = "gap", x = 1300, y = 80 }
back = fresh()
save.unpack(save.pack(played), back)
check("crates tried on the bridge come back", back.pushed["60"] and back.pushed["240"] and not back.pushed["120"])
check("nobody is over a gap they haven't crossed", back.place.x == 60 and back.place.y == 64)
played.seen.across = true
back = fresh()
save.unpack(save.pack(played), back)
check("after crossing, the player's place is kept", back.place.x == 1300)
check("the lift waits upstairs for the way back", back.lift.height == require("data.dead_lift").shaft.top)
played.place.x = 2000
back = fresh()
save.unpack(save.pack(played), back)
check("the second gap counts too", back.place.x == 60)

played.place = { room = "core", x = 380, y = 64 }
back = fresh()
save.unpack(save.pack(played), back)
check("nobody reaches the core before crossing the bridge", back.place.room == "gap" and back.place.x == 60)
played.solved.the_gap = true
back = fresh()
save.unpack(save.pack(played), back)
check("after the bridge, they continue beside the core", back.place.room == "core" and back.place.x == 380)

-- When to write. Pretend to be Defold's file functions.
local files, writes = nil, 0
sys = {
	get_save_file = function() return "save" end,
	save = function(_, data) files, writes = data, writes + 1 return true end,
	load = function() return files or {} end,
}
check("the first save is written", save.keep(played) and writes == 1)
save.keep(played)
check("nothing changed: nothing written", writes == 1)
played.xp = 65
save.keep(played)
check("a change is written", writes == 2 and files.xp == 65)
for _, moment in ipairs({ "busy", "riding", "asleep" }) do
	played.xp, played[moment] = played.xp + 5, true
	save.keep(played)
	check("no saving while " .. moment, writes == 2)
	played[moment] = false
end
sys.save = function() error("disk full") end
check("a failed save is reported, not a crash", save.keep(played) == false)
sys.load = function() error("broken file") end
check("an unreadable file is a new game", save.load(fresh()) == false)

-- Nobody may continue on the far side of something they haven't solved.
local function back_at(room, x, seen, solved)
	local s = fresh()
	seen.waking = true
	save.unpack({ version = 1, solved = solved, seen = seen, place = { room = room, x = x, y = 64 } }, s)
	return s.place.room == room and s.place.x
end
check("the garden: first gate shut", back_at("garden", 700, {}, {}) == 60)
check("the garden: first gate open", back_at("garden", 700, { garden_gate = true }, {}) == 700)
check("the garden: second gate shut", back_at("garden", 1235, { garden_gate = true }, {}) == 60)
check("the trams: far platform needs the tram", back_at("hall", 1400, {}, {}) == 60)
check("the trams: far platform once solved", back_at("hall", 1400, {}, { the_runaway_cart = true }) == 1400)
check("the city: only after the fall is stopped", back_at("street", 700, {}, { the_gap = true }) == false)
check("the city: open once the fall is stopped", back_at("street", 700, {}, { the_gap = true, stop_the_fall = true }) == 700)
check("the gangway: nobody stands on it before it is there", back_at("core", 735, {}, { the_gap = true }) == 60)
check("the gangway: kept once it is", back_at("core", 735, {}, { the_gap = true, stop_the_fall = true }) == 735)
local fallen = { the_gap = true, stop_the_fall = true }
check("Hill Street: first gate shut", back_at("hill", 1300, {}, fallen) == 60)
check("Hill Street: first gate open", back_at("hill", 1300, { hill_gate = true }, fallen) == 1300)
check("Hill Street: second gate shut", back_at("hill", 1720, { hill_gate = true }, fallen) == 60)
local over = { the_gap = true, stop_the_fall = true, the_slope = true }
check("the yard: only after Hill Street", back_at("yard", 200, {}, fallen) == false)
check("the yard: first gate shut", back_at("yard", 1300, {}, over) == 60)
check("the yard: first gate open", back_at("yard", 1300, { yard_gate = true }, over) == 1300)
check("the yard: second gate shut", back_at("yard", 1600, { yard_gate = true }, over) == 60)
over.the_flywheel = true
check("the post office: first shutter down", back_at("post", 1000, { launcher = true }, over) == 60)
check("the post office: first shutter up", back_at("post", 1000, { post_gate = true }, over) == 1000)
check("the post office: second shutter down", back_at("post", 1500, { post_gate = true }, over) == 60)
over.the_spring_lift = true
check("the energy centre: gate shut", back_at("centre", 1450, { centre_gate = true }, over) == 60)
over.the_rough_track = true
check("the energy centre: gate open", back_at("centre", 1450, { centre_gate = true }, over) == 1450)
check("the Energy Core: kept once the centre is done", back_at("energy", 1200, {}, over) == 1200)
over.the_energy_core = true
check("the Rim: not before the shutter has opened", back_at("rim", 900, { the_file = true }, over) == false)
check("the Rim: kept once it has", back_at("rim", 900, { the_file = true, way_in = true }, over) == 900)
over.way_in = nil
check("the Signal Tower: only after the Rim is open", back_at("tower", 700, {}, over) == false)
check("the Signal Tower: kept once it is", back_at("tower", 700, { way_in = true }, over) == 700)
over.way_in, over.multimeter = nil, nil
over.the_broken_line = true
check("the dark door: not without the Multimeter", back_at("door", 700, { way_in = true }, over) == false)
check("the dark door: kept with it", back_at("door", 700, { way_in = true, multimeter = true }, over) == 700)
over.the_dark_door = true
check("the bridge: first span up", back_at("storm", 800, {}, over) == 60)
check("the bridge: first span down", back_at("storm", 800, { first_span = true }, over) == 800)
check("the bridge: second span up", back_at("storm", 1300, { first_span = true }, over) == 60)
over.the_burning_fuse = true
check("the Exchange: kept", back_at("exchange", 700, {}, over) == 700)
over.one_path, over.two_paths = true, true
check("the Engine: nobody gets up without the lift", back_at("engine", 700, {}, over) == 60)
check("the Engine: upstairs is kept after the lift", back_at("engine", 700, { engine_lift = true }, over) == 700)
check("the Energy Core: not before", back_at("energy", 1200, {}, fallen) == false)
do                                               -- the chalkboards keep their rows, and damaged rows are dropped
	local s = fresh()
	s.tries = { hill = { { key = "5_20", "5 M", "20 KG", "10.0 M/S" } } }
	local kept = fresh()
	save.unpack(save.pack(s), kept)
	check("a room's chalkboard comes back", kept.tries.hill[1].key == "5_20" and kept.tries.hill[1][3] == "10.0 M/S")
	kept = fresh()
	check("a damaged chalkboard still opens", save.unpack({ version = 1, tries = { hill = { "?", {} }, yard = 7 } }, kept) and #kept.tries.hill == 0)
end
check("the glove is remembered", (function() local s = fresh() save.unpack({ version = 1, seen = { waking = true, glove = true } }, s) return s.glove == true end)())
do                                               -- closing the game in an ending comes back to the two switches
	local s = fresh()
	s.seen.engine_lift, s.solved.stop_the_fall = true, true
	s.place = { room = "engine", x = 1301, y = 256 }
	s.ending = { room = "ground", x = 700, y = 64 }
	local kept = fresh()
	save.unpack(save.pack(s), kept)
	check("an ending is never saved as the player's place", kept.place.room ~= "ground" and kept.ending == nil)
end
print(passed .. " tests passed")
