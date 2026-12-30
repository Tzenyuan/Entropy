-- Everything about the puzzle "The dark door" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The dark door",
	volts = 12,                                  -- the door's own supply. It can't be changed
	coil = { min = 1, max = 12, start = 1 },     -- ohms, on the bench and on the door
	bench = { min = 1, max = 6 },                -- volts: one for each battery jar
	bolts = { { goal = 2, answer = 6 }, { goal = 1, answer = 12 } },      -- amps, then the coil that gives them
	xp = { new_test = 5, solved = 100 },

	say = {
		enter = {
			nova("The door motor needs the right current. Use the Multimeter."),
			nova("The first bolt needs 2 amps, and the door has 12 volts. The bench stops at 6, so it cannot tell you everything."),
		},
		low = { nova("{current} amps. The bolt needs {goal}. The coil is holding too much back.") },
		high = { nova("{current} amps. The bolt needs {goal}. The coil is letting too much through.") },
		bolt = { nova("The second bolt is smaller. It needs 1 amp."), you("Half the current, from the same supply.") },
		solved = { nova("Voltage pushes. Resistance holds back. Current is what gets through. Voltage equals current times resistance.") },
	},
	hints = {
		nova("Keep the voltage the same and change the resistance."),
		nova("Now keep the resistance the same and change the voltage. Look for a pattern in the three numbers."),
		nova("On the bench, 6 volts through 3 ohms gave 2 amps. The door pushes twice as hard."),
	},
	journal = {
		title = "Push, hold back, get through", heading = { "Push, hold back,", "get through" },
		idea = "Voltage is the push, and resistance is how much a part holds back. The current is what gets through. "
			.. "Twice the push gives twice the current. Twice the resistance gives half.",
		note = "Clip the Multimeter across a part to read volts, and into a gap to read amps.",
		formula = "voltage\n= current × resistance",
	},
}
