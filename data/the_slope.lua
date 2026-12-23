-- Everything about the puzzle "The slope" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The slope",
	scale = 14,                                  -- game units for each metre
	cart = 20, load = 40,                        -- kg: an empty cart, and one crate
	small = { 0.8, 1.25, 1.8, 3.2, 5 },          -- m: where the practice cart can start
	big = { min = 1, max = 24, step = 1 },       -- m: the real hill
	gates = {                                    -- the switch wants this speed, in m/s
		{ goal = 10, flag = "hill_gate", track = 25 },
		{ goal = 20, flag = "hill_gate2", track = 57 },
	},
	slack = 0.25,                                -- m/s
	xp = { new_test = 5, gate = 20, solved = 50 },

	say = {
		enter = {
			nova("The switch needs a cart moving at the right speed."),
			you("What pushes the cart?"),
			nova("Nothing. It has a hill. The rail holds it up with magnets, so nothing rubs against it."),
			nova("The first gate wants 10 metres per second. Wind the cart up, and let it go."),
		},
		slow = { nova("It hit the switch at {speed} metres per second. The gate wants {goal}.") },
		fast = { nova("{speed} metres per second. The switch jumped out of the way. It wants {goal}.") },
		same = { you("It's heavier now, and it's exactly as fast."), nova("Write that down. It surprises people every time.") },
		first_gate = {
			nova("The next gate wants 20 metres per second. Twice as fast."),
			you("So I start twice as high?"),
			nova("You are welcome to try."),
		},
		twice = { nova("Twice as high gave {speed} metres per second, not 20. Height and speed do not grow in step.") },
		solved = {
			nova("Height stored energy, and the fall turned it into movement."),
			you("Then why doesn't a heavy cart win?"),
			nova("It stores more energy, and it needs more to get moving. The two always cancel out."),
		},
	},
	hints = {
		nova("Change the starting height, then change the mass. Which one matters?"),
		nova("Make the hill four times higher and compare the speeds."),
		nova("On the small hill, 5 metres gave 10 metres per second. How fast was it from a quarter of that?"),
	},
	journal = {
		title = "Height into speed", heading = { "Height", "into speed" },
		idea = "Lifting something stores energy in it. When it falls or rolls down, that energy turns into movement. "
			.. "With nothing rubbing, the speed depends only on the height, never on the mass.",
		note = "Twice the speed needs four times the height. On a real hill, air and wheels rub, so carts end up slower than this.",
		formula = "height energy\n= mass × 10 × height",
	},
}
