-- Everything about the puzzle "Stop the fall" except its physics, and the
-- conversations that end Chapter 1.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "Stop the fall",
	mass = 5000,                                 -- kilograms, with everything on board
	snap = 0.6,                                  -- seconds of free fall before the engine starts
	force = { start = 50000, min = 30000, max = 70000, step = 10000 },    -- newtons
	shaft = {                                    -- metres, and metres each second
		first = 36, gap = 36, rings = 6,         -- where the docking rings are
		below = 22,                              -- from the last ring to the bottom
		above = 14,                              -- how far up it can go before it runs out of rail
		too_fast = 16,
	},
	dock = { near = 1.5, slow = 0.5, seconds = 0.8 },     -- what the clamps can catch
	safe = 2,                                    -- m/s², the same as on the lift
	xp = { solved = 80 },

	say = {
		enter = {
			nova("That is the Gravity Core. It holds up the city, and one clamp holds up the core."),
			you("Only one?"),
			nova("It has done very well."),
		},
		falling = {
			nova("The clamp has retired. A backup engine is pulling us up with 50,000 newtons."),
			you("And how much do we weigh?"),
			nova("50,000 newtons."),
			you("Then why are we still falling?"),
			nova("The core platform is dropping at a steady speed. Slow it to a stop, then hold it there."),
			nova("Stop beside a docking ring and the clamps will catch us. Its wall is marked in metres."),
			you("What if I get it wrong?"),
			nova("Then we test again in the simulator. We always have."),
		},
		missed = { nova("That was a docking ring. There are more. Not many more.") },
		rising = { you("Now we're going up!") },
		hover = { nova("Perfectly still, and nowhere near a ring. We are halfway there.") },
		simulator = {
			nova("That concludes the simulation."),
			you("That was a simulation? It felt real."),
			nova("They always do. Please take the lever again."),
		},
		fast = { nova("You pulled with less than our weight, so we fell faster every second. I stopped it at {speed} metres per second.") },
		up = { nova("You kept pulling with more than our weight. It stopped us, and then it carried on.") },
		bottom = { nova("The shaft ended before the fall did. You need more than {force} newtons to slow down, and somewhere to begin.") },
		solved = {
			you("We stopped. Was that the simulator?"),
			nova("No. That one was real."),
			nova("Equal forces do not mean standing still. They mean nothing changes. You had to change it, then make them equal again."),
			nova("The city has stopped falling. Gravity will return a little at a t"),
		},
		video = { who = "Figure", text = "If you're watching this, then the experiment has failed again." },
		after = {
			nova("Congratulations. One core has been restored."),
			you("Who was that?"),
			nova("Unknown data. Please disregard."),
			you("They were wearing my suit."),
			nova("It is a common suit."),
		},
	},
	hints = {
		nova("Slowing down is also acceleration. Which way must it point?"),
		nova("Once the platform stops, the forces must balance."),
		nova("At 60,000 newtons we lose 2 metres per second, every second. How long is that, and how far do we fall meanwhile?"),
	},

	journal = {
		heading = { "Stopping", "a fall" },
		title = "Stopping a fall",
		idea = "Balanced forces don't mean standing still. They mean the speed stays the same, whatever it is. "
			.. "To slow a fall, the push up must be bigger than the weight. Once it stops, the forces must "
			.. "balance again, or it starts to rise.",
		formula = "steady speed or still:\nforces are balanced",
		note = "All three of Newton's laws were in that shaft. I only noticed two of them at the time.",
	},
}
