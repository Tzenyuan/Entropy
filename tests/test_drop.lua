-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local drop = require("physics.drop")
local puzzle = require("data.the_drop")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end
local function near(a, b, slack) return math.abs(a - b) < (slack or 1e-6) end

check("with no air, 5 m takes 1 s", near(drop.time(5), 1))
check("20 m takes 2 s: four times as far, only twice as long", near(drop.time(20), 2))
check("each second adds 10 m/s", drop.speed(1) == 10 and drop.speed(2) == 20)
check("after 2 s it has fallen 20 m", drop.depth(2) == 20)

local times = {}
for _, w in ipairs(puzzle.weights) do
	times[#times + 1] = drop.time(20, w.top)
	check("in air, " .. w.words .. " lands when its time says so", near(drop.depth(times[#times], w.top), 20, 1e-3))
	check("and never falls faster than its top speed", drop.speed(60, w.top) <= w.top)
end
check("in air, paper takes 3.5 s from 20 m", near(times[1], 3.5, 0.05))
check("the empty tin takes 2.3 s", near(times[2], 2.3, 0.05))
check("steel hardly notices the air", near(times[3], 2, 0.01))

-- Fall in small steps instead, to check the exact sums against plain ones.
local v, y, t, top = 0, 0, 0, puzzle.weights[1].top
while y < 20 do v = v + (10 - 10 * (v / top) ^ 2) * 0.0005; y = y + v * 0.0005; t = t + 0.0005 end
check("small steps give the same time for paper", near(t, times[1], 0.01))

local lock = puzzle.lock
local function try(a, b, ha, hb, air)
	local A, B = puzzle.weights[a], puzzle.weights[b]
	return drop.lock(drop.time(ha, air and A.top), drop.time(hb, air and B.top), lock.seconds, lock.slack, air)
end
local opens, wrong = 0, 0
for a = 1, 3 do for b = 1, 3 do for _, ha in ipairs(puzzle.heights) do for _, hb in ipairs(puzzle.heights) do
	if try(a, b, ha, hb, false) then
		opens = opens + 1
		if ha ~= 20 or hb ~= 20 then wrong = wrong + 1 end
	end
end end end end
check("with no air, any two weights open it from 20 m", opens == 9)
check("and no other heights do", wrong == 0)
local on_time, opened = 0, 0
for a = 1, 3 do for b = 1, 3 do for _, ha in ipairs(puzzle.heights) do for _, hb in ipairs(puzzle.heights) do
	local open, why = try(a, b, ha, hb, true)
	if open then opened = opened + 1 end
	if why == "air_inside" then on_time = on_time + 1 end
end end end end
check("with air in the tubes, nothing opens it", opened == 0)
check("paper at 10 m and steel at 20 m land on time, so the air is named", select(2, try(1, 3, 10, 20, true)) == "air_inside")
check("so is steel lowered to 20 m from the start", select(2, try(3, 1, 20, 10, true)) == "air_inside")
check("some tries in air do land on time", on_time > 0)
for _, why in ipairs({ "apart", "early_or_late", "air_inside" }) do
	check("NOVA has a line for " .. why, puzzle.say[why] and #puzzle.say[why] > 0)
end
check("paper and steel fail in air, even from 20 m", not try(1, 3, 20, 20, true))
check("different landings are named", select(2, try(1, 3, 20, 20, true)) == "apart")
check("the same landing at the wrong time is named", select(2, try(3, 3, 30, 30, false)) == "early_or_late")
local s = puzzle.start
check("it doesn't start solved", not try(s[1].weight, s[2].weight, puzzle.heights[s[1].height], puzzle.heights[s[2].height], true))

local notes = require("tests.notes")
local function spoken(name, lists)
	local count = 0
	for _, lines in pairs(lists) do
		for _, line in ipairs(lines) do
			if not notes.has(line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
			count = count + 1
		end
	end
	check(name .. ": " .. count .. " lines " .. notes.result, count > 0)
end
spoken("the drop", puzzle.say)
spoken("its hints", { puzzle.hints })
spoken("the Echoes", require("data.echoes"))
local records, lists = require("data.records"), {}
for i, r in ipairs(records) do lists[i] = r.lines end
spoken("the radios", lists)
check("there is a radio for each of the seven days", #records == 7)
print(passed .. " tests passed")
