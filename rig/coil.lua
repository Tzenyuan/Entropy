-- The big wire coil. A brass slider decides how many turns the current has to
-- go through, and each turn holds it back by 1 ohm. Its parts are /NAME_t1 to
-- /NAME_t12, /NAME_slide and /NAME_words.
local M = {}
M.TURNS = 12
local WIDE = 7                                   -- units from one turn to the next

function M.new(name, x, y, z)
	local c = { name = name, x = x, y = y, z = z or -0.2, heat = 0, slide = nil }
	for i = 1, M.TURNS do go.set_position(vmath.vector3(x + (i - 6.5) * WIDE, y, c.z), "/" .. name .. "_t" .. i) end
	return c
end

-- Where the current goes in, and where it comes out.
function M.start(c) return c.x - 6.5 * WIDE, c.y end
function M.finish(c, ohms) return c.x + (ohms - 6) * WIDE, c.y end

-- heat: 0 is cold wire, 1 glows. Turns that the current misses stay dark.
function M.update(c, ohms, heat, dt)
	local to = c.x + (ohms - 6) * WIDE
	c.slide = c.slide and c.slide + (to - c.slide) * math.min(1, dt * 16) or to
	c.heat = c.heat + (heat - c.heat) * math.min(1, dt * 5)
	local h = c.heat
	for i = 1, M.TURNS do
		local used = i <= ohms
		go.set("/" .. c.name .. "_t" .. i .. "#sprite", "tint", used and vmath.vector4(1 + h * 1.3, 1 + h * 0.25, 1 - h * 0.35, 1) or vmath.vector4(0.36, 0.36, 0.5, 1))
	end
	go.set_position(vmath.vector3(c.slide, c.y + 22, c.z + 0.02), "/" .. c.name .. "_slide")
	if ohms ~= c.shown then
		c.shown = ohms
		label.set_text("/" .. c.name .. "_words#label", ohms .. " Ω")
		go.set_position(vmath.vector3(c.x, c.y - 27, c.z + 0.05), "/" .. c.name .. "_words")
	end
end

return M
