-- Which Journal pages the player has earned. The first is about the world:
-- the seven days heard on the radios. Then come Lucia's drawings, the old
-- recording, and a page for each solved puzzle.
local records = require("data.records")
local drawings = require("data.drawings")
local scraps = require("data.scraps")

local M = { PUZZLES = { "the_drop", "the_heavy_switch", "the_runaway_cart", "dead_lift", "the_gap", "stop_the_fall",
	"the_slope", "the_flywheel", "the_spring_lift", "the_rough_track", "the_energy_core", "the_broken_line", "the_dark_door", "the_burning_fuse", "one_path", "two_paths", "open_the_engine" } }

function M.days(state)                           -- how many radios have been heard
	local n = 0
	for day = 1, #records do if state.seen["day" .. day] then n = n + 1 end end
	return n
end

function M.drawings(state)                       -- how many of Lucia's drawings have been found
	local n = 0
	for i = 1, #drawings do if state.seen["drawing" .. i] then n = n + 1 end end
	return n
end

function M.scraps(state)                         -- how much of the old recording has been heard
	local n = 0
	for i = 1, #scraps do if state.seen["scrap" .. i] then n = n + 1 end end
	return n
end

local function solved(state)
	local n = 0
	for _, name in ipairs(M.PUZZLES) do if state.solved[name] then n = n + 1 end end
	return n
end

-- Something was just added to this page, so the Journal opens there next time,
-- unless a newer puzzle page arrives first.
function M.added(state, name) state.new_page = { name = name, solved = solved(state) } end

-- The number of the page to open first: the newest one.
function M.newest(state)
	local list, new = M.list(state), state.new_page
	if new and new.solved == solved(state) then
		for i, name in ipairs(list) do if name == new.name then return i end end
	end
	return #list
end

-- The names of the pages to show, in order.
function M.list(state)
	local out = {}
	if M.days(state) > 0 then out[1] = "seven_days" end
	if M.drawings(state) > 0 then out[#out + 1] = "drawings" end
	if M.scraps(state) > 0 then out[#out + 1] = "scraps" end
	for _, name in ipairs(M.PUZZLES) do if state.solved[name] then out[#out + 1] = name end end
	return out
end

function M.any(state) return #M.list(state) > 0 end

return M
