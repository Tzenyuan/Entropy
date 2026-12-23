-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local fall = require("physics.fall")
local lift = require("physics.lift")
local puzzle = require("data.stop_the_fall")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end
local function near(a, b) return math.abs(a - b) < 1e-6 end

local mass, start = puzzle.mass, puzzle.force.start
check("the platform weighs 50,000 N", lift.weight(mass) == 50000)
check("60,000 N slows it by 2 m/s each second", fall.slowing(mass, 60000) == 2 and puzzle.safe == 2)
check("40,000 N makes it 2 m/s faster each second", fall.slowing(mass, 40000) == -2)
check("the lever starts balanced", fall.slowing(mass, start) == 0)

local function run(body, force, seconds, frames)
	for _ = 1, seconds * frames do fall.step(body, mass, force, 1 / frames) end
	return body
end
local body = run({ depth = 0, speed = 0 }, 0, puzzle.snap, 60)
check("0.6 s of free fall gives 6 m/s after 1.8 m", near(body.speed, 6) and near(body.depth, 1.8))
body = run({ depth = 0, speed = 6 }, start, 5, 60)
check("balanced forces keep the speed: 30 m in 5 s", near(body.speed, 6) and near(body.depth, 30))

local seconds, metres = fall.stopping(6, 2)
check("from 6 m/s it stops in 3 s and 9 m", seconds == 3 and metres == 9)
for _, frames in ipairs({ 20, 60, 144 }) do
	body = run({ depth = 0, speed = 6 }, 60000, 3, frames)
	check("the same at " .. frames .. " frames a second", near(body.speed, 0) and near(body.depth, 9))
end
body = run(body, start, 4, 60)
check("then 50,000 N holds it still", near(body.speed, 0) and near(body.depth, 9))
body = run({ depth = 0, speed = 6 }, 60000, 5, 60)
check("pulling for too long sends it up", body.speed < 0)

local shaft, dock = puzzle.shaft, puzzle.dock
local rings = fall.rings(10, shaft)
check("the first ring is far enough down to think", rings[1] - 10 >= 9 + 6 * 2)
check("there is a ring every 36 m", #rings == shaft.rings and rings[2] - rings[1] == 36)
local ring, gap = fall.next_ring({ depth = rings[1] - 9 }, rings, dock.near)
check("the next ring is found", ring == 1 and near(gap, 9))
check("a ring that has gone past is forgotten", fall.next_ring({ depth = rings[1] + 2 }, rings, dock.near) == 2)

local function still(depth, speed, force) return fall.steady({ depth = depth, speed = speed }, mass, force, rings, dock) end
check("the clamps catch it when still, balanced and level", still(rings[3], 0, 50000))
check("but not while it is moving", not still(rings[3], 1, 50000))
check("nor while the forces are unequal", not still(rings[3], 0, 60000))
check("nor between rings", not still(rings[3] - 18, 0, 50000))

-- A person can't press a key at the perfect moment. Try every small mistake.
local caught = 0
for early = -2, 2 do
	for late = -2, 2 do
		body = { depth = rings[1] - 9 + early * 0.1 * 6, speed = 6 }
		run(body, 60000, 3 + late * 0.1, 60)
		if still(body.depth, body.speed, 50000) then caught = caught + 1 end
	end
end
check("being 0.2 s early or late still works", caught == 25)

local function ended(depth, speed) return fall.ended({ depth = depth, speed = speed }, rings, shaft) end
check("a normal fall carries on", ended(rings[1], 6) == nil)
check("too fast ends the run", ended(rings[1], 16) == "fast")
check("so does running out of rail at the top", ended(10 - shaft.above, -1) == "up")
check("and reaching the bottom", ended(rings[6] + shaft.below, 6) == "bottom")

local notes = require("tests.notes")
local count, all = 0, ""
local function spoken(lines)
	for _, line in ipairs(lines) do
		if not notes.has(line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count, all = count + 1, all .. line.text
	end
end
for name, lines in pairs(puzzle.say) do spoken(name == "video" and { lines } or lines) end
spoken(puzzle.hints)
check(count .. " spoken lines " .. notes.result, count == 33)
check("NOVA's numbers match the puzzle", all:find("pulling us up with 50,000") and all:find("At 60,000 newtons we lose 2 metres"))
print(passed .. " tests passed")
