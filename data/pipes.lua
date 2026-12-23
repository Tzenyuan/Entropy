-- Where golden light runs through the pipes of each room in Chapter 2. The
-- points are listed from left to right, the way the light flows: towards the
-- Genesis Engine. Once the Energy Core works, it flows back to the city.
-- every: units between two drops of light.  speed: units each second.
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
}
