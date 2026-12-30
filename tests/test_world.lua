-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local robot = require("game.robot")
local looks = require("data.looks")

local passed = 0
local function check(name, ok)
	if not ok then error("FAILED: " .. name) end
	passed = passed + 1
	print("ok   " .. name)
end

local FAR = 9999
local function run(bot, seconds, x, y, shaking)
	local noticed, low, high = 0, bot.x, bot.x
	for _ = 1, seconds * 60 do
		if robot.step(bot, 1 / 60, x, y or 0, shaking) then noticed = noticed + 1 end
		low, high = math.min(low, bot.x), math.max(high, bot.x)
	end
	return noticed, low, high
end

local bot = robot.new(100, 200, 150)
local noticed, low, high = run(bot, 60, FAR)
check("it sweeps its whole floor and stays on it", low == 100 and high == 200)
check("it notices nobody when alone", noticed == 0)

bot = robot.new(100, 200, 150)
check("it notices someone close, once", run(bot, 2, 130) == 1 and bot.mood == "watch")
check("it turns to face them", bot.way == -1)
local x = bot.x
run(bot, 4, 130)
check("then it goes back to work", bot.bored and bot.x ~= x)
run(bot, 1, FAR)
check("it is curious again after they leave", run(bot, 1, bot.x + 10) == 1)

bot = robot.new(100, 200, 150)
check("it ignores someone on another floor", run(bot, 2, 150, 300) == 0)
run(bot, 0.5, FAR, 0, true)
check("a shudder shocks it", bot.mood == "shock")
run(bot, 6, FAR)
check("and it recovers", bot.mood ~= "shock")

local notes = require("tests.notes")
local count = 0
local function spoken(lines)
	for _, line in ipairs(lines) do
		if not notes.has("**" .. line.who .. ":** " .. line.text) then error("FAILED: not in Dialogue.md: " .. line.text) end
		count = count + 1
	end
end
for _, room in ipairs({ "wake", "drop", "garden", "hall", "lift", "gap", "core", "street", "hill", "yard", "post", "centre", "energy", "rim", "tower", "door", "storm", "exchange", "engine" }) do
	for _, look in ipairs(looks[room]) do spoken(look.lines) spoken(look.later and look.later.lines or {}) end
	if looks.robots[room] then spoken(looks.robots[room]) end
end
check(count .. " remarks " .. notes.result, count == 164)

local parts = 0
for _, scene in ipairs(require("data.prologue")) do
	for _, words in ipairs(scene.lines) do
		if not notes.has("> " .. words) then error("FAILED: not in Dialogue.md: " .. words) end
		parts = parts + 1
	end
end
check("the prologue: " .. parts .. " lines " .. notes.result, parts == 9)

-- The bigger box for remarks holds three lines of about 43 letters.
local function lines_needed(text)
	local lines, width = 1, 0
	for word in text:gmatch("%S+") do
		if width > 0 and width + 1 + #word > 43 then lines, width = lines + 1, 0 end
		width = width + (width > 0 and 1 or 0) + #word
	end
	return lines
end
local TALKS = { enter = true, solved = true, glove = true, end_talk = true, simulator = true }   -- these use the big box
local long = {}
for _, name in ipairs({ "the_drop", "the_heavy_switch", "the_runaway_cart", "dead_lift", "the_gap", "stop_the_fall" }) do
	local data = require("data." .. name)
	for key, lines in pairs(data.say) do
		for _, line in ipairs(TALKS[key] and {} or lines[1] and lines or {}) do if lines_needed(line.text) > 3 then long[#long + 1] = name .. "." .. key .. ": " .. line.text end end
	end
	for _, line in ipairs(data.hints or {}) do if lines_needed(line.text) > 3 then long[#long + 1] = line.text end end
end
for _, name in ipairs({ "the_slope", "the_flywheel", "the_spring_lift", "the_rough_track", "the_energy_core" }) do      -- in Chapter 2 only these are remarks
	local data = require("data." .. name)
	for _, key in ipairs({ "wrong", "stopped", "slow", "fast", "low", "high", "harder" }) do
		for _, line in ipairs(data.say[key] or {}) do if lines_needed(line.text) > 3 then long[#long + 1] = name .. "." .. key .. ": " .. line.text end end
	end
	for _, line in ipairs(data.hints) do if lines_needed(line.text) > 3 then long[#long + 1] = line.text end end
end
for _, room in pairs(looks) do for _, look in ipairs(room) do for _, line in ipairs(look.lines or {}) do if lines_needed(line.text) > 3 then long[#long + 1] = line.text end end end end
check("every short remark fits its box" .. (#long > 0 and " NOT:\n" .. table.concat(long, "\n") or ""), #long == 0)
-- A letter the font doesn't have would show as "~" on the screen.
do
	local font, missing = {}, {}
	local file = assert(io.open("assets/fonts/chalk.fnt", "rb"))
	for id in file:read("*a"):gmatch("char id=(%d+)") do font[tonumber(id)] = true end
	file:close()
	local function code(letter)
		local a, b, c = letter:byte(1, 3)
		if a < 0x80 then return a elseif a < 0xE0 then return (a - 0xC0) * 64 + b - 0x80 end
		return (a - 0xE0) * 4096 + (b - 0x80) * 64 + (c or 0x80) - 0x80
	end
	local names = { "looks", "drawings", "city", "records", "quests", "echoes", "signal", "scraps" }
	for _, name in ipairs(require("game.pages").PUZZLES) do names[#names + 1] = name end
	local files = { "screens/journal.gui_script", "rig/coil.lua", "rig/flow.lua", "data/finale.lua" }
	for _, name in ipairs(names) do files[#files + 1] = "data/" .. name .. ".lua" end
	for _, name in ipairs(files) do
		local words = assert(io.open(name, "rb"))
		for letter in words:read("*a"):gmatch("[\194-\239][\128-\191]+") do if not font[code(letter)] then missing[#missing + 1] = letter end end
		words:close()
	end
	check("the font has every letter the game uses" .. (missing[1] and ", but not " .. table.concat(missing, " ") or ""), #missing == 0)
end

-- In the lift room, crates win over a radio that stands behind them.
do
	local file = assert(io.open("rooms/lift_room.collection", "rb"))
	local room = file:read("*a"):gsub("\r", "")
	file:close()
	local radio = tonumber(room:match('id: "radio"\n[^\n]*\n  position { x: (%d+)'))
	local clear, crates = true, 0
	for x in room:gmatch('id: "crate%d"\n[^\n]*\n  position { x: (%d+)') do
		crates = crates + 1
		if math.abs(tonumber(x) - radio) < 50 then clear = false end          -- a crate's reach and the radio's
	end
	check("no crate stands in front of the workshop radio", crates == 3 and clear)
end

print(passed .. " tests passed")
