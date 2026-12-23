-- A cart that rolls down a smooth hill and then along a level track. The hill
-- wastes nothing. The track may be rough, and rubbing turns movement into heat.
-- Every cart ride in Chapter 2 uses this, on the small hills and the big ones.
local energy = require("physics.energy")
local M = {}
local STEEP = math.sin(math.pi / 4)              -- every hill climbs at 45 degrees

-- mass: kg.  height: m.  push: J from a spring at the top.  track: m of level
-- track.  friction: N along it.
function M.trip(o)
	local t = { mass = o.mass, height = o.height, push = o.push or 0, track = o.track, friction = o.friction or 0 }
	t.start = energy.height(t.mass, t.height) + t.push
	t.first = energy.speed(t.mass, t.push)                     -- the speed the spring gives
	t.bottom = energy.speed(t.mass, t.start)                   -- the speed at the foot of the hill
	t.hill = t.height / STEEP                                  -- metres of rail down the hill
	t.hill_time = t.hill > 0 and (t.bottom - t.first) / (energy.G * STEEP) or 0
	-- Along the track, heat takes the same share of energy from every metre.
	t.arrives = t.start - energy.heat(t.friction, t.track)
	t.reaches = t.arrives > 0
	if t.reaches then t.far, t.final = t.track, energy.speed(t.mass, t.arrives)
	else t.far, t.final, t.arrives = t.start / t.friction, 0, 0 end
	t.heat = energy.heat(t.friction, t.far)
	t.track_time = t.far > 0 and 2 * t.far / (t.bottom + t.final) or 0        -- the average speed is halfway
	t.time = t.hill_time + t.track_time
	return t
end

-- Where the cart is after this many seconds: metres down the hill and along
-- the track, its speed, and where all the energy is.
function M.at(t, seconds)
	local now = { down = t.hill, along = 0, heat = 0, stored = 0 }
	if seconds < t.hill_time then
		local a = energy.G * STEEP
		now.down = t.first * seconds + a * seconds * seconds / 2
		now.speed = t.first + a * seconds
		now.stored = energy.height(t.mass, t.height - now.down * STEEP)
	else
		local s = math.min(seconds - t.hill_time, t.track_time)
		local slowing = t.friction / t.mass
		now.along = t.bottom * s - slowing * s * s / 2
		now.speed = t.bottom - slowing * s
		now.heat = energy.heat(t.friction, now.along)
	end
	now.moving = energy.motion(t.mass, now.speed)
	now.done = seconds >= t.time
	return now
end

return M
