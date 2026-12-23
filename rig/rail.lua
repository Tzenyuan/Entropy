-- Where a cart is drawn on a magnetic rail: a hill at 45 degrees, then a level
-- track. The physics has a sharp corner at the foot of the hill, so a cart is
-- drawn at the average of a short piece of rail, which rounds the corner off.
local M = {}
local SLOPE, ROUND = math.sqrt(0.5), 1.6         -- metres of rail to average, each way

-- foot, y: the foot of the hill, in game units.  scale: units for each metre.
function M.new(foot, y, scale)
	local function raw(s)
		if s < 0 then return foot + s * SLOPE * scale, y - s * SLOPE * scale end
		return foot + s * scale, y
	end
	-- s is metres along the rail from the foot. Below 0 is up the hill.
	return function(s)
		local x, h = 0, 0
		for k = 0, 8 do
			local a, b = raw(s - ROUND + k * ROUND / 4)
			x, h = x + a / 9, h + b / 9
		end
		local x1, y1 = raw(s - ROUND)
		local x2, y2 = raw(s + ROUND)
		return x, h, math.atan2(y2 - y1, x2 - x1)
	end
end

function M.up(height) return -height / SLOPE end   -- a height, as metres of rail
return M
