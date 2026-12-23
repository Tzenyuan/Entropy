-- Moving where there is no gravity. The player can't walk or swim: they pull
-- themselves along a handrail, and where the rail stops, they stop.
-- Only sums live here, so tests/test_movement.lua can check it.
--
-- state.zone describes the room: left and right are where gravity stops and
-- starts again, y is how high the player floats, and rails is a list of
-- { from, to }.
local M = {}

M.SPEED, M.GRIP = 104, 300                       -- pixels a second, and how fast they reach it

function M.inside(zone, x) return zone ~= nil and x > zone.left and x < zone.right end

-- Moves along the rail for one frame. Returns the new place and speed.
function M.step(zone, x, speed, direction, dt)
	local goal, change = direction * M.SPEED, M.GRIP * dt
	speed = speed + math.max(-change, math.min(change, goal - speed))
	local to = x + speed * dt
	for _, rail in ipairs(zone.rails) do
		if x >= rail[1] and x <= rail[2] then
			-- Leaving the zone is allowed: gravity and the floor take over there.
			local low = rail[1] <= zone.left and -math.huge or rail[1]
			local high = rail[2] >= zone.right and math.huge or rail[2]
			if to < low or to > high then to, speed = math.max(low, math.min(high, to)), 0 end
		end
	end
	return to, speed
end

return M
