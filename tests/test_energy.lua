-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local check, near = T.check, T.near
local energy = require("physics.energy")
local spring = require("physics.spring")
local ride = require("physics.ride")

check("2 kg at 10 m/s carries 100 J", near(energy.motion(2, 10), 100))
check("twice the speed carries four times as much", near(energy.motion(2, 20), 400))
check("twice the mass carries twice as much", near(energy.motion(4, 10), 200))
check("5 kg raised 5 m stores 250 J", near(energy.height(5, 5), 250))
check("energy and speed turn back into each other", near(energy.speed(2, energy.motion(2, 17)), 17))

check("a 2,000 N/m spring pressed 0.5 m pushes with 1,000 N", near(spring.force(2000, 0.5), 1000))
check("its average push is 500 N, so the work is 250 J", near(spring.average(2000, 0.5), 500) and near(spring.work(2000, 0.5), 250))
check("pressed 0.4 m it stores the 160 J that Chapter 3 needs", near(spring.work(2000, 0.4), 160))
-- Add the work up in ten thousand tiny pushes, to show that the average is right.
local sum = 0
for i = 1, 10000 do sum = sum + spring.force(2000, (i - 0.5) / 10000 * 0.5) * 0.5 / 10000 end
check("adding up tiny pushes gives the same work", math.abs(sum - 250) < 1e-6)

for _, mass in ipairs({ 2, 5 }) do
	for i = 1, 8 do
		local t = spring.throw(2000, i / 10, mass)
		local high = spring.at(t, t.top)
		check(mass .. " kg thrown from " .. i / 10 .. " m rises exactly as far as the energy says", near(high, t.rise) or not t.flies)
		if t.flies then
			local before, v1 = spring.at(t, t.leaves - 1e-9)
			local after, v2 = spring.at(t, t.leaves + 1e-9)
			check("  and the spring lets go smoothly", math.abs(before - after) < 1e-6 and math.abs(v1 - v2) < 1e-6 and math.abs(before - i / 10) < 1e-6)
		end
	end
end

-- Follow several rides and count the energy all the way along.
for _, o in ipairs({
	{ mass = 20, height = 5, track = 25 }, { mass = 100, height = 20, track = 57 },
	{ mass = 5, height = 10, track = 20, friction = 10 }, { mass = 5, height = 2, track = 20, friction = 10 },
	{ mass = 5, height = 4, push = 250, track = 20, friction = 10 }, { mass = 5, height = 0, push = 90, track = 20, friction = 10 },
}) do
	local t, steady, last = ride.trip(o), true, -1
	for i = 0, 200 do
		local now = ride.at(t, t.time * i / 200)
		if math.abs(now.stored + now.moving + now.heat - t.start) > 1e-6 then steady = false end
		if now.down + now.along < last - 1e-9 then steady = false end
		last = now.down + now.along
	end
	check("the total energy never changes: " .. t.start .. " J", steady)
	local stop = ride.at(t, t.time)
	check("  and it ends where the sums say", near(stop.along, t.far) and math.abs(stop.speed - t.final) < 1e-6 and stop.done)
end
check("standing still on flat track goes nowhere", ride.trip({ mass = 5, height = 0, track = 20, friction = 10 }).time == 0)
check("judging: too low, right and too high", energy.judge(9, 10, 0.5) == "low" and energy.judge(10.4, 10, 0.5) == "good" and energy.judge(11, 10, 0.5) == "high")
T.finish()
