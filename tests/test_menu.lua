-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local settings = require("game.settings")
local quest = require("game.quest")
local state = require("game.state")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end

check("no goal while asleep", quest.current(state) == nil)
state.asleep = false
local steps = {
	{ "Get to the door", "seen", "drop_room" }, { "Open Dr Cole's lock", "solved", "the_drop" },
	{ "Go through the round door", "seen", "garden_room" }, { "Find a way through the garden", "solved", "the_heavy_switch" },
	{ "Go down to the trams", "seen", "hall_room" }, { "Stop the tram at the far platform", "solved", "the_runaway_cart" },
	{ "Go through to Workshop 3", "seen", "lift_room" }, { "Get the lift working", "solved", "dead_lift" },
	{ "Go through the top door", "seen", "gap_room" }, { "Cross the broken bridge", "solved", "the_gap" },
	{ "Go through the far door", "seen", "core_room" }, { "Stop the fall", "solved", "stop_the_fall" },
	{ "Go out into the city", "seen", "street_room" }, { "Find the way to the Energy Core", "seen", "hill_room" },
	{ "Open the first gate on Hill Street", "seen", "hill_gate" }, { "Open the second gate", "solved", "the_slope" }, { "Go on to the flywheel yard", "seen", "yard_room" },
	{ "Turn the first flywheel", "seen", "yard_gate" }, { "Turn the second flywheel", "solved", "the_flywheel" }, { "Go on to the post office", "seen", "post_room" },
	{ "Find something that can throw a parcel", "seen", "launcher" }, { "Send the first parcel up", "seen", "post_gate" }, { "Send the second parcel up", "solved", "the_spring_lift" }, { "Go on to the energy centre", "seen", "centre_room" },
	{ "Fill the first receiver", "seen", "centre_gate" }, { "Fill the second receiver", "solved", "the_rough_track" }, { "Go on to the Energy Core", "seen", "energy_room" },
	{ "Restart the Energy Core", "solved", "the_energy_core" }, { "Look in the desk drawer", "seen", "the_file" },
	{ "Go out through the storm shutter", "seen", "rim_room" }, { "Walk round the Rim", "seen", "wren_rim" },
	{ "Go in to the Signal Tower", "seen", "tower_room" }, { "Reconnect the tower", "solved", "the_broken_line" }, { "Look in Suri's bag", "seen", "multimeter" },
	{ "Go on to the dark door", "seen", "door_room" }, { "Draw the first bolt with 2 amps", "seen", "door_bolt" }, { "Draw the second bolt with 1 amp", "solved", "the_dark_door" },
	{ "Go out on to the bridge", "seen", "storm_room" }, { "Lower the first span", "seen", "first_span" }, { "Lower the second span", "solved", "the_burning_fuse" },
	{ "Go in to the Exchange", "seen", "exchange_room" }, { "Give both lamps 2 amps, on one path", "seen", "one_lit" }, { "Take one of the two lamps out", "solved", "one_path" }, { "Give each lamp its own path, then switch on", "seen", "two_lit" }, { "Take the harbour lamp out again", "solved", "two_paths" },
	{ "Go in to the Genesis Engine", "seen", "engine_room" }, { "Ride the lift to the top", "seen", "engine_lift" }, { "Throw the main switch shut", "seen", "engine_bar" }, { "Wake the three cores", "seen", "engine_core3" }, { "Tell the supply the total", "solved", "open_the_engine" }, { "Choose", "seen", "ended" },
}
for i, step in ipairs(steps) do
	check("goal " .. i .. ": " .. step[1], quest.current(state) == step[1])
	state[step[2]][step[3]] = true
end
check("then the chapter is over", quest.current(state) == nil)

local pages = require("game.pages")
check("every solved puzzle has a page, in order", table.concat(pages.list(state), " ") == table.concat(pages.PUZZLES, " "))
check("the newest puzzle page opens first", pages.newest(state) == #pages.PUZZLES)
state.seen.drawing1, state.seen.drawing4 = true, true
pages.added(state, "drawings")
check("Lucia's drawings have a page, and it opens after finding one", pages.list(state)[1] == "drawings" and pages.drawings(state) == 2 and pages.newest(state) == 1)
state.solved.the_drop = nil
pages.added(state, "drawings")
state.solved.the_drop = true
check("a newer puzzle page goes in front", pages.newest(state) == #pages.PUZZLES + 1)
state.seen.drawing1, state.seen.drawing4 = nil, nil
state.seen.scrap2 = true
check("the old recording has a page once a scrap is heard", pages.list(state)[1] == "scraps" and pages.scraps(state) == 1)
state.seen.scrap2 = nil
state.seen.day3 = true
check("the first radio adds the page about the seven days", pages.list(state)[1] == "seven_days" and pages.days(state) == 1)

state.held, state.at_wheel, state.xp, state.lift.height, state.menu = 1, "rig", 60, 16, true
state.new_game()
check("a new game forgets everything", state.held == nil and state.at_wheel == nil and state.xp == 0
	and state.lift.height == 0 and not next(state.solved) and not next(state.seen) and state.asleep)

check("the starting volume plays sounds as they were mixed", settings.volume("music") == 1)
settings.sound = 0
check("volume 0 is silent", settings.volume("sound") == 0 and not settings.change("sound", -1))
settings.music = settings.LOUDEST
check("volume stops at the loudest", not settings.change("music", 1) and settings.music == settings.LOUDEST)
settings.shake = 0
check("shake off means none", settings.shaking() == 0)
check("flashes start full, and can be softened", settings.flashing() == 1 and settings.change("flash", -1) and settings.flashing() < 0.5)
settings.flash = 0
check("flashes off means none", settings.flashing() == 0)

local file
sys = { get_save_file = function() return "settings" end, save = function(_, d) file = d return true end, load = function() return file or {} end }
settings.save()
settings.music, settings.sound, settings.shake, settings.flash = 1, 1, 1, 1
settings.load()
check("settings come back", settings.music == settings.LOUDEST and settings.sound == 0 and settings.shake == 0 and settings.flash == 0)
file = { music = 99, sound = "loud", shake = 0.5 }
settings.load()
check("damaged settings are ignored", settings.music == settings.LOUDEST and settings.sound == 0 and settings.shake == 0)
print(passed .. " tests passed")
