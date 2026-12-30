-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local circuit = require("physics.circuit")
local puzzle = require("data.the_dark_door")
local check, near = T.check, T.near

for i, bolt in ipairs(puzzle.bolts) do
	local good = {}
	for _, ohms in ipairs(T.range(puzzle.coil.min, puzzle.coil.max, 1)) do
		if near(circuit.current(puzzle.volts, ohms), bolt.goal) then good[#good + 1] = ohms end
	end
	check("bolt " .. i .. " opens only at " .. bolt.answer .. " ohms", #good == 1 and good[1] == bolt.answer)
	check("  which is voltage divided by current", circuit.resistance_for(puzzle.volts, bolt.goal) == bolt.answer)
end
check("the bench stops at half the door's voltage, so it can't be copied", puzzle.bench.max == puzzle.volts / 2)
check("3 ohms gives 2 amps on the bench, and too much at the door", near(circuit.current(6, 3), 2) and circuit.current(puzzle.volts, 3) > 2)
check("half the current needs twice the resistance", puzzle.bolts[2].answer == 2 * puzzle.bolts[1].answer)
check("the first setting on the door opens nothing", circuit.current(puzzle.volts, puzzle.coil.start) ~= 2)
T.spoken(10, puzzle.say, puzzle.hints)
T.finish()
