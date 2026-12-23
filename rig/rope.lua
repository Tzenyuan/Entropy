-- NOVA's rope: a chain of short pieces that waves when it is slack, and pulls
-- straight as it runs out. Nothing here changes the physics.
local M = {}
local PIECES, LENGTH, PICTURE = 14, 345, 32      -- pieces, the rope's length, and one picture's length
local Y = 101

function M.hide(name)
	for i = 1, PIECES do go.set_position(vmath.vector3(0, -500, 0), "/rope" .. name .. "_" .. i) end
end

function M.draw(name, from, to, time)
	local far = math.max(1, math.abs(to - from))
	local slack = math.max(2, (1 - math.min(1, far / LENGTH)) * 30)
	local function at(k)
		local t = k / PIECES
		return from + (to - from) * t, Y + math.sin(t * 11 - time * 1.4) * slack * math.sin(t * math.pi)
	end
	local x0, y0 = at(0)
	for i = 1, PIECES do
		local x1, y1 = at(i)
		local id = "/rope" .. name .. "_" .. i
		local dx, dy = x1 - x0, y1 - y0
		go.set_position(vmath.vector3((x0 + x1) / 2, (y0 + y1) / 2, -0.08), id)
		go.set_rotation(vmath.quat_rotation_z(math.atan2(dy, dx) + math.pi / 2), id)
		go.set_scale(vmath.vector3(0.7, (math.sqrt(dx * dx + dy * dy) + 1) / PICTURE, 1), id)
		x0, y0 = x1, y1
	end
end

return M
