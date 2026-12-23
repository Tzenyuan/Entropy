-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local lift = require("physics.lift")
local puzzle = require("data.dead_lift")
local story = require("data.story")

local passed = 0
local function check(name, ok, detail)
	if not ok then error("FAILED: " .. name .. " " .. tostring(detail or "")) end
	passed = passed + 1
	print("ok   " .. name)
end
local function near(a, b, gap) return math.abs(a - b) < (gap or 1e-6) end
local ALONE = puzzle.mass.cage + puzzle.mass.player

check("the lift with you inside is 200 kg", ALONE == 200)
check("a 200 kg lift needs 2,400 N for 2 m/s^2", lift.force_for(200, 2) == 2400)
check("2,000 N holds 200 kg still", lift.acceleration(200, 2000) == 0)
check("the same extra force moves half the mass twice as fast",
	lift.acceleration(50, 700) == 2 * lift.acceleration(100, 1200))

local function outcome(force, mass) return lift.trip(mass or ALONE, force, puzzle.shaft).outcome end
check("no force: it falls", outcome(0) == "fell")
check("a little too weak: it falls", outcome(1900) == "fell")
check("balanced: it stays still", outcome(2000) == "still")
check("too gentle: it stops short", outcome(2300) == "short")
check("right: it arrives", outcome(2400) == "arrived")
check("a little too strong: it hits the roof", outcome(2500) == "roof")

-- The player may bring crates inside, which changes the right answer.
for crates = 0, puzzle.rig.crates do
	local mass, answers = ALONE + crates * puzzle.mass.crate, {}
	for force = puzzle.force.min, puzzle.force.max, puzzle.force.step do
		local trip = lift.trip(mass, force, puzzle.shaft)
		if trip.outcome == "arrived" then answers[#answers + 1] = force end
		if trip.outcome == "roof" then
			assert(near(trip.final_height, puzzle.shaft.roof), "a roof crash must end at the roof")
		end
	end
	local right = lift.force_for(mass, puzzle.safe_acceleration)
	if right <= puzzle.force.max then
		check("with " .. crates .. " crates only " .. right .. " N works", #answers == 1 and answers[1] == right)
	else
		check("with " .. crates .. " crates the motor is too weak", #answers == 0)
	end
end

local trip = lift.trip(ALONE, 2400, puzzle.shaft)
local finish = lift.at(trip, trip.seconds)
check("it stops level with the upper floor", near(finish.height, puzzle.shaft.top) and near(finish.speed, 0), finish.height)
check("after 1 s at 2 m/s^2 it has risen 1 m", near(lift.at(trip, 1).height, 1))

-- Add up thousands of tiny steps and compare with the formulas.
for _, force in ipairs({ 0, 1500, 2100, 2400, 3000 }) do
	local t = lift.trip(ALONE, force, puzzle.shaft)
	local height, speed, dt = 0, 0, t.seconds / 200000
	for i = 0, 199999 do
		local a = lift.at(t, (i + 0.5) * dt).acceleration
		height, speed = height + speed * dt + a * dt * dt / 2, speed + a * dt
	end
	check("formulas match tiny steps at " .. force .. " N", near(height, t.final_height, 0.002), height - t.final_height)
end

-- The test rig moves one frame at a time. It must agree with the formula on
-- fast and slow computers, and never leave its rail.
local rail = puzzle.rig.rail
for _, frames in ipairs({ 30, 60, 144 }) do
	local body = { height = rail / 2, speed = 0 }
	for _ = 1, frames do lift.step(body, 100, 1200, 1 / frames, rail) end
	check("the rig at " .. frames .. " frames a second: 1 m up after 1 s", near(body.height, rail / 2 + 1) and near(body.speed, 2))
end
local body, hit = { height = rail / 2, speed = 0 }, nil
for _ = 1, 600 do hit = hit or lift.step(body, 50, 0, 1 / 60, rail) end
check("with no motor it lands at the bottom, at the speed of free fall", body.height == 0
	and near(hit, math.sqrt(2 * lift.G * rail / 2), 0.2), hit)

check("the rig can't test the real mass", puzzle.rig.crates * puzzle.mass.crate < ALONE)
for crates = 1, puzzle.rig.crates do
	local mass, step = crates * puzzle.mass.crate, puzzle.rig.force.step
	local hold, safe = lift.weight(mass), lift.force_for(mass, puzzle.safe_acceleration)
	check("the rig can hold and safely start " .. mass .. " kg", hold % step == 0 and safe % step == 0
		and safe <= puzzle.rig.force.max)
end

-- Every spoken line must be in the script, word for word.
local notes = require("tests.notes")
local count = 0
local function spoken(lines)
	for _, line in ipairs(lines) do
		if not notes.has(line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count = count + 1
	end
end
for _, lines in pairs(puzzle.say) do spoken(lines) end
spoken(puzzle.hints)
for _, lines in pairs(story) do spoken(lines) end
check(count .. " spoken lines " .. notes.result, count > 20)
print(passed .. " tests passed")
