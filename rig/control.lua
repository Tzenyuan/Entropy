-- Holding a wheel or a crank: the arrow keys set a machine, Space sets it
-- going, and E steps away. Every machine in Chapter 2 uses this.
local sound = require("game.sound")
local state = require("game.state")

local M = {}
local HUD = "main:/screens#hud"
local ARROWS = { [hash("up")] = { "y", 1 }, [hash("down")] = { "y", -1 }, [hash("right")] = { "x", 1 }, [hash("left")] = { "x", -1 } }
local WAIT, REPEAT = 0.35, 0.07                  -- hold an arrow this long, and it keeps going this fast

-- x, facing: where the player stands.  look: what the camera shows.  keys: the
-- key hints.  change(axis, way): returns true if the machine could move.
-- go(): what Space does.  skip(): what it does while the machine is running.
function M.take(self, o)
	self.hold, self.held_time, self.arrow = o, 0, nil
	state.at_wheel = "city"
	msg.post("/player", "hold_wheel", { x = o.x, facing = o.facing or 1, pose = o.pose })
	M.frame(o)
	sound.play("clunk", 0.4)
end

-- Show the machine and its keys again, after a run.
function M.frame(o)
	msg.post("/camera", "look", { x = o.look.x, y = o.look.y, speed = o.look.speed or 3 })
	msg.post(HUD, "keys", o.keys)
end

function M.leave(self)
	if not self.hold then return end
	self.hold, self.arrow, state.at_wheel = nil, nil, nil
	msg.post("/player", "let_go")
	msg.post("/camera", "look_away")
	msg.post(HUD, "keys", {})
end

local function turn(self)
	if self.hold.change(self.arrow[1], self.arrow[2]) then msg.post("/player", "crank") return true end
end

-- "running" is true while the machine can't be changed.
function M.input(self, action_id, action, running)
	if not self.hold or state.busy then self.arrow = nil return end
	local arrow = ARROWS[action_id]
	if arrow then
		if action.released then self.arrow = nil end
		if action.pressed and not running then self.arrow, self.repeats = arrow, WAIT turn(self) end
	elseif action.pressed and action_id == hash("jump") then
		if running then if self.hold.skip then self.hold.skip() end elseif self.held_time > 0.2 then self.arrow = nil self.hold.go() end
	elseif action.pressed and not running and (action_id == hash("use") or action_id == hash("back")) and self.held_time > 0.25 then
		M.leave(self)
	end
end

function M.update(self, dt, running)
	if not self.hold then return end
	self.held_time = self.held_time + dt
	if running or state.busy then self.arrow = nil end
	if not self.arrow then return end
	self.repeats = self.repeats - dt
	if self.repeats <= 0 then self.repeats = REPEAT turn(self) end
end

return M
