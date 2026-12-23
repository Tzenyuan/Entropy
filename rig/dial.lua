-- Turns a dial's needle. Needles are a little slow and springy, like real ones.
local M = {}
local SWEEP = 1.5 * math.pi                      -- from the lowest mark round to the highest

function M.set(self, name, id, value, low, high, dt)
	self.dials = self.dials or {}
	local now = self.dials[name] or value
	now = now + (value - now) * math.min(1, dt * 16)
	self.dials[name] = now
	local along = math.max(-0.02, math.min(1.02, (now - low) / (high - low)))
	go.set_rotation(vmath.quat_rotation_z(-(along - 0.5) * SWEEP), id)
end

return M
