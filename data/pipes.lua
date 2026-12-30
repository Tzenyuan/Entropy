-- Where golden light runs through the pipes of each room in Chapter 2. The
-- points are listed from left to right, the way the light flows: towards the
-- Genesis Engine. Once the Energy Core works, it flows back to the city, except
-- where a room says "steady".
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
	rim = {                                      -- blue, along the cables under the deck and overhead
		steady = true,
		{ points = { { -40, 24 }, { 1440, 24 } }, every = 110, speed = 120 },
		{ points = { { -40, 11 }, { 1440, 11 } }, every = 150, speed = 90, size = 0.35 },
		{ points = cable(1013, 277, 1165, 285, 15, cable(313, 262, 1013, 277, 29, cable(90, 290, 313, 262, 17))), every = 170, speed = 150, size = 0.45, z = -0.61 },
		{ points = cable(947, 231, 1165, 247, 15, cable(247, 216, 947, 231, 20, cable(90, 252, 247, 216, 17))), every = 210, speed = 130, size = 0.45, z = -0.61 },
	},
	tower = {                                    -- under the deck, and up the mast
		steady = true,
		{ points = { { -40, 24 }, { 1020, 24 } }, every = 110, speed = 120 },
		{ points = { { -40, 11 }, { 1020, 11 } }, every = 150, speed = 90, size = 0.35 },
		{ points = { { 401, 64 }, { 401, 660 } }, every = 130, speed = 80, size = 0.4, z = -0.59 },
		{ points = { { 423, 660 }, { 423, 64 } }, every = 170, speed = 60, size = 0.4, z = -0.59 },
	},
	door = {
		steady = true,
		{ points = { { -40, 24 }, { 1040, 24 } }, every = 110, speed = 120 },
		{ points = { { -40, 11 }, { 1040, 11 } }, every = 150, speed = 90, size = 0.35 },
		{ points = { { -40, 330 }, { 752, 330 } }, every = 160, speed = 110, size = 0.4, z = -0.59 },
	},
	storm = {
		steady = true,
		{ points = { { 0, 27 }, { 560, 27 } }, every = 110, speed = 110 },
		{ points = { { 740, 27 }, { 1100, 27 } }, every = 110, speed = 110 },
		{ points = { { 1280, 27 }, { 1540, 27 } }, every = 110, speed = 110 },
	},
	exchange = {
		steady = true,
		{ points = { { -40, 24 }, { 1480, 24 } }, every = 110, speed = 120 },
		{ points = { { -40, 11 }, { 1480, 11 } }, every = 150, speed = 90, size = 0.35 },
		{ points = { { -40, 356 }, { 1480, 356 } }, every = 170, speed = 110, size = 0.4, z = -0.59 },
	},
	engine = {
		steady = true,
		{ points = { { -40, 24 }, { 400, 24 } }, every = 110, speed = 120 },
		{ points = { { 392, 214 }, { 1540, 214 } }, every = 120, speed = 130, size = 0.45 },
		{ points = { { 392, 670 }, { 1540, 670 } }, every = 170, speed = 110, size = 0.4, z = -0.59 },
	},
	energy = {
		{ points = { { -40, 31 }, { 1460, 31 } }, every = 72, speed = 78 },
		{ points = { { -40, 12 }, { 1460, 12 } }, every = 104, speed = 58, size = 0.35 },
		{ points = cable(450, 310, 970, 316, 13, cable(95, 313, 450, 310, 7)), every = 118, speed = 90, size = 0.3 },
		{ points = cable(450, 299, 970, 311, 19, cable(95, 302, 450, 299, 11)), every = 146, speed = 76, size = 0.3 },
		{ points = cable(450, 288, 970, 306, 25, cable(95, 291, 450, 288, 15)), every = 132, speed = 84, size = 0.3 },
	},
}
