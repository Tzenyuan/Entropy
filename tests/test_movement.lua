-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local movement = require("player.movement")

local passed = 0
local function check(name, ok, detail)
	if not ok then error("FAILED: " .. name .. " " .. tostring(detail or "")) end
	passed = passed + 1
	print("ok   " .. name)
end

local function jump_height(dt, held_for)
	local body = movement.new()
	body.on_ground = true
	local y, top, time = 0, 0, 0
	repeat
		local _, dy = movement.step(body, { direction = 0, pressed = time == 0, held = time < held_for }, dt)
		body.on_ground = false
		y, time = y + dy, time + dt
		top = math.max(top, y)
	until body.vy < 0
	return top
end

local expected = movement.JUMP_SPEED ^ 2 / (2 * movement.GRAVITY)
for _, fps in ipairs({ 30, 60, 144 }) do
	local h = jump_height(1 / fps, 9)
	check("full jump reaches v^2/2g at " .. fps .. " fps", math.abs(h - expected) < 1, h)
end
check("a quick tap jumps lower", jump_height(1 / 60, 0.05) < expected * 0.75)

local body = movement.new()
body.on_ground = true
for _ = 1, 60 do movement.step(body, { direction = 1 }, 1 / 60) body.on_ground = true end
check("running settles at the top speed", body.vx == movement.RUN_SPEED, body.vx)
for _ = 1, 60 do movement.step(body, { direction = 0 }, 1 / 60) body.on_ground = true end
check("letting go stops completely", body.vx == 0, body.vx)

body = movement.new()
body.since_ground = 0.05
local _, _, jumped = movement.step(body, { direction = 0, pressed = true, held = true }, 1 / 60)
check("can still jump just after leaving an edge", jumped)
body = movement.new()
body.since_ground = 0.5
_, _, jumped = movement.step(body, { direction = 0, pressed = true, held = true }, 1 / 60)
check("cannot jump in mid-air", not jumped)
body.on_ground = true
_, _, jumped = movement.step(body, { direction = 0, held = true }, 1 / 60)
check("a jump pressed just before landing still happens", jumped)
-- Floating along a rail, where there is no gravity.
local floating = require("player.floating")
local zone = { left = 100, right = 900, rails = { { 100, 400 }, { 600, 700 } } }
local function pull(x, direction, seconds)
	local speed = 0
	for _ = 1, seconds * 60 do
		if not floating.inside(zone, x) then break end
		x, speed = floating.step(zone, x, speed, direction, 1 / 60)
	end
	return x, speed
end
check("the rail's end stops the player", pull(300, 1, 5) == 400)
check("a rail between two gaps holds them at both ends", pull(650, 1, 5) == 700 and pull(650, -1, 5) == 600)
check("back past the line, gravity returns", pull(200, -1, 5) <= 100)
local x, speed = pull(200, 0, 2)
check("holding on keeps them still", x == 200 and speed == 0)
print(passed .. " tests passed")
