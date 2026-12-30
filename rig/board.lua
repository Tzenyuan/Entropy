-- The chalkboard in each room of Chapter 2. It keeps the last five tries.
local sound = require("game.sound")
local state = require("game.state")
local M = {}
M.ROWS = 5

-- A long room has copies of its board, so one is always in view. These have a
-- board of their own.
local COPIES = { "/slate", "/slate2", "/slate3" }
local OWN = { one_path = { "/slate" }, two_paths = { "/slate2" }, engine_lift = { "/slate" }, engine_bar = { "/slate2" }, engine_cores = { "/slate3" } }

function M.write(room, columns)
	local rows = state.tries[room] or {}
	for _, id in ipairs(OWN[room] or COPIES) do
		if go.exists(id) then
			for r = 1, M.ROWS do
				for c = 1, columns do label.set_text(id .. "#r" .. r .. "c" .. c, rows[r] and rows[r][c] or "") end
			end
		end
	end
end

-- key: what makes this try different from others.  cells: the words in its
-- row.  xp: earned only for a setting that was never tried before.
function M.add(room, key, cells, xp)
	local rows, flag = state.tries[room] or {}, "test_" .. room .. "_" .. key
	state.tries[room] = rows
	for i, row in ipairs(rows) do if row.key == key then table.remove(rows, i) break end end      -- the newest goes last
	cells.key = key
	table.insert(rows, cells)
	if #rows > M.ROWS then table.remove(rows, 1) end
	if not state.seen[flag] then
		state.seen[flag] = true
		state.xp = state.xp + xp
	end
	sound.play("chalk", 0.5)
	M.write(room, #cells)
end
return M
