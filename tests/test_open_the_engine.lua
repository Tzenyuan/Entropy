-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local circuit = require("physics.circuit")
local energy = require("physics.energy")
local lift = require("physics.lift")
local spring = require("physics.spring")
local puzzle = require("data.open_the_engine")
local check, near = T.check, T.near

-- 1. The lift
local good, mass = {}, puzzle.mass.cage + puzzle.mass.player
for _, force in ipairs(T.range(puzzle.force.min, puzzle.force.max, puzzle.force.step)) do
	if lift.trip(mass, force, puzzle.shaft).outcome == "arrived" then good[#good + 1] = force end
end
check("only 3,300 newtons stops the lift at the top", #good == 1 and good[1] == puzzle.force.answer)
check("  which is its weight and enough for the brake's own 1 m/s2", lift.force_for(mass, puzzle.shaft.brake) == puzzle.force.answer)

-- 2. The spring
good = {}
for i = 1, math.floor(puzzle.press.max / puzzle.press.step + 0.5) do
	local press = i * puzzle.press.step
	if energy.judge(spring.rise(puzzle.spring, press, puzzle.bar), puzzle.clips, puzzle.slack) == "good" then good[#good + 1] = press end
end
check("only 0.6 metres throws the bar to its clips", #good == 1 and near(good[1], puzzle.press.answer))
check("  because both are 360 joules", near(spring.work(puzzle.spring, puzzle.press.answer), 360) and near(energy.height(puzzle.bar, puzzle.clips), 360))

-- 3. The cores
local paths = {}
for i, core in ipairs(puzzle.cores) do
	local fits = {}
	for _, ohms in ipairs(T.range(puzzle.coil.min, puzzle.coil.max, 1)) do if near(circuit.current(puzzle.volts, ohms), core.goal) then fits[#fits + 1] = ohms end end
	check("the " .. core.name .. " core takes " .. core.goal .. " amps only at " .. core.answer .. " ohms", #fits == 1 and fits[1] == core.answer)
	paths[i] = { core.answer }
end
local all = circuit.paths(puzzle.volts, paths)
check("the supply gives 9 amps in all", near(all.total, puzzle.total))
check("a new core never dims the one before", near(circuit.paths(puzzle.volts, { paths[1] })[1].amps, all[1].amps))
check("the third answer is the dark door's idea again", circuit.resistance_for(puzzle.volts, 2) == puzzle.cores[1].answer)
T.spoken(25, puzzle.say, puzzle.hints)
local finale = require("data.finale")
T.spoken(42, finale)
T.finish()
