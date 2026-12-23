-- Everything about the puzzle "The gap" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The gap",
	player = 60,                                 -- kilograms
	crates = { 60, 120, 240 },
	push = { force = 120, seconds = 1 },         -- what the glove can do
	stays_open = 1.5,                            -- seconds
	crossings = {                                -- metres
		{ door = 12, plate = 3 },
		{ door = 12, plate = 6 },
	},
	xp = { new_experiment = 5, solved = 50 },

	say = {
		enter = {
			you("My feet are leaving the floor."),
			nova("Gravity stops at the yellow line. There is no floor grip here."),
			nova("You will need something to push against. The nets will catch you while you practise."),
		},
		first_push = { you("I pushed the crate. So why did I move?") },
		all_pushed = { you("That's odd. Look at my speed on the board.") },
		first_gap = {
			nova("The rail ends here. The far door is 12 metres away. It opens when something hits the plate behind you."),
			you("How long does it stay open?"),
			nova("One and a half seconds. I have tied a rope to you. I dislike losing people."),
		},
		crate_early = { nova("The crate hit the plate after {crate} seconds. You needed {you}. The door had already closed.") },
		crate_late = { nova("You were there after {you} seconds. The crate is still on its way.") },
		across = {
			you("It opened!"),
			nova("There is a second gap. Its plate is 6 metres behind you, not 3."),
		},
		solved = {
			nova("You pushed the crate, and it pushed you back equally hard. That is Newton's Third Law."),
			you("So nothing gets pushed without pushing back."),
			nova("Nothing. I have found it true of people as well."),
		},
	},
	hints = {
		nova("Push the crate and watch yourself, not only the crate."),
		nova("Your own time never changes. Which crate takes just as long to reach the plate?"),
	},

	journal = {
		heading = { "Newton's", "Third Law" },
		title = "Newton's Third Law",
		idea = "Pushes always come in pairs. When you push something, it pushes you back just as hard, "
			.. "the other way. The two pushes are equal, but they act on different things. The one with "
			.. "more mass speeds up less.",
		formula = "push on crate = push on me",
		note = "With no air and nothing to grip, both of us keep our speed after the push ends.",
	},
}
