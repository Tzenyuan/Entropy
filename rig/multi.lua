-- Suri's Multimeter. Its two clips decide what it reads: across a part they
-- feel the push, in volts. In a gap, the current has to go through the meter
-- itself, so it reads the flow, in amps.
local dial = require("rig.dial")
local flow = require("rig.flow")
local M = {}

function M.new(x, y)
	local m = { x = x, y = y, value = 0, unit = "A" }
	go.set_position(vmath.vector3(x, y, -0.12), "/multi")
	for i = 1, 2 do m[i] = flow.new(flow.hang(x, y, x, y, 0, 8), { drawn = true, z = -0.13, thick = 0.5, tint = i == 1 and vmath.vector4(1.5, 0.55, 0.6, 1) or vmath.vector4(0.55, 0.6, 1.1, 1) }) end
	return m
end

function M.move(m, x, y)
	m.x, m.y = x, y
	go.set_position(vmath.vector3(x, y, -0.12), "/multi")
end

-- Two clips, at two places: the current comes from the first. The leads slide there.
function M.clip(m, x1, y1, x2, y2) m.to = { { x1, y1 }, { x2, y2 } } end

function M.read(m, value, unit) m.value, m.unit = value, unit end

function M.update(m, dt)
	dial.set(m, "hand", "/multi_hand", m.value, 0, m.unit == "V" and 24 or 12, dt)
	go.set_position(vmath.vector3(m.x, m.y + 6, -0.115), "/multi_hand")
	go.set_position(vmath.vector3(m.x, m.y - 13, -0.11), "/multi_words")
	local words = flow.words(m.value) .. " " .. m.unit
	if words ~= m.shown then m.shown = words label.set_text("/multi_words#label", words) end
	if not m.to then return end
	m.at = m.at or { { m.x, m.y }, { m.x, m.y } }
	for i = 1, 2 do
		local at, to = m.at[i], m.to[i]
		local ease = math.min(1, dt * 10)
		at[1], at[2] = at[1] + (to[1] - at[1]) * ease, at[2] + (to[2] - at[2]) * ease
		flow.move(m[i], flow.hang(m.x + (i == 1 and -7 or 7), m.y - 22, at[1], at[2], 10, 8))
		go.set_position(vmath.vector3(at[1], at[2], -0.11), "/clip" .. i)
		flow.run(m[i], m.unit == "A" and (i == 1 and -m.value or m.value) or 0, dt)     -- in a gap, the current goes through the meter
	end
end

return M
