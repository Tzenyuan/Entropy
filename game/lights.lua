-- Every light in the room. Objects add their light here, and the renderer
-- sends the list to the graphics card, which shades each pixel with it.
local M = {
	list = {},
	power = 1,                                  -- drops when the city shakes
	ambient = vmath.vector4(0.2, 0.21, 0.4, 1), -- the light that is everywhere
}
M.MOST = 16                                    -- as many as the shader can take

-- x, y and radius are in game units. height is how far the light floats in
-- front of the wall: low lights bring out every bump.
function M.add(light)
	light.strength = light.strength or 1
	M.list[light] = true
	return light
end

function M.remove(light) M.list[light] = nil end

-- The lights that can reach the screen, nearest first.
function M.near(x, y)
	local found = {}
	for light in pairs(M.list) do
		local dx, dy = math.abs(light.x - x) - 320, math.abs(light.y - y) - 180
		if light.strength > 0.01 and dx < light.radius and dy < light.radius then
			found[#found + 1] = light
			light.gap = (light.x - x) ^ 2 + (light.y - y) ^ 2
		end
	end
	table.sort(found, function(a, b) return a.gap < b.gap end)
	return found
end

return M
