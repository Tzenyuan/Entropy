-- The hover tram. Nothing rubs against it, so its speed changes only while
-- something pushes it: acceleration = push ÷ mass.
local M = {}

function M.acceleration(push, mass) return push / mass end

-- One small step in time: the new speed, and how far it moved. Averaging the
-- old and new speeds is exact for a steady push.
function M.step(speed, push, mass, dt)
	local new = speed + M.acceleration(push, mass) * dt
	return new, (speed + new) / 2 * dt
end

function M.time_to_reach(from, to, push, mass) return math.abs(to - from) / M.acceleration(push, mass) end

-- Where a steady push back stops it: distance = speed² ÷ (2 × acceleration).
function M.stopping_distance(speed, push, mass) return speed * speed / (2 * M.acceleration(push, mass)) end

-- Did it pass the speed test? readings: the speed at each post, in m/s.
function M.passed(readings, posts, goal, slack, pushed)
	if #readings < posts then return false, "short" end
	if pushed then return false, "pushed" end
	for _, v in ipairs(readings) do if math.abs(v - goal) > slack then return false, "wrong_speed" end end
	return true
end

return M
