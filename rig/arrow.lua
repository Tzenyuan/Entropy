-- Glowing force arrows, drawn in the air by the Gravity Glove. The longer the
-- arrow, the bigger the force. Cyan is the motor and purple is weight.
-- An arrow called "x" is three objects: /x_stem, /x_tip and /x_words.
local M = {}
local UNITS_PER_NEWTON = 1 / 28
local PUSH_UNITS = 0.3
local STEM = 16                                  -- the stem picture's length

local CYAN, PURPLE = vmath.vector4(0.3, 0.9, 1, 1), vmath.vector4(0.75, 0.5, 1, 1)
local COLOURS = { up = CYAN, down = PURPLE, left = CYAN, right = CYAN }

local function each(name, message)
	for _, part in ipairs({ "_stem", "_tip", "_words" }) do msg.post("/" .. name .. part, message) end
end
function M.hide(name) each(name, "disable") end
function M.show(name)
	each(name, "enable")
	local colour = COLOURS[name:match("_(%w+)$")]
	go.set("/" .. name .. "_stem#sprite", "tint", colour)
	go.set("/" .. name .. "_tip#sprite", "tint", colour)
end

-- way is 1 for up and -1 for down. Huge forces need a smaller scale.
function M.place(name, x, y, force, way, words, scale)
	local length = math.max(1, force * (scale or UNITS_PER_NEWTON))
	go.set_position(vmath.vector3(x, y + way * length / 2, 0.3), "/" .. name .. "_stem")
	go.set_scale(vmath.vector3(1, length / STEM, 1), "/" .. name .. "_stem")
	go.set_position(vmath.vector3(x, y + way * (length + 5), 0.31), "/" .. name .. "_tip")
	go.set_rotation(vmath.quat_rotation_z(way > 0 and 0 or math.pi), "/" .. name .. "_tip")
	go.set_position(vmath.vector3(x + 13, y + way * math.max(12, length * 0.55), 0.32), "/" .. name .. "_words")
	label.set_text("/" .. name .. "_words#label", words)
end

-- A sideways arrow for a push. way is 1 for right and -1 for left. Pushes are
-- much smaller than a lift's motor, so these are drawn on a bigger scale.
function M.across(name, x, y, force, way, words)
	local length = force * PUSH_UNITS
	go.set_position(vmath.vector3(x + way * length / 2, y, 0.3), "/" .. name .. "_stem")
	go.set_scale(vmath.vector3(1, length / STEM, 1), "/" .. name .. "_stem")
	go.set_rotation(vmath.quat_rotation_z(math.pi / 2), "/" .. name .. "_stem")
	go.set_position(vmath.vector3(x + way * (length + 5), y, 0.31), "/" .. name .. "_tip")
	go.set_rotation(vmath.quat_rotation_z(-way * math.pi / 2), "/" .. name .. "_tip")
	go.set_position(vmath.vector3(x + way * length / 2 - 12, y + 12, 0.32), "/" .. name .. "_words")
	label.set_text("/" .. name .. "_words#label", words)
end

return M
