-- How the player moves. This file only does sums: it knows nothing about
-- pictures or Defold, so tests/test_movement.lua can check it by itself.
-- Distances are in pixels and times are in seconds. 32 pixels is one tile.

local M = {}

M.RUN_SPEED = 135
M.GROUND_GRIP = 1100       -- how quickly we reach running speed on the floor
M.AIR_GRIP = 650           -- weaker, so jumps feel committed
M.GRAVITY = 900
M.JUMP_SPEED = 345         -- height = speed^2 / (2 x gravity) = about 66 pixels
M.FALL_LIMIT = 420
M.LATE_JUMP = 0.1          -- you may still jump this long after leaving an edge
M.EARLY_JUMP = 0.12        -- a jump pressed this long before landing still counts

function M.new()
	return { vx = 0, vy = 0, on_ground = false, since_ground = 1, since_press = 1 }
end

local function approach(value, target, step)
	if value < target then return math.min(value + step, target) end
	return math.max(value - step, target)
end

-- input: direction is -1, 0 or 1; pressed is true on the frame jump goes down;
-- held is true while jump stays down; gravity is only given where the
-- Gravity Glove has changed it.
-- Returns how far to move, and whether a jump started.
function M.step(body, input, dt)
	body.since_ground = body.on_ground and 0 or body.since_ground + dt
	body.since_press = input.pressed and 0 or body.since_press + dt

	local grip = body.on_ground and M.GROUND_GRIP or M.AIR_GRIP
	body.vx = approach(body.vx, input.direction * M.RUN_SPEED, grip * dt)

	local jumped = false
	if body.since_press <= M.EARLY_JUMP and body.since_ground <= M.LATE_JUMP then
		body.vy = M.JUMP_SPEED
		body.since_press, body.since_ground = 1, 1
		body.on_ground = false
		jumped = true
	end

	-- Letting go early makes gravity pull harder, which gives a shorter hop.
	local gravity = input.gravity or M.GRAVITY
	if body.vy > 0 and not input.held then gravity = gravity * 2.2 end

	-- Use the average of the old and new speed. This is exact for steady
	-- acceleration, so jumps reach the same height on slow and fast computers.
	local old_vy = body.vy
	body.vy = math.max(body.vy - gravity * dt, -M.FALL_LIMIT)
	return body.vx * dt, (old_vy + body.vy) / 2 * dt, jumped
end

return M
