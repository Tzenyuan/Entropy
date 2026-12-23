-- Where golden light runs through the pipes of each room in Chapter 2. The
-- points are listed from left to right, the way the light flows: towards the
-- Genesis Engine. Once the Energy Core works, it flows back to the city.
-- every: units between two drops of light.  speed: units each second.

-- A cable that sags between two hooks, as a list of short straight pieces.
local function cable(x1, y1, x2, y2, sag, points)
	points = points or {}
	for i = #points > 0 and 1 or 0, 12 do
		local t = i / 12
		points[#points + 1] = { x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - math.sin(t * math.pi) * sag }
	end
	return points
end

return {
	street = {
		{ points = { { -40, 31 }, { 1440, 31 } }, every = 84, speed = 62 },
		{ points = { { -40, 12 }, { 1440, 12 } }, every = 130, speed = 44, size = 0.35 },
	},
	hill = {
		{ points = { { -40, 31 }, { 1816, 31 } }, every = 84, speed = 62 },
		{ points = { { -40, 12 }, { 1816, 12 } }, every = 130, speed = 44, size = 0.35 },
	},
	yard = {
		{ points = { { -40, 31 }, { 1690, 31 } }, every = 84, speed = 62 },
		{ points = { { -40, 12 }, { 1690, 12 } }, every = 130, speed = 44, size = 0.35 },
	},
	post = {
		{ points = { { -40, 31 }, { 1590, 31 } }, every = 84, speed = 64 },
		{ points = { { -40, 12 }, { 1590, 12 } }, every = 130, speed = 46, size = 0.35 },
	},
	centre = {
		{ points = { { -40, 31 }, { 1570, 31 } }, every = 72, speed = 72 },
		{ points = { { -40, 12 }, { 1570, 12 } }, every = 104, speed = 54, size = 0.35 },
	},
	energy = {
		{ points = { { -40, 31 }, { 1380, 31 } }, every = 72, speed = 78 },
		{ points = { { -40, 12 }, { 1380, 12 } }, every = 104, speed = 58, size = 0.35 },
		{ points = cable(450, 310, 970, 316, 13, cable(95, 313, 450, 310, 7)), every = 118, speed = 90, size = 0.3 },
		{ points = cable(450, 299, 970, 311, 19, cable(95, 302, 450, 299, 11)), every = 146, speed = 76, size = 0.3 },
		{ points = cable(450, 288, 970, 306, 25, cable(95, 291, 450, 288, 15)), every = 132, speed = 84, size = 0.3 },
	},
}
