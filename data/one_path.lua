-- Everything about the puzzle "One path" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "One path",
	volts = 12, goal = 2,                        -- volts, and the amps both lamps need
	harbour = 2,                                 -- ohms: the lamp that is already there
	rack = { 1, 2, 3, 4, 5, 6 },                 -- ohms: the lamps to choose from
	answer = 4,
	xp = { new_test = 5, solved = 100 },

	say = {
		enter = {                                -- Wren calls first
			{ who = "Wren", text = "If you get that Engine running, what happens to us down here?" },
			you("I don't know yet."),
			{ who = "Wren", text = "That's the first time you've said that. Usually you promise." },
		},
		task = {
			nova("Two lamps share one path. Set the current they need."),
			nova("They need 2 amps from 12 volts. The harbour lamp is 2 ohms. The hospital lamp is missing."),
		},
		wrong = { nova("{total} ohms on one path, so {current} amps. The lamps need 2.") },
		solved = {
			you("I took out one lamp, and they both went dark."),
			nova("One path. That was the whole city."),
			nova("On one path, resistances add up and the same current passes through everything."),
		},
	},
	hints = {
		nova("Measure the current before, between and after the lamps."),
		nova("Add the two resistances together. That is what the supply feels. How much current gets through?"),
		nova("First find the resistance the whole path needs. The harbour lamp is already part of it."),
	},
	journal = {
		title = "One path", heading = { "One path" },
		idea = "Parts on the same path share one current. It is the same before, between and after them. Their resistances add up, and they "
			.. "divide the voltage between them.",
		note = "I took out the lamp in the harbour, and the hospital went dark too.",
		formula = "total resistance\n= the first + the second",
	},
}
