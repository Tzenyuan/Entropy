-- Stretches a picture between two points: ropes, wires and arrows.
local M = {}
-- long: how many units wide the picture is when its scale is 1.
function M.put(id, x1, y1, x2, y2, z, long)
	local dx, dy = x2 - x1, y2 - y1
	go.set_position(vmath.vector3((x1 + x2) / 2, (y1 + y2) / 2, z), id)
	go.set_rotation(vmath.quat_rotation_z(math.atan2(dy, dx)), id)
	go.set_scale(vmath.vector3(math.max(0.001, math.sqrt(dx * dx + dy * dy) / long), 1, 1), id)
end
return M
