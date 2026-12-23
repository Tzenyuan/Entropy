-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local spring = require("physics.spring")
local puzzle = require("data.the_spring_lift")

for i, shaft in ipairs(puzzle.shafts) do
	local good = {}
	for _, press in ipairs(T.range(puzzle.step, puzzle.max, puzzle.step)) do
		if energy.judge(spring.rise(puzzle.spring, press, shaft.mass), shaft.goal, puzzle.slack) == "good" then good[#good + 1] = press end
	end
	check("shaft " .. i .. " works only at " .. shaft.answer .. " m", #good == 1 and near(good[1], shaft.answer))
	check("  and it reaches the tray exactly", near(spring.rise(puzzle.spring, shaft.answer, shaft.mass), shaft.goal))
end
check("the higher tray needs a gentler press, so the first answer can't be copied", puzzle.shafts[2].answer < puzzle.shafts[1].answer and puzzle.shafts[2].goal > puzzle.shafts[1].goal)
check("the test socket stops short of both answers", puzzle.test.max < puzzle.shafts[2].answer)
check("pressed twice as far, it goes four times as high", near(spring.rise(2000, 0.2, 2), 4 * spring.rise(2000, 0.1, 2)))
T.spoken(22, puzzle.say, puzzle.hints)
T.finish()
