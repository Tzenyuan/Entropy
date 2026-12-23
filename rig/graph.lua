-- Draws the work of pressing a spring on a chalkboard: how hard it pushed back,
-- against how far it was pressed. Each step of the crank adds one column. A
-- column is a force times a distance, so together their area is the work.
local kit = require("screens.kit")
local spring = require("physics.spring")
local line = require("rig.line")
local M = {}
local WIDE, TALL, MOST, STEPS = 8, 40, 1600, 8   -- a column's width, the graph's height for 1,600 N, and the most columns

local function box(id, x, y, w, h, z)            -- from its bottom left corner
	go.set_position(vmath.vector3(x + w / 2, y + h / 2, z), id)
	go.set_scale(vmath.vector3(math.max(0.001, w / 8), math.max(0.001, h / 8), 1), id)
end

-- x, y: the middle of the board.  steps: how many times "step" metres it is pressed.
function M.draw(x, y, stiffness, step, steps)
	local left, bottom = x - 54, y - 22
	for i = 1, STEPS do
		local on = i <= steps
		box("/bar" .. i, left + (i - 1) * WIDE, on and bottom or -900, WIDE - 0.8, spring.force(stiffness, step) * (i - 0.5) * TALL / MOST, -0.4)
		local shade = i == steps and vmath.vector4(0.86, 0.66, 1, 1) or vmath.vector4(0.55, 0.36, 0.8, 1)
		go.set("/bar" .. i .. "#sprite", "tint", shade)
	end
	box("/axis1", left - 1, bottom, 1, TALL + 4, -0.39)
	box("/axis2", left - 1, bottom - 1, STEPS * WIDE + 4, 1, -0.39)
	local press, force = step * steps, spring.force(stiffness, step * steps)
	line.put("/graph_line", left, bottom, left + steps * WIDE, bottom + force * TALL / MOST, -0.38, 8)
	go.set("/graph_line", "scale.y", 0.14)
	go.set("/graph_line#sprite", "tint", vmath.vector4(1, 0.9, 0.55, 1))
	go.set_position(vmath.vector3(x, y, -0.37), "/graph_words")
	label.set_text("/graph_words#sum", kit.number(spring.average(stiffness, press)) .. " N\n× " .. string.format("%.1f M", press))
	label.set_text("/graph_words#work", "= " .. kit.number(spring.work(stiffness, press)) .. " J")
end

return M
