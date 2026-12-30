-- Everything about the puzzle "The broken line" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The broken line",
	volts = 12,
	lamp = 1.5,                                  -- ohms, in each of the tower's lamps
	lamps = { "lamp1", "lamp2", "lamp3", "lamp4" },
	-- Cables nobody needs to touch, and the three with a loose end. A loose end
	-- can go on any post that is still free.
	fixed = { lamp1 = "lamp2", lamp3 = "lamp4" },
	loose = { "plus", "lamp2", "lamp4" },
	free = { "lamp1", "lamp3", "minus" },
	xp = { solved = 100 },

	say = {
		enter = { nova("Reconnect the tower.") },
		first = { you("I joined it. Why is it still dark?"), nova("You joined that one.") },
		short = { nova("The current ran straight home without passing a lamp. The supply has switched itself off.") },
		missed = { nova("A complete path. But {count} of the lamps are not on it.") },
		solved = { nova("Current needs one complete path. Break it anywhere and it stops everywhere.") },
		bag = {
			you("Two clips and a dial."),
			nova("A Multimeter. Suri took it everywhere. Clip it across something, and it reads the push. Clip it into a gap, and it reads the flow."),
			you("Volts for the push. Amps for the flow."),
			nova("You have used one before. That is one of the answers I owe you."),
		},
		signal = { { who = "Signal", text = "Don't trust the..." } },
	},
	hints = {
		nova("Follow the wire with your finger, all the way round and back to the supply."),
		nova("Open the circuit in a different place. Does the place matter?"),
		nova("Start at the supply and follow the glowing posts. A cable end with nothing on it is a gap."),
	},
	journal = {
		title = "One complete path", heading = { "One complete", "path" },
		idea = "Current has to leave the supply, go through everything, and come all the way back. One gap stops it everywhere at once, "
			.. "even in the lamps before the gap.",
		note = "I joined the first cable and nothing happened. The last gap was right beside where I started.",
		formula = "a gap anywhere\n= no current anywhere",
	},
}
