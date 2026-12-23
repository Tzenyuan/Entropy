-- Everything about the puzzle "The dead lift" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.

local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The dead lift",

	-- The real lift, in the city. Anything carried inside adds its own mass.
	mass = { cage = 140, player = 60, crate = 50 },
	safe_acceleration = 2,
	shaft = { top = 16, roof = 17.25, pit = 1.25, brake = 2 },
	force = { min = 0, max = 4000, step = 100, start = 1000 },

	-- The test rig. It is too small for 200 kg, so the answer can't be copied:
	-- the player has to spot the pattern.
	rig = {
		rail = 5.8,                       -- metres of travel
		crates = 3,                       -- the most it can hold
		force = { min = 0, max = 3000, step = 100, start = 300 },
	},

	xp = { new_experiment = 5, solved = 50 },

	say = {
		enter = {
			you("The stairs are gone. That leaves the lift."),
			nova("Its computer has failed. Someone must set the motor by hand."),
			nova("Set the motor force. Too little and it falls. Too much and it hits the roof."),
			you("So how much is right?"),
			nova("Ask the test rig. It carries 150 kilograms at most, so it cannot tell you everything."),
		},
		empty = { you("It needs something to lift. One of those crates, maybe.") },
		holds = { nova("It is holding still. The motor pulls up exactly as hard as gravity pulls down.") },
		safe = { nova("Each second, it moves 2 metres per second faster. A passenger would survive that.") },
		crash = { you("Good thing I'm not in there.") },
		plate = {
			nova("The empty cage has a mass of 140 kilograms. You have a mass of 60."),
			you("How do you know that?"),
			nova("I checked while you slept."),
		},
		fell = { nova("Gravity pulled with {weight} newtons. The motor pulled with {force}. Gravity won.") },
		still = { nova("{force} newtons up, {weight} newtons down. Perfectly balanced. You may be here some time.") },
		short = { nova("The brakes stopped you {gap} metres too low. You needed to speed up faster.") },
		roof = { nova("You were too fast for the brakes. The roof is also unhappy.") },
		crate = { nova("You also brought a crate. The lift now has {mass} kilograms to move.") },
		solved = {
			nova("Overall force equals mass times acceleration. That is Newton's Second Law."),
			you("The city. It really is falling."),
			nova("Yes. I did mention it."),
		},
	},
	hints = {
		nova("First find the force that holds the lift still."),
		nova("Any force beyond that speeds it up. Double the mass and see what happens."),
	},

	journal = {
		heading = { "Newton's", "Second Law" },
		title = "Newton's Second Law",
		idea = "When forces don't balance, things speed up or slow down. What counts is the overall force: "
			.. "the pushes one way, minus the pushes the other way. A bigger overall force gives more "
			.. "acceleration. A bigger mass gives less.",
		formula = "overall force = mass × acceleration",
		note = "Chapters use 10 N of weight for each kilogram. Earth's real value is about 9.8.",
	},
}
