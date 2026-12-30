-- Everything about the final puzzle, "Open the Engine", except its physics.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	name = "Open the Engine",
	scale = 24,                                  -- game units for each metre
	-- 1. The lift: the sums from Chapter 1, with a gentler brake.
	mass = { cage = 240, player = 60 },          -- kg
	force = { min = 2500, max = 4000, step = 100, start = 2500, answer = 3300 },      -- N
	shaft = { top = 8, pit = 0.6, roof = 8.6, brake = 1 },      -- m, and m/s²
	-- 2. The main switch: the spring from Chapter 2, throwing a bar.
	bar = 6, clips = 6, slack = 0.05,            -- kg, then m
	spring = 2000, press = { max = 0.7, step = 0.1, answer = 0.6 },      -- N/m, then m
	-- 3. The cores: separate paths, all from one supply.
	volts = 12, coil = { min = 1, max = 12, start = 12 },
	cores = { { name = "gravity", goal = 2, answer = 6 }, { name = "energy", goal = 4, answer = 3 }, { name = "current", goal = 3, answer = 4 } },
	supply = { min = 0, max = 12 }, total = 9,   -- amps
	xp = { new_test = 5, solved = 200 },

	say = {
		enter = {
			nova("Lift, spring, circuit. You have learned everything this needs."),
			nova("The cage and you come to 300 kilograms. Its brake is gentler than the last one: 1 metre per second, each second."),
		},
		fell = { nova("{force} newtons up, {weight} newtons down. Gravity won.") },
		still = { nova("{force} newtons up, and {weight} down. Balanced. You wanted to leave.") },
		short = { nova("It stopped {gap} metres too low. You needed to speed up faster.") },
		roof = { nova("You were too fast for this brake. It is a gentle one.") },
		lifted = {
			you("You didn't say anything."),
			nova("You did not need me to."),
			nova("The main switch is a bar of 6 kilograms. It locks into clips 6 metres up."),
		},
		low = { nova("The bar rose {height} metres. The clips are 6 metres up.") },
		high = { nova("That was enough for {height} metres. The clips are at 6.") },
		locked = {
			you("Force times distance, paid in advance."),
			nova("You were listening."),
			nova("Now the cores. Each takes its own current from 12 volts: 2 amps, 4 amps and 3 amps."),
		},
		wrong = { nova("{current} amps. This core needs {goal}.") },
		core = {
			{ nova("The Gravity Core is awake.") },
			{ nova("The Energy Core. The first one did not dim.") },
			{
				nova("The Electrical Core. That is all of them."),
				nova("Tell the supply the total. Then pull the lever, when you are ready."),
				you("Are you ready?"),
				nova("No. Please pull the lever."),
			},
		},
		total = { nova("You promised {set} amps, and the cores took {current}. The supply has switched itself off.") },
	},
	hints = {
		nova("Take one machine at a time. Your Journal has a page for each."),
		nova("Each core needs the full voltage. Which kind of circuit gives it that?"),
		nova("The dark door took 2 amps from the same supply. What did you give it?"),
	},
	journal = {
		title = "Everything at once", heading = { "Everything", "at once" },
		idea = "A push lifted me. A spring gave back the work I put into it. Three cores took what they needed from one supply. "
			.. "None of it was new. It only looked impossible from far away.",
		note = "Lift, spring, circuit. Take one machine at a time.",
		formula = "force = m × g + m × a\nwork = height energy\ntotal = 2 + 4 + 3 amps",
	},
}
