-- Everything about the puzzle "The runaway cart" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The runaway cart",
	scale = 24,                                  -- game units for each metre
	mass = { cart = 100, player = 60 },          -- kg
	push = 320,                                  -- N, while the lever is held over
	start = 4,                                   -- m/s: how it has been rolling all night
	track = { left = -90, right = 1590 },        -- it leaves at one end and comes back at the other: 70 m
	platforms = { { left = 40, right = 470 }, { left = 1150, right = 1450 } },
	test = { first = 588, gap = 48, posts = 7, goal = 8, slack = 0.35 },
	stop = { x = 1350, reach = 34 },             -- where the far doors are
	xp = { new_test = 5, passed = 20, solved = 50 },

	say = {
		enter = {
			nova("Warning. The city is falling faster. The mountains are close."),
			you("You said we had time."),
			nova("We had more last... We had more earlier."),
			nova("The track has no friction. Stop the cart at the platform."),
		},
		ride = {
			nova("The far doors open only for a tram that has passed its speed test."),
			nova("8 metres per second, past every post, with your hands off the lever."),
			you("And then?"),
			nova("Then you stop at the platform. People usually forget that part."),
		},
		pushed = { nova("You pushed. The test wants to see it keep its own speed.") },
		wrong_speed = { nova("{speed} metres per second. The test wants 8.") },
		passed = { you("Eight all the way, and I wasn't touching anything."), nova("Nothing was pushing it. That is why. Now stop it.") },
		no_test = { nova("The doors are waiting for a speed test first.") },
		missed = { you("I missed it."), nova("It goes in a circle. Push back sooner next time.") },
		backwards = { you("Now it's going backwards!"), nova("You kept pushing.") },
		cat = { you("There's a cat asleep on the tram."), nova("It has been round four thousand times. It has never bought a ticket.") },
		solved = {
			nova("Things keep moving the same way unless an overall force acts on them. That is Newton's First Law."),
			you("So it never needed anything to keep it going."),
			nova("Only something to make it stop."),
		},
	},
	hints = {
		nova("Watch its speed when nothing touches it."),
		nova("Try a push in the other direction."),
	},
	journal = {
		title = "Keep moving", heading = { "Keep", "moving" },
		idea = "With no overall force, a moving thing keeps the same speed in the same direction. It takes a push to start it, turn it or stop it.",
		note = "A ball on grass stops because the grass pushes back on it. In space it would just keep going.",
		formula = "no overall force\n= no change in speed",
	},
}
