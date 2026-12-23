-- Compares the game's spoken lines with Dialogue.md, the writer's own script.
-- That file has the whole story in it, so it isn't in the public repo. Without
-- it the lines are only counted, and the tests say so.
local M = {}

local file = io.open("Dialogue.md", "rb")
local script = file and file:read("*a")
if file then file:close() end

M.result = script and "match Dialogue.md" or "counted, not compared (Dialogue.md isn't here)"

function M.has(words) return not script or script:find(words, 1, true) ~= nil end

return M
