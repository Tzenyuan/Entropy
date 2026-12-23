-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local puzzle = require("data.the_flywheel")

for i, answer in ipairs({ { 2, 20 }, { 4, 20 } }) do
	local good = {}
	for _, mass in ipairs(puzzle.balls) do for _, speed in ipairs(puzzle.speeds) do
		if energy.judge(energy.motion(mass, speed), puzzle.wheels[i].goal, puzzle.slack) == "good" then good[#good + 1] = mass .. " kg at " .. speed end
	end end
	check("wheel " .. i .. " turns only for " .. answer[1] .. " kg at " .. answer[2] .. " m/s", #good == 1 and good[1] == answer[1] .. " kg at " .. answer[2])
end
local most = 0
for _, mass in ipairs(puzzle.balls) do for _, speed in ipairs(puzzle.test) do most = math.max(most, energy.motion(mass, speed)) end end
check("the test wheel stops below both answers", most < puzzle.wheels[1].goal)
check("the test shows twice the mass, and twice the speed", near(energy.motion(2, 10), 100) and near(energy.motion(4, 10), 200) and near(energy.motion(2, 5) * 4, 100))
T.spoken(17, puzzle.say, puzzle.hints)
T.finish()
