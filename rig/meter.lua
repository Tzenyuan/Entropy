-- The energy bar that rides along with whatever is moving. Its full length is
-- all the energy there is. The colours trade places, and the bar never shrinks.
local kit = require("screens.kit")
local M = {}
local LONG, THICK = 84, 7                        -- game units
local KINDS = {
	height = { "HEIGHT", vmath.vector4(0.95, 0.62, 0.2, 1) }, moving = { "MOVING", vmath.vector4(0.6, 0.7, 0.95, 1) },
	heat = { "HEAT", vmath.vector4(0.95, 0.33, 0.2, 1) }, spring = { "SPRING", vmath.vector4(0.72, 0.46, 0.95, 1) },
}

local function box(id, x, y, w, h, z)
	go.set_position(vmath.vector3(x + w / 2, y, z), id)
	go.set_scale(vmath.vector3(math.max(0.001, w / 8), h / 8, 1), id)      -- the white square is 8 units wide
end

-- parts: a list of { kind, joules }.  words: a second line under the total.
function M.show(x, y, parts, words)
	local total, at = 0, x - LONG / 2
	for _, part in ipairs(parts) do total = total + part[2] end
	box("/meter_back", x - LONG / 2 - 5, y + 7, LONG + 10, 48, 0.29)            -- a dark card, so the words are easy to read
	go.set("/meter_back#sprite", "tint", vmath.vector4(0.05, 0.035, 0.12, 0.8))
	for i = 1, 3 do
		local part = parts[i]
		local w = part and total > 0 and LONG * part[2] / total or 0
		box("/meter" .. i, at, y, w, THICK, 0.3)
		if part then go.set("/meter" .. i .. "#sprite", "tint", KINDS[part[1]][2]) end
		label.set_text("/meter_kind" .. i .. "#label", part and w > 17 and KINDS[part[1]][1] or "")
		if part then go.set("/meter_kind" .. i .. "#label", "color", KINDS[part[1]][2]) end
		go.set_position(vmath.vector3(math.max(x - LONG / 2 + 17, math.min(x + LONG / 2 - 17, at + w / 2)), y + 10, 0.31), "/meter_kind" .. i)
		at = at + w
	end
	go.set_position(vmath.vector3(x, y, 0.31), "/meter_words")
	label.set_text("/meter_words#total", kit.number(total) .. " J")
	label.set_text("/meter_words#speed", words or "")
end

function M.hide()
	for _, id in ipairs({ "/meter_back", "/meter1", "/meter2", "/meter3", "/meter_words", "/meter_kind1", "/meter_kind2", "/meter_kind3" }) do go.set_position(vmath.vector3(0, -900, 0), id) end
end
return M
