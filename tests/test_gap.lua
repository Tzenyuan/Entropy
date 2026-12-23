-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local push = require("physics.push")
local puzzle = require("data.the_gap")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end
local function near(a, b) return math.abs(a - b) < 1e-9 end

local p, me = puzzle.push, puzzle.player
check("120 N for 1 s gives 60 kg a speed of 2 m/s", near(push.speed(60, p), 2))
check("120 kg gets 1 m/s, and 240 kg gets 0.5", near(push.speed(120, p), 1) and near(push.speed(240, p), 0.5))
for _, crate in ipairs(puzzle.crates) do
	check("mass x speed is equal both ways for " .. crate .. " kg", near(me * push.speed(me, p), crate * push.speed(crate, p)))
end

local far, speed = push.at(60, p, 0.5)
check("halfway through the push: 0.25 m at 1 m/s", near(far, 0.25) and near(speed, 1))
far, speed = push.at(60, p, 1)
check("as it ends: 1 m at 2 m/s", near(far, 1) and near(speed, 2))
far, speed = push.at(60, p, 6.5)
check("then the same speed for ever: 12 m after 6.5 s", near(far, 12) and near(speed, 2))
for _, d in ipairs({ 0.1, 1, 3, 12 }) do
	check("time and distance agree at " .. d .. " m", near(push.at(120, p, push.time_to(120, p, d)), d))
end

local answers = {}
for i, crossing in ipairs(puzzle.crossings) do
	for _, crate in ipairs(puzzle.crates) do
		local try = push.cross(crossing, p, me, crate, puzzle.stays_open)
		if try.outcome == "through" then
			check("gap " .. i .. " has only one answer", answers[i] == nil)
			answers[i] = crate
			check("and both arrive together", near(try.you, try.crate))
		end
	end
end
check("gap 1 needs 240 kg", answers[1] == 240)
check("gap 2 needs 120 kg, so the first answer can't be copied", answers[2] == 120)
local function outcome(i, crate) return push.cross(puzzle.crossings[i], p, me, crate, puzzle.stays_open).outcome end
check("a light crate opens the door too early", outcome(1, 60) == "crate_early" and outcome(1, 120) == "crate_early" and outcome(2, 60) == "crate_early")
check("a heavy crate can be too late", outcome(2, 240) == "crate_late")

local notes = require("tests.notes")
local count, all = 0, ""
local function spoken(lines)
	for _, line in ipairs(lines) do
		if not notes.has(line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count, all = count + 1, all .. line.text
	end
end
for _, lines in pairs(puzzle.say) do spoken(lines) end
spoken(puzzle.hints)
check(count .. " spoken lines " .. notes.result, count == 17)
check("NOVA's numbers match the puzzle", all:find("far door is " .. puzzle.crossings[1].door .. " metres")
	and all:find("plate is " .. puzzle.crossings[2].plate .. " metres behind you, not " .. puzzle.crossings[1].plate) and puzzle.stays_open == 1.5)
print(passed .. " tests passed")
