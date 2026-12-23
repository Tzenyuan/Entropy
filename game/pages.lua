-- Which Journal pages the player has earned. The first is about the world:
-- the seven days heard on the radios. The rest come from solving puzzles.
local records = require("data.records")

local M = { PUZZLES = { "the_drop", "the_heavy_switch", "the_runaway_cart", "dead_lift", "the_gap", "stop_the_fall" } }

function M.days(state)                           -- how many radios have been heard
	local n = 0
	for day = 1, #records do if state.seen["day" .. day] then n = n + 1 end end
	return n
end

-- The names of the pages to show, in order.
function M.list(state)
	local out = {}
	if M.days(state) > 0 then out[1] = "seven_days" end
	for _, name in ipairs(M.PUZZLES) do if state.solved[name] then out[#out + 1] = name end end
	return out
end

function M.any(state) return #M.list(state) > 0 end

return M
