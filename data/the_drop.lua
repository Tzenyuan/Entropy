-- Everything about the puzzle "The drop" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The drop",
	-- "top" is the fastest each one can fall through air, in metres per second.
	weights = {
		{ name = "PAPER", words = "paper ball", mass = "10 G", top = 6.5 },
		{ name = "TIN", words = "empty tin", mass = "100 G", top = 16 },
		{ name = "STEEL", words = "steel block", mass = "20 KG", top = 127 },
	},
	heights = { 5, 10, 15, 20, 25, 30 },         -- metres
	start = { { weight = 3, height = 6 }, { weight = 1, height = 2 } },
	lock = { seconds = 2, slack = 0.1 },         -- the bolts are free for a moment, 2 s after the lever
	xp = { new_drop = 5, solved = 50 },

	say = {
		enter = {
			nova("This was the goods lift. It left yesterday, without its cable."),
			you("And the door on the other side?"),
			nova("Dr Cole built the lock. Two bolts, one under each tube. Both must be struck together, two seconds after you pull the lever."),
			you("That's a strange lock."),
			nova("She disliked visitors who guess. Drop two objects. Watch when each one lands."),
		},
		air = {
			you("The paper took much longer. So light things fall more slowly?"),
			nova("That is what everyone sees. The tubes are full of air."),
		},
		no_air = {
			you("They landed together! One of them weighs almost nothing."),
			nova("I have watched it many times. It is still rather good."),
		},
		apart = { nova("The {first} landed {gap} seconds before the {second}. The bolts must be struck together.") },
		early_or_late = { nova("They landed together, after {time} seconds. The bolts are only free at 2.") },
		air_inside = {
			nova("Struck on time. But the lock also reads the air gauge, and there is air in the tubes."),
			nova("Dr Cole did not accept results that had air in them."),
		},
		solved = {
			nova("Without air in the way, heavy and light things fall together. Gravity speeds them up equally."),
			you("So how fast were they going?"),
			nova("20 metres per second. Each second of falling adds another 10."),
			you("And how long has this city been falling?"),
			nova("Let us keep moving."),
		},
	},
	hints = {
		nova("Keep the height the same and change only the mass."),
		nova("Look at the clock, not the size of the crash."),
		nova("Pump the air out first. Then look for the height that takes exactly two seconds."),
	},

	journal = {
		heading = { "Falling", "together" },
		title = "Falling together",
		idea = "Gravity makes everything fall faster and faster, by 10 metres per second every second. "
			.. "Mass makes no difference. Light things only seem slower because air pushes back on them.",
		formula = "distance fallen = 5 × time × time\n(from rest, with no air)",
		note = "On Earth the real number is about 9.8, not 10. I use 10 because life is short.",
	},
}
