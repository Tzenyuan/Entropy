-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local circuit = require("physics.circuit")
local puzzle = require("data.the_broken_line")
local check, near = T.check, T.near

local ohms = {}
for _, lamp in ipairs(puzzle.lamps) do ohms[lamp] = puzzle.lamp end
local function lit(joined)                       -- how many lamps shine, and the current
	local links = {}
	for from, to in pairs(puzzle.fixed) do links[from] = to end
	for i, from in ipairs(puzzle.loose) do links[from] = joined[i] end
	local round = circuit.trace(links, "plus", "minus", ohms)
	if not round.closed then return 0, 0 end
	local path = circuit.path(puzzle.volts, round.parts)
	return path.short and 0 or #round.parts, path.short and 0 or path.amps, path.short
end

-- Every way of joining none, some or all of the three loose ends.
local posts = { false, unpack(puzzle.free) }
local whole, dark, partial, short = 0, true, 0, 0
for _, a in ipairs(posts) do for _, b in ipairs(posts) do for _, c in ipairs(posts) do
	local taken, twice = {}, false
	for _, p in ipairs({ a, b, c }) do if p then twice = twice or taken[p] taken[p] = true end end
	if not twice then
		local n, amps, over = lit({ a or nil, b or nil, c or nil })
		local all = a and b and c
		if n == 4 then whole = whole + 1 check("all four lamps get 2 amps", near(amps, 2)) end
		if n > 0 and n < 4 then partial = partial + 1 end
		if over then short = short + 1 end
		if n == 4 and not all then dark = false end
	end
end end end
check("two ways round light every lamp, and both use all three cables", whole == 2 and dark)
check("some loops miss lamps, so NOVA says how many", partial > 0)
check("the supply joined to itself is a short circuit", short > 0)
check("one gap keeps every lamp dark, even the ones before it", lit({ "lamp1", "lamp3", nil }) == 0 and lit({ "lamp1", nil, "minus" }) == 0)
check("the path the player is meant to find works", lit({ "lamp1", "lamp3", "minus" }) == 4)
local echoes = require("data.echoes")
T.spoken(20, puzzle.say, puzzle.hints, echoes.tower, echoes.first_suri)
T.finish()
