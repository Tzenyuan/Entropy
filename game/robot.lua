-- How the cleaning robot decides what to do. No graphics here, so it can be
-- tested. scenery/robot.script draws the result.
local M = {}

M.SPEED = 26                                     -- pixels a second
local NEAR, PATIENCE = 48, 4                     -- how close it notices you, and for how many seconds

function M.new(left, right, x)
	return { left = left, right = right, x = x, way = 1, mood = "roll", time = 0, rest = 5 }
end

local function become(bot, mood, seconds)
	bot.mood, bot.time = mood, seconds or 0
end

-- x, y: the player, measured from the robot's floor.  shaking: is the city shuddering?
-- Returns true at the moment it notices the player.
function M.step(bot, dt, x, y, shaking)
	bot.time = bot.time - dt
	local close = math.abs(x - bot.x) < NEAR and math.abs(y) < 40
	if not close then bot.bored = false end

	if shaking then
		become(bot, "shock", 1)
	elseif bot.mood == "shock" then
		if bot.time <= 0 then become(bot, "think", 1.5) end
	elseif close and not bot.bored then
		local noticed = bot.mood ~= "watch"
		if noticed then become(bot, "watch", PATIENCE) end
		if math.abs(x - bot.x) > 4 then bot.way = x > bot.x and 1 or -1 end
		if bot.time <= 0 then                        -- it has work to do
			bot.bored = true
			become(bot, "roll")
		end
		return noticed
	elseif bot.mood == "watch" then
		become(bot, "roll")
	elseif bot.mood == "think" then
		if bot.time <= 0 then become(bot, "roll") end
	else
		bot.x = bot.x + bot.way * M.SPEED * dt
		bot.rest = bot.rest - dt
		if bot.x >= bot.right or bot.x <= bot.left then
			bot.x = math.max(bot.left, math.min(bot.right, bot.x))
			bot.way = bot.x >= bot.right and -1 or 1
			become(bot, "think", 1.6)
		elseif bot.rest <= 0 then
			bot.rest = 4 + bot.x % 5                   -- not the same every time
			become(bot, "think", 1.6)
		end
	end
	return false
end

return M
