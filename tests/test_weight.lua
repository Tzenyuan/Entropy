-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local weight = require("physics.weight")
local movement = require("player.movement")
local puzzle = require("data.the_heavy_switch")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end
local small, big = puzzle.crates[1].mass, puzzle.crates[2].mass
local one, two = puzzle.switches[1], puzzle.switches[2]
local g = puzzle.gravity

check("60 kg at 10 N/kg weighs 600 N", weight.weight(60, 10) == 600)
check("60 kg at 4 N/kg weighs 240 N", weight.weight(60, 4) == 240)
check("normal gravity in the room matches the player's", 10 * weight.PIXELS == movement.GRAVITY)

local function opens(mass, switch)               -- every setting of the glove that works
	local out = {}
	for n = g.least, g.most do if weight.press(weight.weight(mass, n), switch.needs, switch.most) == "good" then out[#out + 1] = n end end
	return table.concat(out, " ")
end
check("the first switch needs 10 N/kg or more", opens(small, one) == "10 11 12")
check("the second needs exactly 5 N/kg", opens(big, two) == "5")
check("neither switch opens at the starting gravity", weight.weight(small, g.start) < one.needs and weight.weight(big, g.start) < two.needs)
check("4 N/kg is too little and 6 is too much", weight.press(480, two.needs, two.most) == "too_little" and weight.press(720, two.needs, two.most) == "too_much")

check("the small crate can be lifted up to 8 N/kg", weight.can_lift(small, 8, puzzle.strength) and not weight.can_lift(small, 9, puzzle.strength))
check("the big crate can be lifted up to 4 N/kg", weight.can_lift(big, 4, puzzle.strength) and not weight.can_lift(big, 5, puzzle.strength))
local step = puzzle.ledge.top - 64
check("the ledge can be reached at 4 N/kg", weight.jump(movement.JUMP_SPEED, 4) > step + 15)
check("but not at 5", weight.jump(movement.JUMP_SPEED, 5) < step)

local body = movement.new()
body.on_ground = true
local y, first = 0, true
repeat
	local _, dy = movement.step(body, { direction = 0, pressed = first, held = true, gravity = 4 * weight.PIXELS }, 1 / 60)
	body.on_ground, first, y = false, false, y + dy
until body.vy <= 0
check("the player really jumps that high", math.abs(y - weight.jump(movement.JUMP_SPEED, 4)) < 2)
check("the note about the Moon is right", math.abs(weight.weight(60, 1.6) - 96) < 0.001 and weight.jump(movement.JUMP_SPEED, 1.6) > 60)

local notes = require("tests.notes")
local count = 0
local function spoken(lines)
	for _, line in ipairs(lines) do
		if not notes.has(line.who .. ":** " .. line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count = count + 1
	end
end
for _, lines in pairs(puzzle.say) do spoken(lines) end
spoken(puzzle.glove)
for i, hint in ipairs(puzzle.hints) do if not notes.has(hint.text) then error("FAILED: hint " .. i) end end
check(count .. " lines " .. notes.result, count == 19)
print(passed .. " tests passed")
