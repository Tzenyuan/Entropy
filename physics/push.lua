-- The physics of pushing off something where there is no gravity and nothing
-- to grip. One push acts on two things: the same force, for the same time, in
-- opposite directions. That is Newton's Third Law.
-- Only sums live here, so tests/test_gap.lua can check it without graphics.
-- Units: kilograms, newtons, metres and seconds.
local M = {}

-- Newton's Second Law gives the acceleration, and the push lasts "seconds".
function M.speed(mass, push) return push.force / mass * push.seconds end

-- How far something has gone, and how fast it is going, a while after the push
-- began. It speeds up during the push, then keeps the same speed: nothing is
-- there to stop it.
function M.at(mass, push, time)
	local a = push.force / mass
	if time < push.seconds then return a * time ^ 2 / 2, a * time end
	local speed = a * push.seconds
	return speed * push.seconds / 2 + speed * (time - push.seconds), speed
end

-- The other way round: how long it takes to go a distance.
function M.time_to(mass, push, distance)
	local a = push.force / mass
	local pushing = a * push.seconds ^ 2 / 2         -- how far it goes during the push
	if distance <= pushing then return math.sqrt(2 * distance / a) end
	return push.seconds + (distance - pushing) / (a * push.seconds)
end

-- One try at a crossing. The door is ahead of the player, and opens for a
-- moment when the crate hits the plate behind them.
function M.cross(crossing, push, player, crate, stays_open)
	local try = { you = M.time_to(player, push, crossing.door), crate = M.time_to(crate, push, crossing.plate) }
	if try.crate > try.you + 0.001 then try.outcome = "crate_late"
	elseif try.crate + stays_open < try.you then try.outcome = "crate_early"
	else try.outcome = "through" end
	return try
end

return M
