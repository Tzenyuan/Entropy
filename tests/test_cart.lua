-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local cart = require("physics.cart")
local puzzle = require("data.the_runaway_cart")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end
local function near(a, b, by) return math.abs(a - b) < (by or 0.001) end
local mass, push, scale = puzzle.mass.cart + puzzle.mass.player, puzzle.push, puzzle.scale
local test = puzzle.test

check("320 N on 160 kg gives 2 m/s²", cart.acceleration(push, mass) == 2)
for _, fps in ipairs({ 30, 60, 144 }) do
	local v, x = puzzle.start, 0
	for _ = 1, 10 * fps do local d v, d = cart.step(v, 0, mass, 1 / fps) x = x + d end
	check("with no push it still does 4 m/s after 10 s at " .. fps .. " fps", v == 4 and near(x, 40))
	v, x = 8, 0
	for _ = 1, 4 * fps do local d v, d = cart.step(v, -push, mass, 1 / fps) x = x + d end
	check("pushing back for 4 s stops it from 8 m/s in 16 m at " .. fps .. " fps", near(v, 0) and near(x, 16))
end
check("the Journal's numbers", cart.time_to_reach(4, 8, push, mass) == 2 and cart.stopping_distance(8, push, mass) == 16)

local function run(speeds, pushed) local ok, why = cart.passed(speeds, 3, test.goal, test.slack, pushed) return ok and "yes" or why end
check("the test passes at 8 with no push", run({ 8, 8, 8 }) == "yes" and run({ 8.3, 8.3, 8.3 }) == "yes")
check("it fails at 4, or if pushed, or if cut short", run({ 4, 4, 4 }) == "wrong_speed" and run({ 8, 8.1, 8.2 }, true) == "pushed" and run({ 8, 8 }) == "short")

local last = test.first + (test.posts - 1) * test.gap
check("the test ends before the far platform", last < puzzle.platforms[2].left)
check("there is just room to stop from 8 m/s after the last post", puzzle.stop.x + puzzle.stop.reach - last > 0 and (puzzle.stop.x - last) / scale > 14)
check("there is room to reach 8 m/s from the first platform", (test.first - 250) / scale > (8 * 8 - 4 * 4) / (2 * 2))
check("both platforms are on the track", puzzle.track.left < puzzle.platforms[1].left and puzzle.track.right > puzzle.platforms[2].right)

local notes = require("tests.notes")
local count = 0
for _, lines in pairs(puzzle.say) do
	for _, line in ipairs(lines) do
		if not notes.has(line.who .. ":** " .. line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count = count + 1
	end
end
for i, hint in ipairs(puzzle.hints) do if not notes.has(hint.text) then error("FAILED: hint " .. i) end end
check(count .. " lines " .. notes.result, count == 22)
print(passed .. " tests passed")
