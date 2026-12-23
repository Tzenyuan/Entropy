-- Everything about the puzzle "The spring lift" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The spring lift",
	scale = 24,                                  -- game units for each metre
	spring = 2000,                               -- N for each metre it is pressed
	step = 0.1,                                  -- m
	test = { mass = 2, max = 0.3 },              -- the practice socket: kg, and the furthest press in m
	max = 0.8,                                   -- m, at the shafts
	shafts = {                                   -- kg, and the tray's height in m above the pressed parcel
		{ mass = 5, goal = 5, answer = 0.5, flag = "post_gate" },
		{ mass = 2, goal = 8, answer = 0.4, flag = "post_gate2" },
	},
	slack = 0.3,                                 -- m: what the tray can catch
	xp = { launcher = 10, new_test = 5, gate = 20, solved = 50 },

	say = {
		enter = {
			nova("The way to the energy centre is behind two shutters. They open by post."),
			you("By post?"),
			nova("A parcel lands in the tray by the roof, and its weight pulls the shutter up."),
			nova("There should be something on the counter that can throw one."),
		},
		launcher = {
			you("It fits my hand."),
			nova("It is adjustable."),
			you("I didn't adjust it."),
			nova("Lock it into any socket with a light on it. The test socket is the nearest."),
		},
		harder = { you("It pushes back harder the further I go."), nova("So does everyone.") },
		task = { nova("Press the spring, then let it go. The parcel must reach the roof and not pass it.") },
		low = { nova("It rose {height} metres. The tray is {goal} metres up.") },
		high = { nova("That was enough for {height} metres. The tray is at {goal}, and the roof is just above it.") },
		first_gate = {
			nova("The next parcel has a mass of 2 kilograms. Its tray is 8 metres up."),
			you("Higher. So I press harder?"),
			nova("Do you?"),
		},
		solved = {
			nova("You did work on the spring. It stored that energy, then gave it to the parcel."),
			you("So I didn't throw it. I paid for it."),
			nova("Force times distance, paid in advance. That is what work means."),
		},
	},
	hints = {
		nova("Press the spring twice as far and compare the height."),
		nova("The energy in the spring becomes height. Work out how much height you need."),
		nova("The parcel needs its mass, times 10, times the height. The board shows what the spring holds."),
	},
	journal = {
		title = "Work and springs", heading = { "Work and", "springs" },
		idea = "Pushing something along does work, and work moves energy. A spring stores the work of pressing it. "
			.. "It pushes back harder as it goes, so use the average force: half of the last one.",
		note = "A spring pressed twice as far holds four times the energy: twice the force, over twice the distance.",
		formula = "work = force × distance\nspring energy = ½ × stiffness × press²",
	},
}
