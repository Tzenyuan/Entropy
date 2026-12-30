-- Everything about the puzzle "The burning fuse" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The burning fuse",
	motor = 3, fuse = 3,                         -- amps: what a motor needs, and the most a fuse can carry
	coil = { min = 1, max = 12, start = 12 },    -- ohms
	spans = { { volts = 12, answer = 4 }, { volts = 24, answer = 8 } },
	xp = { new_test = 5, solved = 100 },

	say = {
		enter = { you("That voice was mine."), nova("Yes. Mind the sparks.") },
		task = {
			nova("The fuse burns out if the current is too high. Protect it."),
			nova("Each motor needs 3 amps, and each fuse melts above 3. The first span has 12 volts."),
		},
		high = { nova("{current} amps. The fuse melted, so the motor did not. Take another from the box.") },
		low = { nova("{current} amps. The fuse is safe, and the motor is asleep. It needs 3.") },
		melted = { you("How many fuses are in this box?"), nova("Suri stopped ordering them one at a time.") },
		span = { nova("The storm has reached the second span. It has 24 volts now."), you("Twice the push, and the same fuse.") },
		solved = { nova("Less resistance lets more current through. A fuse breaks first, so nothing else has to.") },
		signal = { { who = "Signal", text = "Don't trust the person you were." } },
	},
	hints = {
		nova("Lower the resistance a little at a time and watch the current."),
		nova("You know the voltage and the largest safe current. What is left to find?"),
		nova("Twice the voltage pushes twice the current through the same coil. What would bring it back to 3?"),
	},
	journal = {
		title = "The part that breaks first", heading = { "The part that", "breaks first" },
		idea = "Less resistance lets more current through, and too much current makes things hot. A fuse is a thin wire that melts first, "
			.. "so that nothing more important does.",
		note = "Twice the voltage needed twice the resistance to keep the current the same.",
		formula = "resistance\n= voltage ÷ current",
	},
}
