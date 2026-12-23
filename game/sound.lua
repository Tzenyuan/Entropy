-- Plays sounds. They all live on one object in main/main.collection, so any
-- room can use them. Pitch 1 is normal, 2 is twice as high.
local M = {}

function M.play(name, gain, pitch)
	msg.post("main:/sound#script", "play", { name = name, gain = gain or 1, pitch = pitch or 1 })
end

-- Changes a sound that never stops, such as a motor's hum.
function M.level(name, gain, pitch)
	msg.post("main:/sound#script", "level", { name = name, gain = gain, pitch = pitch or 1 })
end

return M
