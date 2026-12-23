-- The physics of falling, with and without air. Without air, only gravity
-- acts, so mass doesn't matter. With air, the push of the air grows with speed
-- until it balances the weight, and the object can't fall any faster. That
-- speed is "top", and light things have a low one.
-- Only sums live here, so tests/test_drop.lua can check it without graphics.
-- Units: metres and seconds. Leave "top" out for a tube with no air.
local M = {}

M.G = 10                                         -- metres per second faster, every second

-- How far something has fallen after some seconds, starting from rest.
function M.depth(seconds, top)
	if not top then return M.G * seconds ^ 2 / 2 end
	return top ^ 2 / M.G * math.log(math.cosh(M.G * seconds / top))
end

-- How fast it is going by then.
function M.speed(seconds, top)
	if not top then return M.G * seconds end
	return top * math.tanh(M.G * seconds / top)
end

-- How long it takes to fall this far.
function M.time(height, top)
	if not top then return math.sqrt(2 * height / M.G) end
	local x = math.exp(M.G * height / top ^ 2)   -- the sum above, turned around
	return top / M.G * math.log(x + math.sqrt(x * x - 1))
end

-- Do two landings open the lock? Returns true, or what went wrong. The timing
-- comes first, so a player hears about the air only when it is all that's left.
function M.lock(first, second, goal, slack, air)
	if math.abs(first - second) > slack then return false, "apart" end
	if math.abs(first - goal) > slack or math.abs(second - goal) > slack then return false, "early_or_late" end
	if air then return false, "air_inside" end
	return true
end

return M
