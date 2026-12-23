-- Everything about the puzzle "The heavy switch" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The heavy switch",
	gravity = { start = 2, least = 2, most = 12 },          -- N/kg, one step at a time
	field = { left = 196, right = 1120 },                   -- where the glove works
	strength = 500,                                         -- the most the player can lift, in newtons
	ledge = { left = 770, right = 900, top = 204 },
	crates = { { mass = 60, x = 262, y = 64, half = 14 }, { mass = 120, x = 835, y = 204, half = 18 } },
	switches = {
		{ x = 440, needs = 600, gate = 560 },
		{ x = 1020, needs = 600, most = 600, gate = 1130 },
	},
	xp = { new_weighing = 5, first = 15, solved = 50 },

	glove = {
		nova("That is a Gravity Glove. It changes gravity inside marked zones."),
		you("It just unlocked for me."),
		nova("How fortunate."),
	},
	say = {
		enter = {
			you("Everything is floating."),
			nova("Gravity is weak here. You will want to try the crate on the left first."),
			you("I was about to do that."),
			nova("Yes."),
		},
		glove_on = { nova("The switch needs a strong enough push. Use the glove.") },
		no_glove = { you("It won't move. I need a better grip."), nova("There is a glove by the door you came through.") },
		too_heavy = { you("Too heavy! I lifted this a minute ago."), nova("The crate has not changed. Gravity has.") },
		too_little = { nova("{weight} newtons. It needs 600.") },
		first = { you("Same crate. More weight."), nova("The next switch is delicate. It wants exactly 600 newtons, and that crate is staying here.") },
		too_much = { nova("{weight} newtons. Too much, so it has locked itself. Ease off.") },
		solved = {
			nova("Mass is how much stuff is there. Weight is how hard gravity pulls on it."),
			you("So on the Moon I'd weigh less, but I'd still be all of me?"),
			nova("Regrettably, yes."),
		},
	},
	hints = {
		nova("You can use the arrow keys to change gravity while you are inside the marked zone."),
		nova("Change gravity, then read both the mass and the weight."),
		nova("Try a crate twice as heavy, then try gravity twice as strong. Compare them."),
	},
	journal = {
		title = "Mass and weight", heading = { "Mass and", "weight" },
		idea = "Mass is how much stuff is there, in kilograms. It stays the same everywhere. Weight is how hard gravity pulls on it, in newtons.",
		note = "The Moon pulls with only 1.6 N on each kilogram. I would weigh 96 N there, and jump over my own head.",
		formula = "weight\n= mass × gravity",
	},
}
