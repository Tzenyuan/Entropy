-- The Spring Launcher. It locks into a socket, a crank squeezes its spring from
-- below, and a catch holds the plate still, so whatever sits on the plate
-- always starts from the same height. The post office and the core both use it.
local kit = require("screens.kit")
local M = {}
local FREE = 0.95                                -- m: how long the spring is when nothing presses it
local COIL = 48                                  -- units: how long its picture is
local UNDER = 8.5                                -- units from the top of the plate to the top of the spring
local MOST = 1600                                -- N, at the end of the dial

-- x: the middle of the socket.  latch: where the plate waits.  scale: units
-- for each metre.  press: metres.  lift: how far the plate has sprung up, in m.
function M.draw(x, latch, scale, stiffness, press, lift)
	local top = latch + lift * scale - UNDER
	local bottom = latch - UNDER - (FREE - press) * scale
	go.set_position(vmath.vector3(x, 99, -0.16), "/launcher")
	go.set_position(vmath.vector3(x, latch + lift * scale - 4, -0.165), "/spring_plate")
	go.set_position(vmath.vector3(x, bottom - 3, -0.175), "/spring_foot")
	go.set_position(vmath.vector3(x, (top + bottom) / 2, -0.17), "/spring_coil")
	go.set_scale(vmath.vector3(1, math.max(0.05, (top - bottom) / COIL), 1), "/spring_coil")
	local force = stiffness * math.max(0, press - lift)                        -- N: it pushes less as it opens
	go.set_position(vmath.vector3(x + 44, 104, -0.15), "/force_dial")
	go.set_position(vmath.vector3(x + 44, 104, -0.14), "/force_hand")
	go.set_rotation(vmath.quat_rotation_z(math.rad(215 - force / MOST * 250)), "/force_hand")
	go.set_position(vmath.vector3(x + 44, 80, 0.1), "/force_words")
	label.set_text("/force_words#label", kit.number(math.floor(force + 0.5)) .. " N")
end

function M.hide()
	for _, id in ipairs({ "/launcher", "/spring_plate", "/spring_foot", "/spring_coil", "/force_dial", "/force_hand", "/force_words" }) do
		go.set_position(vmath.vector3(0, -900, 0), id)
	end
end

return M
