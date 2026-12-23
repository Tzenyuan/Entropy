-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local ride = require("physics.ride")
local spring = require("physics.spring")
local puzzle = require("data.the_energy_core")
local lift = require("data.the_spring_lift")
local city = require("data.city")
local drawings = require("data.drawings")
local echoes = require("data.echoes")

local function go(height, press)
	return ride.trip({ mass = puzzle.cart, height = height, push = spring.work(lift.spring, press), track = puzzle.track, friction = puzzle.friction })
end
local t = go(4, 0.5)
check("200 J of height and 250 J of spring, less 200 J of heat, is 250 J", near(t.start, 450) and near(t.heat, 200) and near(t.arrives, 250))
local good, tried = {}, 0
for _, h in ipairs(T.range(puzzle.hill.min, puzzle.hill.max, puzzle.hill.step)) do
	for _, press in ipairs(T.range(puzzle.press.min, puzzle.press.max, puzzle.press.step)) do
		tried = tried + 1
		if energy.judge(go(h, press).arrives, puzzle.goal, puzzle.slack) == "good" then good[#good + 1] = { h, press } end
	end
end
check("only 1 of " .. tried .. " settings works: 4 m and 0.5 m", #good == 1 and good[1][1] == 4 and near(good[1][2], 0.5))
check("the hill alone is never enough", go(puzzle.hill.max, 0).arrives < puzzle.goal)
check("the spring alone can't be set exactly right", (function() for _, p in ipairs(T.range(0, 0.8, 0.1)) do if energy.judge(go(0, p).arrives, puzzle.goal, puzzle.slack) == "good" then return false end end return true end)())
check("a new test and the answer both earn XP", puzzle.xp.new_test > 0 and puzzle.xp.solved > 0)
T.spoken(22, puzzle.say, puzzle.hints)
T.spoken(17, city)
T.spoken(12, drawings)
T.spoken(10, echoes.first_tomas, echoes.hill, echoes.yard, echoes.centre)
check("one drawing for each room", #drawings == 6)
T.finish()
