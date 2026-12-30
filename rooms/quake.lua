-- The city shudders now and then: the floor shakes, lights dip, dust falls.
local lights = require("game.lights")
local settings = require("game.settings")
local sound = require("game.sound")
local state = require("game.state")
local view = require("game.view")

local M = {}

function M.init(self, first)
	self.next_quake, self.dark = first, 0
	lights.power = 1
end

function M.blink(self, seconds) self.dark = seconds end

function M.now(self, size)
	state.shake = math.max(state.shake, size)
	sound.play("rumble", 0.35 + size * 0.1)
	M.blink(self, 0.9)
	for i = 1, 5 do
		local x = view.x + (math.random() - 0.5) * 560
		timer.delay(0.15 * i, false, function()
			msg.post("/effects", "burst", { kind = "dust", x = x, y = view.y + 172, count = 4, wide = 40 })
			if state.zone then return end                -- nothing falls where there is no gravity
			msg.post("/effects", "burst", { kind = "rubble", x = x, y = view.y + 185, count = 3, wide = 50 })
		end)
	end
end

function M.update(self, dt)
	local calm = state.busy or state.solved.stop_the_fall      -- once the city is safe, it never shudders again
	self.next_quake = self.next_quake - (calm and 0 or dt)
	if self.next_quake <= 0 then
		self.next_quake = 22 + math.random() * 20
		if not state.riding then M.now(self, 2.5) end
	end
	self.dark = math.max(0, self.dark - dt)
	-- The lights dip three times a second at most, which is safe for everyone.
	local low = math.floor(self.dark * 6) % 2 == 0
	lights.power = self.dark > 0 and (low and 0.9 - 0.65 * settings.flashing() or 0.9) or 1
end

return M
