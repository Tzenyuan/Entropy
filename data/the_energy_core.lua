-- Everything about the puzzle "Restart the Energy Core" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "Restart the Energy Core",
	scale = 24,                                  -- game units for each metre
	cart = 5,                                    -- kg
	hill = { min = 0, max = 6, step = 1 },       -- m
	press = { min = 0, max = 0.8, step = 0.1 },  -- m
	track = 20, friction = 10,                   -- m, N
	goal = 250, slack = 2,                       -- J
	xp = { new_test = 5, solved = 100 },

	say = {
		enter = {
			nova("This is the Energy Core. Use the slope, the spring and the rough track. The core needs an exact amount."),
			you("How exact?"),
			nova("250 joules. It sends back anything else."),
		},
		wrong = { nova("{hill} from the hill, {spring} from the spring, less {heat} to the track. That is {energy}. The core wants 250.") },
		stopped = { nova("{hill} from the hill and {spring} from the spring. The track kept all of it.") },
		solved = {
			you("Look at the city."),
			nova("You made nothing and you lost nothing. You moved it to where it was needed."),
			you("Then who moved it away?"),
			nova("..."),
		},
		drawer = {
			you("What was that?"),
			nova("Old buildings make noises. Please leave that drawer alone."),
		},
		file = {
			{ who = "File", text = "The Genesis Engine did not create energy. It is transferring the energy of the entire city to an unknown space." },
			you("NOVA. Why is my name on this?"),
			nova("..."),
			nova("Researcher, there is something you need to know."),
			nova("What the Genesis Engine does now was not designed to save humanity."),
			nova("It was designed to preserve something."),
			you("Preserve what?"),
			nova("You."),
		},
	},
	hints = {
		nova("List the energy going in, then the energy lost on the way."),
		nova("The slope and spring add energy. Only the track takes it away."),
		nova("The track keeps 200 joules, so 450 must go in. The hill gives 50 for each metre."),
	},
	journal = {
		title = "An exact amount", heading = { "An exact", "amount" },
		idea = "Count all the energy going in, then take away what turns to heat on the way. What is left is what arrives. "
			.. "It works for any path, however many parts it has.",
		note = "A hill, a spring and a rough track in one machine, and one sum was enough.",
		formula = "what arrives\n= height + spring − heat",
	},
}
