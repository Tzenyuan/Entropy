-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local ride = require("physics.ride")
local puzzle = require("data.the_slope")

local function speed(height, load) return ride.trip({ mass = puzzle.cart + load * puzzle.load, height = height, track = 25 }).bottom end
check("5 m gives 10 m/s, and 20 m gives 20 m/s", near(speed(5, 0), 10) and near(speed(20, 0), 20))
local same = true
for _, h in ipairs(T.range(puzzle.big.min, puzzle.big.max, puzzle.big.step)) do
	for load = 1, 2 do if math.abs(speed(h, load) - speed(h, 0)) > 1e-9 then same = false end end
end
check("the load never changes the speed", same)

for i, answer in ipairs({ 5, 20 }) do
	local right, wrong = 0, 0
	for _, h in ipairs(T.range(puzzle.big.min, puzzle.big.max, puzzle.big.step)) do
		for load = 0, 2 do
			if energy.judge(speed(h, load), puzzle.gates[i].goal, puzzle.slack) == "good" then
				if h == answer then right = right + 1 else wrong = wrong + 1 end
			end
		end
	end
	check("gate " .. i .. " opens only from " .. answer .. " m, with any load", right == 3 and wrong == 0)
end
check("twice the first height is not enough for the second gate", energy.judge(speed(10, 0), 20, puzzle.slack) == "low")
check("the small hill stops far below the second answer", puzzle.small[#puzzle.small] == 5)
local pairs_found = 0
for _, a in ipairs(puzzle.small) do for _, b in ipairs(puzzle.small) do if near(b, a * 4) then pairs_found = pairs_found + 1 check(b .. " m is twice as fast as " .. a .. " m", near(speed(b, 0), 2 * speed(a, 0))) end end end
check("the small hill has two pairs to compare", pairs_found == 2)
T.spoken(18, puzzle.say, puzzle.hints)
T.finish()
