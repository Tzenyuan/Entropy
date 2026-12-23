-- A spring. The further it is pressed, the harder it pushes back, so the work
-- of pressing it is the average force × the distance.
local energy = require("physics.energy")
local M = {}

function M.force(stiffness, press) return stiffness * press end           -- N, at this moment
function M.average(stiffness, press) return M.force(stiffness, press) / 2 end   -- it grew steadily from 0
function M.work(stiffness, press) return M.average(stiffness, press) * press end   -- J: stored, ready to give back

-- How high it throws something, counted from where it sits with the spring
-- pressed: all of the work becomes height.
function M.rise(stiffness, press, mass) return M.work(stiffness, press) / (mass * energy.G) end

-- The throw as it happens, for drawing. First the spring pushes, then the
-- thing flies freely. Both parts are exact formulas, so a slow computer
-- can't change how high it goes.
function M.throw(stiffness, press, mass)
	local t = { press = press, rise = M.rise(stiffness, press, mass) }
	t.beat = math.sqrt(stiffness / mass)                       -- how quickly the spring swings back
	t.middle = press - mass * energy.G / stiffness              -- where the push and the weight balance
	t.flies = t.rise > press
	t.leaves = t.flies and math.acos(1 - press / t.middle) / t.beat or 0      -- seconds until it lets go
	t.speed = t.flies and t.middle * t.beat * math.sin(t.beat * t.leaves) or 0
	t.top = t.leaves + t.speed / energy.G                       -- seconds until the highest point
	return t
end

-- Metres above the pressed position after this many seconds, and the speed.
function M.at(throw, seconds)
	if not throw.flies then                      -- too weak to throw it: it only bobs
		return throw.rise / 2 * (1 - math.cos(throw.beat * seconds)), 0
	elseif seconds < throw.leaves then
		return throw.middle * (1 - math.cos(throw.beat * seconds)), throw.middle * throw.beat * math.sin(throw.beat * seconds)
	end
	local s = seconds - throw.leaves
	return throw.press + throw.speed * s - energy.G * s * s / 2, throw.speed - energy.G * s
end

return M
