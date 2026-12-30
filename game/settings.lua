-- The player's choices from the Settings page. They are kept apart from the
-- saved game, so starting again doesn't change the volume.
local M = { music = 8, sound = 8, shake = 2, flash = 2 }

M.LOUDEST = 10
M.SHAKES = { "Off", "Low", "Full" }              -- shake 0, 1 and 2
M.FLASHES = { "Off", "Soft", "Full" }            -- lightning and flickering lights
local MOST = { music = M.LOUDEST, sound = M.LOUDEST, shake = 2, flash = 2 }

-- 8 is the volume the game was mixed at. Squaring makes each step sound even.
function M.volume(name) return (M[name] / 8) ^ 2 end
function M.shaking() return ({ [0] = 0, 0.35, 1 })[M.shake] end
function M.flashing() return ({ [0] = 0, 0.35, 1 })[M.flash] end

function M.change(name, by)
	local was = M[name]
	M[name] = math.max(0, math.min(MOST[name], was + by))
	return M[name] ~= was
end

local function file() return sys.get_save_file("entropy", "settings") end

function M.save()
	return (pcall(function() sys.save(file(), { music = M.music, sound = M.sound, shake = M.shake, flash = M.flash }) end))
end

function M.load()
	local ok, data = pcall(function() return sys.load(file()) end)
	if not ok or type(data) ~= "table" then return end
	for name, most in pairs(MOST) do
		local v = data[name]
		if type(v) == "number" and v % 1 == 0 and v >= 0 and v <= most then M[name] = v end
	end
end

return M
