-- The physics of the falling core platform. The lever sets how hard its engine
-- pulls up, and gravity pulls down. The law itself comes from physics/lift.lua,
-- so what players learned on the lift is exactly what happens here.
-- Only sums live here, so tests/test_fall.lua can check it without graphics.
-- Units: kilograms, newtons, metres and seconds.
-- "speed" is how fast the platform is falling. Below 0, it is going up.
local lift = require("physics.lift")

local M = {}

-- How much slower the fall gets each second. Below 0, it gets faster.
function M.slowing(mass, force) return lift.acceleration(mass, force) end

-- The time and distance needed to stop, when it slows down steadily.
function M.stopping(speed, slowing)
	local seconds = speed / slowing
	return seconds, speed * seconds / 2             -- the average speed is half the starting speed
end

-- Move the platform on by one frame. The force is steady during a frame, so
-- the sums are exact and a slow computer gets the same fall as a fast one.
function M.step(body, mass, force, dt)
	local a = M.slowing(mass, force)
	body.depth = body.depth + body.speed * dt - a * dt ^ 2 / 2
	body.speed = body.speed - a * dt
end

-- How deep each docking ring is, from the top one down.
function M.rings(from, shaft)
	local rings = {}
	for i = 1, shaft.rings do rings[i] = from + shaft.first + (i - 1) * shaft.gap end
	return rings
end

-- The nearest ring that hasn't gone past yet, and how far down it is.
function M.next_ring(body, rings, near)
	for i, depth in ipairs(rings) do
		if depth - body.depth >= -near then return i, depth - body.depth end
	end
end

-- Is it still enough, in the right place and balanced, for the clamps to grip?
function M.steady(body, mass, force, rings, dock)
	local ring, gap = M.next_ring(body, rings, dock.near)
	return ring and math.abs(gap) <= dock.near and math.abs(body.speed) <= dock.slow and M.slowing(mass, force) == 0
end

-- Has this run gone wrong? Returns "fast", "up" or "bottom", or nil if not.
function M.ended(body, rings, shaft)
	if body.speed >= shaft.too_fast then return "fast" end
	if body.depth <= rings[1] - shaft.first - shaft.above or body.speed <= -shaft.too_fast then return "up" end
	if body.depth >= rings[#rings] + shaft.below then return "bottom" end
end

return M
