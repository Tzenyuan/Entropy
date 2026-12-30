-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local circuit = require("physics.circuit")
local puzzle = require("data.the_burning_fuse")
local check, near = T.check, T.near

for i, span in ipairs(puzzle.spans) do
	local good, melts = {}, {}
	for _, ohms in ipairs(T.range(puzzle.coil.min, puzzle.coil.max, 1)) do
		local amps = circuit.current(span.volts, ohms)
		if circuit.holds(puzzle.fuse, amps) and amps >= puzzle.motor - 1e-9 then good[#good + 1] = ohms end
		if not circuit.holds(puzzle.fuse, amps) then melts[#melts + 1] = ohms end
	end
	check("span " .. i .. " lowers only at " .. span.answer .. " ohms", #good == 1 and good[1] == span.answer)
	check("  every smaller coil melts the fuse", #melts == span.answer - 1)
end
check("a fuse holds at exactly its own rating", circuit.holds(3, 3) and not circuit.holds(3, 3.01))
check("the first answer melts the second fuse, at 6 amps", near(circuit.current(puzzle.spans[2].volts, puzzle.spans[1].answer), 6))
check("the first setting is safe for both", circuit.holds(3, circuit.current(24, puzzle.coil.start)))
local echoes = require("data.echoes")
T.spoken(17, puzzle.say, puzzle.hints, echoes.storm)
T.finish()
