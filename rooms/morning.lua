-- What the two endings share: a new morning, clouds going past, and people who
-- are awake again. Neither ending has more of it than the other.
local finale = require("data.finale")
local lights = require("game.lights")
local quake = require("rooms.quake")
local sound = require("game.sound")
local state = require("game.state")

local M = {}
M.LIGHT = vmath.vector4(0.86, 0.84, 0.9, 1)
local LOW, HIGH = -160, 520                      -- where a cloud leaves the picture, and comes in again

function M.enter(self, walkers)
	msg.post(".", "acquire_input_focus")
	state.busy = true                              -- each ending opens by itself
	self.time, self.clouds, self.walkers, self.wind = 0, {}, walkers or {}, 0
	quake.init(self, 9999)                         -- the city never shudders again
	while go.exists("/cloud" .. #self.clouds + 1) do
		local id = "/cloud" .. #self.clouds + 1
		local at = go.get_position(id)
		self.clouds[#self.clouds + 1] = { id = id, x = at.x, y = at.y, z = at.z, depth = 0.55 + #self.clouds % 3 * 0.3 }
	end
	for _, w in ipairs(self.walkers) do w.x, w.way = go.get_position(w.id).x, w.way or 1 sprite.set_hflip(w.id .. "#sprite", w.way < 0) end
end

-- wind: how fast the clouds go past. Up when the city sinks, down when it rises.
function M.update(self, dt)
	self.time = self.time + dt
	quake.update(self, dt)
	for i, c in ipairs(self.clouds) do
		c.y = c.y + self.wind * c.depth * dt
		if self.clearing then                        -- the last of them stay up in the sky
			local k = math.max(0, math.min(1, (c.y - 190) / 70))
			c.shown = (c.shown or 1) + (k - (c.shown or 1)) * math.min(1, dt)
			go.set(c.id .. "#sprite", "tint", vmath.vector4(c.shown))
		elseif c.y > HIGH then c.y = LOW elseif c.y < LOW then c.y = HIGH end
		go.set_position(vmath.vector3(c.x + math.sin(self.time * 0.07 + i) * 26, c.y, c.z), c.id)
	end
	for _, w in ipairs(self.walkers) do            -- somebody on their way to work
		w.x = w.x + w.way * w.speed * dt
		if w.x > w.right or w.x < w.left then w.way = -w.way sprite.set_hflip(w.id .. "#sprite", w.way < 0) end
		go.set_position(vmath.vector3(w.x, 64, w.z or -0.1), w.id)
	end
end

-- One person crosses to a place, then does something else there.
function M.go_to(id, to, seconds, walk, after, done)
	local from = go.get_position(id)
	sprite.play_flipbook(id .. "#sprite", walk)
	sprite.set_hflip(id .. "#sprite", to.x < from.x)
	go.animate(id, "position", go.PLAYBACK_ONCE_FORWARD, vmath.vector3(to.x, to.y or from.y, from.z), go.EASING_LINEAR, seconds, 0, function()
		sprite.play_flipbook(id .. "#sprite", after)
		if done then done() end
	end)
end

function M.last(self, which)
	state.busy = true
	state.seen["ended_" .. which] = true
	for _, name in ipairs({ "drums", "pulse", "signal", "ticks", "hum" }) do sound.level(name, 0) end
	msg.post("/ending#gui", "last", { words = finale.last[which], thanks = finale.last.both, picture = "last_" .. which })
end

function M.brighten(k) local dark = vmath.vector4(0.16, 0.17, 0.32, 1) lights.ambient = dark + (M.LIGHT - dark) * k end

return M
