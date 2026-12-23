-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local ride = require("physics.ride")
local puzzle = require("data.the_rough_track")

local function go(height, track) return ride.trip({ mass = puzzle.cart, height = height, track = track, friction = puzzle.friction }) end
local t = go(10, 20)
check("500 J, less 10 N over 20 m, leaves 300 J", near(t.start, 500) and near(t.heat, 200) and near(t.arrives, 300))
for i, answer in ipairs({ 10, 12 }) do
	local r, good = puzzle.receivers[i], {}
	for _, h in ipairs(T.range(puzzle.hill.min, puzzle.hill.max, puzzle.hill.step)) do
		if energy.judge(go(h, r.track).arrives, r.goal, puzzle.slack) == "good" then good[#good + 1] = h end
	end
	check("receiver " .. i .. " fills only from " .. answer .. " m", #good == 1 and good[1] == answer)
end
check("starting with only the 300 J it wants isn't enough", near(go(6, 20).arrives, 100))
t = go(2, 20)
check("a weak start stops on the way, with everything turned to heat", not t.reaches and near(t.far, 10) and near(t.heat, t.start))
for _, metres in ipairs(puzzle.test.lengths) do
	t = go(puzzle.test.height, metres)
	check("the test track shows " .. metres * 10 .. " J of heat after " .. metres .. " m", near(t.heat, metres * 10) and near(t.heat + t.arrives, 200))
end
T.spoken(15, puzzle.say, puzzle.hints)
T.finish()
