-- Shared by the Chapter 2 tests: checks one thing at a time, and compares
-- spoken lines with Dialogue.md.
local notes = require("tests.notes")
local M = { passed = 0 }

function M.check(name, ok)
	if not ok then error("FAILED: " .. name, 2) end
	M.passed = M.passed + 1
	print("ok   " .. name)
end

function M.near(a, b) return math.abs(a - b) < 1e-9 end

-- Every value from low to high, as a player turning a wheel would meet them.
function M.range(low, high, step)
	local out = {}
	for i = 0, math.floor((high - low) / step + 0.5) do out[#out + 1] = low + i * step end
	return out
end

-- groups: lists of spoken lines, such as a puzzle's "say" and its hints.
function M.spoken(expected, ...)
	local count = 0
	for _, group in ipairs({ ... }) do
		local function walk(list)
			if list.text then
				if not notes.has(list.text) then error("FAILED: not in Dialogue.md: " .. list.text) end
				count = count + 1
			else for _, item in pairs(list) do if type(item) == "table" then walk(item) end end end
		end
		walk(group)
	end
	M.check(count .. " spoken lines " .. notes.result, count == expected)
end

function M.finish() print(M.passed .. " tests passed") end

return M
