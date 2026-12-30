-- The Spring Launcher. It locks into a socket, a crank squeezes its spring from
-- below, and a catch holds the plate still, so whatever sits on the plate
-- always starts from the same place. In the post office it points straight up.
-- Beside the Energy Core it grips the rail and points along it.
local kit = require("screens.kit")
local M = {}
local FREE = 0.95                                -- m: how long the spring is when nothing presses it
local COIL = 48                                  -- units: how long its picture is
local UNDER = 8.5                                -- units from the top of the plate to the top of the spring
local MOST = 1600                                -- N, at the end of the dial

-- x, y: where the plate waits.  angle: the way it pushes, where 90 degrees is
-- straight up.  scale: units for each metre.  press: metres.  lift: how far
-- the plate has sprung out, in metres.
function M.aim(x, y, angle, scale, press, lift)
	local turn, dx, dy = vmath.quat_rotation_z(angle - math.pi / 2), math.cos(angle), math.sin(angle)
	local function put(id, along, z)             -- "along" is units from the waiting plate, the way it pushes
		go.set_position(vmath.vector3(x + dx * along, y + dy * along, z), id)
		go.set_rotation(turn, id)
	end
	local top, bottom = lift * scale - UNDER, -UNDER - (FREE - press) * scale
	put("/launcher", -13, -0.16)
	put("/spring_plate", lift * scale - 4, -0.165)
	put("/spring_foot", bottom - 3, -0.175)
	put("/spring_coil", (top + bottom) / 2, -0.17)
	go.set_scale(vmath.vector3(1, math.max(0.05, (top - bottom) / COIL), 1), "/spring_coil")
end

-- The dial shows how hard the spring pushes. It pushes less as it opens.
function M.dial(x, y, stiffness, press, lift)
	local force = stiffness * math.max(0, press - lift)                        -- N
	go.set_position(vmath.vector3(x, y, -0.15), "/force_dial")
	go.set_position(vmath.vector3(x, y, -0.14), "/force_hand")
	go.set_rotation(vmath.quat_rotation_z(math.rad(215 - force / MOST * 250)), "/force_hand")
	go.set_position(vmath.vector3(x, y - 24, 0.1), "/force_words")
	label.set_text("/force_words#label", kit.number(math.floor(force + 0.5)) .. " N")
end

-- Standing in a socket on the floor.  x: the middle of the socket.
function M.draw(x, latch, scale, stiffness, press, lift)
	M.aim(x, latch, math.pi / 2, scale, press, lift)
	M.dial(x + 44, latch - 8, stiffness, press, lift)
end

function M.hide()
	for _, id in ipairs({ "/launcher", "/spring_plate", "/spring_foot", "/spring_coil", "/force_dial", "/force_hand", "/force_words" }) do
		go.set_position(vmath.vector3(0, -900, 0), id)
	end
end

return M
