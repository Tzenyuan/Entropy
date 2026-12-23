-- Works out the current goal from what has already happened. Nothing extra is
-- saved, so the goal can never disagree with the story.
local quests = require("data.quests")

local M = {}

function M.current(state)
	if state.asleep then return nil end
	for _, quest in ipairs(quests) do
		local done = quest.done
		if not (done and state[done[1]][done[2]]) then return quest.text end
	end
end

return M
