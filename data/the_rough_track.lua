-- Everything about the puzzle "The rough track" except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "The rough track",
	scale = 16,                                  -- game units for each metre
	cart = 5,                                    -- kg
	friction = 10,                               -- N
	test = { height = 4, lengths = { 5, 10, 15 } },      -- m: the practice track, and where its stop can stand
	hill = { min = 1, max = 14, step = 1 },      -- m
	receivers = {                                -- J wanted, after this many metres of rough track
		{ goal = 300, track = 20, flag = "centre_gate" },
		{ goal = 300, track = 30, flag = "centre_gate2" },
	},
	slack = 5,                                   -- J
	xp = { new_test = 5, gate = 20, solved = 50 },

	say = {
		enter = {
			nova("The centre takes in more energy than it gives out."),
			you("So some of it disappears?"),
			nova("Follow it, and tell me."),
		},
		task = {
			nova("The cart must arrive with enough energy left."),
			nova("The receiver takes 300 joules. The track to it is 20 metres long, and rough."),
		},
		stopped = { nova("It stopped after {far} metres. The track has all {start} joules now, as heat.") },
		wrong = { nova("It left with {start} joules and arrived with {energy}. The other {heat} are in the track. The receiver takes {goal}.") },
		first_gate = {
			nova("The next receiver also takes 300 joules. Its track is 30 metres long."),
			you("The same energy, further away."),
		},
		solved = {
			nova("Nothing disappeared. Friction spread the energy out as heat, where it is hard to use again."),
			you("So the track was the thief."),
			nova("It is not a thief. It still has every joule. Put your hand on it."),
		},
	},
	hints = {
		nova("Add up the movement energy and the heat at every point."),
		nova("Make the track twice as long and see how much more heat appears."),
		nova("Every metre of track keeps 10 joules. Pack enough for the journey as well as the receiver."),
	},
	journal = {
		title = "Nothing disappears", heading = { "Nothing", "disappears" },
		idea = "Energy is never made and never lost. It only changes form. Rubbing turns movement into heat, "
			.. "so there is less movement and more warmth, and the total stays the same.",
		note = "Heat is energy spread out thinly, and that spreading is what entropy measures. It is still there. It is just hard to gather up again.",
		formula = "energy before = energy after\nheat = friction × distance",
	},
}
