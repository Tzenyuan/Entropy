-- The sums for energy, all in joules (J). Energy is never made or lost here:
-- it only moves from one of these kinds to another.
local M = {}
M.G = 10                                         -- N/kg, the pull of gravity

function M.height(mass, metres) return mass * M.G * metres end            -- stored by being high up
function M.motion(mass, speed) return mass * speed * speed / 2 end        -- carried by moving
function M.heat(friction, metres) return friction * metres end            -- spread out by rubbing
function M.speed(mass, energy) return math.sqrt(2 * math.max(0, energy) / mass) end   -- motion, turned round

-- Is it what the machine wants? Every switch, wheel, tray and core asks this.
function M.judge(value, goal, slack)
	if math.abs(value - goal) <= slack then return "good" end
	return value < goal and "low" or "high"
end

return M
