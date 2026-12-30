-- What most rooms have in common: a name, doors, a first conversation, hints,
-- and shudders. A room script describes its own and passes messages through.
local lights = require("game.lights")
local quake = require("rooms.quake")
local sound = require("game.sound")
local state = require("game.state")
local use = require("game.use")

local M = {}
local HUD = "main:/screens#hud"

-- place: the name shown on arriving.  flag: the moment to remember, when the
-- first conversation ends.  say, hints: from the puzzle's data.  solved: the
-- puzzle's name.  doors: { x, y, words = function, to = { room, x, y } }, with
-- open = function for a door that isn't always open.
function M.enter(self, o)
	msg.post(".", "acquire_input_focus")
	self.o, self.doors = o, {}
	lights.ambient = o.ambient or vmath.vector4(0.2, 0.21, 0.42, 1)
	quake.init(self, o.quake or 16)
	for i, d in ipairs(o.doors) do
		self.doors[i] = use.add({ x = d.x, y = d.y or 64, go = i, reach = d.reach, words = d.words })
	end
	if not state.seen[o.flag] then
		msg.post(HUD, "place", { text = o.place })
		timer.delay(1.6, false, function() M.say(self, o.flag, o.say.enter) end)
	end
end

function M.final(self) for _, d in ipairs(self.doors) do use.remove(d) end end

-- A conversation. "flag" is set only once it has all been heard.
function M.say(self, flag, lines, after)
	self.talking, self.after = flag, after
	msg.post(HUD, "talk", { lines = lines, done = msg.url() })
end

-- A remark the player hears only once.
function M.once(flag, lines)
	if state.seen[flag] then return false end
	state.seen[flag] = true
	msg.post(HUD, "bark", { lines = lines })
	return true
end

-- Puts numbers into a line, as in "after {time} seconds".
function M.fill(lines, values)
	local out = {}
	for i, line in ipairs(lines) do out[i] = { who = line.who, text = line.text:gsub("{(%w+)}", values) } end
	return out
end

function M.update(self, dt) quake.update(self, dt) end

function M.on_message(self, message_id, message)
	if message_id == hash("blink") then
		quake.blink(self, message.seconds)
	elseif message_id == hash("talked") then
		if self.talking then state.seen[self.talking] = true end
		local after = self.after
		self.talking, self.after = nil, nil
		if after then after() end
	elseif message_id == hash("use") and message.go then
		local door = self.o.doors[message.go]
		local to = door.to
		if door.open and not door.open() then return sound.play("clunk", 0.3, 1.4) end      -- its words say why
		msg.post("main:/rooms", "go_to", { room = to.room, x = to.x, y = to.y or 64 })
	end
end

function M.on_input(self, action_id, action)
	local o = self.o
	if o.hints and action_id == hash("hint") and action.pressed and not state.busy and not state.solved[o.solved] and state.seen[o.flag] then
		state.hints = state.hints % #o.hints + 1
		msg.post(HUD, "bark", { lines = { o.hints[state.hints] } })
	end
end

return M
