-- Everything about the puzzle "Two paths" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "Two paths",
	volts = 12,
	harbour = 6, hospital = 3,                   -- ohms
	supply = { min = 0, max = 12 },              -- amps: what the player tells the supply to have ready
	answer = 6,
	xp = { new_test = 5, solved = 100 },

	say = {
		task = {
			nova("Give each lamp its own path. Then remove one."),
			nova("Tell the supply how much current to have ready. It checks once, and switches off if you are wrong."),
		},
		one = { nova("They are still sharing one path, and only {current} amps. Give each lamp its own way there and back.") },
		dark = { nova("One lamp is still dark. It has no path to the supply and back.") },
		short = { nova("That cable goes from the supply straight back to the supply. It has switched itself off.") },
		wrong = { nova("You promised {set} amps, and the lamps took {current}. The supply has switched itself off.") },
		solved = {
			you("The harbour is dark, and the hospital didn't even flicker."),
			nova("Suri drew this on the last page of her notebook."),
			nova("Each path gets the full voltage, and the currents add up. One can fail without the other."),
		},
	},
	hints = {
		nova("Measure the voltage across each lamp."),
		nova("Measure the current in each path. The supply has to give both at once."),
		nova("Each lamp feels all 12 volts. Work out one current at a time, then add them."),
	},
	journal = {
		title = "Two paths", heading = { "Two paths" },
		idea = "When each part has its own way there and back, each one gets the full voltage, as if the others were not there. "
			.. "The supply gives all of their currents added together.",
		note = "One lamp failed, and the other never noticed. The city should have been built like this.",
		formula = "total current\n= the first + the second",
	},
}
