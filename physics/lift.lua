-- The physics of a lift. The Laboratory's test rig and the real lift both use
-- this file, so a rule learned on one always works on the other.
-- Only sums live here, so tests/test_lift.lua can check it without graphics.
-- Units: kilograms, newtons, metres and seconds. Up is positive.

local M = {}

M.G = 10                   -- newtons of weight for each kilogram
M.STILL_TIME = 1.5         -- how long to watch a lift that doesn't move

function M.weight(mass) return mass * M.G end

-- Newton's Second Law: overall force = mass x acceleration.
function M.acceleration(mass, force)
	return (force - M.weight(mass)) / mass
end

-- The same law the other way round: the force needed for an acceleration.
function M.force_for(mass, acceleration)
	return M.weight(mass) + mass * acceleration
end

-- Works out a whole trip before it happens.
-- shaft.top and shaft.pit are how far the lift can travel up and down.
-- shaft.roof is where the buffers are, a little above the top floor.
-- shaft.brake is how strongly the automatic brake can slow the lift, in m/s^2.
-- It starts working halfway up.
-- The trip is a list of parts. Acceleration is steady within each part.
function M.trip(mass, force, shaft)
	local a = M.acceleration(mass, force)
	local trip = { mass = mass, force = force, acceleration = a, parts = {} }

	local function add(height, speed, acceleration, seconds, motor)
		trip.parts[#trip.parts + 1] = {
			height = height, speed = speed, acceleration = acceleration, seconds = seconds, force = motor,
		}
	end

	if a == 0 then
		trip.outcome = "still"
		add(0, 0, 0, M.STILL_TIME, force)
	elseif a < 0 then
		trip.outcome = "fell"
		add(0, 0, a, math.sqrt(2 * shaft.pit / -a), force)
	else
		local half = shaft.top / 2
		local speed = math.sqrt(2 * a * half)
		add(0, 0, a, speed / a, force)
		local motor = M.force_for(mass, -shaft.brake)
		local stopping = speed ^ 2 / (2 * shaft.brake)
		local room = shaft.roof - half
		if stopping > half + 0.001 then          -- still moving at the top floor
			trip.outcome = "roof"
			local hit = math.sqrt(math.max(0, speed ^ 2 - 2 * shaft.brake * room))
			add(half, speed, -shaft.brake, (speed - hit) / shaft.brake, motor)
		else
			trip.outcome = stopping > half - 0.001 and "arrived" or "short"
			add(half, speed, -shaft.brake, speed / shaft.brake, motor)
		end
	end

	trip.seconds = 0
	for _, part in ipairs(trip.parts) do trip.seconds = trip.seconds + part.seconds end
	trip.final_height = M.at(trip, trip.seconds).height
	return trip
end

-- The test rig is different: the player can change the force while it moves,
-- so it can't be worked out in advance. This moves it through one frame.
-- Acceleration is steady during a frame, so the sums are exact.
-- Returns how fast it hit an end of the rail, or nil if it didn't.
function M.step(body, mass, force, dt, top)
	local a = M.acceleration(mass, force)
	local height = body.height + body.speed * dt + a * dt ^ 2 / 2
	local speed = body.speed + a * dt
	if height <= 0 or height >= top then
		body.height, body.speed, body.acceleration = math.max(0, math.min(top, height)), 0, 0
		return math.abs(speed)
	end
	body.height, body.speed, body.acceleration = height, speed, a
end

-- Where the lift is after some seconds. These formulas are exact, so the
-- answer is the same on slow and fast computers.
function M.at(trip, time)
	local last = #trip.parts
	for i, part in ipairs(trip.parts) do
		if time < part.seconds or i == last then
			local t = math.min(time, part.seconds)
			return {
				height = part.height + part.speed * t + part.acceleration * t ^ 2 / 2,
				speed = part.speed + part.acceleration * t,
				acceleration = part.acceleration,
				force = part.force,
				done = i == last and time >= part.seconds,
			}
		end
		time = time - part.seconds
	end
end

return M
