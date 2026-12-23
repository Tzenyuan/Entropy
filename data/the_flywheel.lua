-- Everything about the puzzle "The flywheel yard" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function wren(text) return { who = "Wren", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The flywheel yard",
	balls = { 1, 2, 4 },                         -- kg
	test = { 5, 10 },                            -- m/s: the speeds of the test thrower
	speeds = { 5, 10, 15, 20, 25, 30 },          -- m/s: the speeds of the big ones
	wheels = {                                   -- J that each wheel needs
		{ goal = 400, flag = "yard_gate" },
		{ goal = 800, flag = "yard_gate2" },
	},
	slack = 10,                                  -- J
	xp = { new_test = 5, gate = 20, solved = 50 },

	say = {
		enter = {
			wren("Are your lights still on up there?"),
			you("Barely. All the energy is flowing somewhere."),
			wren("When Aether shone, our fields froze and our rivers ran wrong. We always wondered if it was connected."),
			you("NOVA, is it?"),
			nova("I do not have a comfortable answer."),
		},
		task = {
			nova("The wheel needs more energy. Choose the ball's mass and speed."),
			nova("The first wheel wants 400 joules. Too little and it stops. Too much and its brake shuts."),
		},
		little = { nova("That was {energy} joules. The wheel turned a little and gave up. It wants {goal}.") },
		much = { nova("{energy} joules. The brake caught the wheel before it could leave. It wants {goal}.") },
		first_gate = {
			you("I only doubled the speed!"),
			nova("The second wheel wants 800 joules. That is only twice as much."),
		},
		solved = {
			nova("Twice the mass gives twice the energy. Twice the speed gives four times as much."),
			you("So a fast thing hits harder than a heavy thing."),
			nova("Please remember that near roads."),
		},
	},
	hints = {
		nova("Double the mass and note the energy. Then double the speed instead."),
		nova("Speed matters more than you expect. Compare the two results."),
		nova("Twice the energy is a small step. Which change gives exactly twice?"),
	},
	journal = {
		title = "Energy of movement", heading = { "Energy of", "movement" },
		idea = "Anything that moves carries energy. Twice the mass carries twice as much. Twice the speed carries four times "
			.. "as much, because the speed counts twice in the sum.",
		note = "That is why a car at 60 needs about four times the braking distance of a car at 30.",
		formula = "movement energy\n= ½ × mass × speed²",
	},
}
