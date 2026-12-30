-- What each Echo repeats. An Echo is a glowing trace of someone. It never
-- answers. Copied from Dialogue.md, and a test checks they still match.
local function cole(text) return { who = "Dr Cole", text = text } end
local function tomas(text) return { who = "Tomas", text = text } end
local function suri(text) return { who = "Suri", text = text } end

return {
	first = {                                    -- after hearing an Echo for the first time
		{ who = "You", text = "Hello? Can you hear me?" },
		{ who = "NOVA", text = "It cannot. That is an Echo of Dr Imani Cole, who studied gravity. It repeats itself." },
		{ who = "You", text = "Where is the real one?" },
		{ who = "NOVA", text = "Not here." },
	},
	first_tomas = {                              -- after hearing Tomas for the first time
		{ who = "You", text = "Another Echo." },
		{ who = "NOVA", text = "Tomas Reyes. He kept the energy lines running, and he talked the whole time." },
		{ who = "You", text = "Where is he now?" },
		{ who = "NOVA", text = "He never went far from his work." },
	},
	first_suri = {                               -- after hearing Suri for the first time
		{ who = "You", text = "She sounds worn out." },
		{ who = "NOVA", text = "Suri Lang. She could hear a loose wire from two rooms away." },
		{ who = "You", text = "Where is she now?" },
		{ who = "NOVA", text = "Closer than the others were." },
	},
	drop = {
		cole("I dropped a steel block and an empty tin down the shaft, with the air pumped out."),
		cole("I was sure the steel would win. I checked the clock three times."),
	},
	garden = {
		cole("The crate opened this door yesterday. Same crate, same switch."),
		cole("Today the switch barely moves. Nobody took anything out of the crate. So what changed?"),
	},
	hall = {
		cole("The cart has rolled around the track all night. No engine. Nobody is pushing it."),
		cole("I keep asking what makes it move. Perhaps I should ask what would make it stop."),
	},
	hill = {
		tomas("No power for the gate? No problem. I roll a cart down the hill and let it hit the switch."),
		tomas("A full cart or an empty one, it reaches the bottom just as fast. Won me a sandwich, that bet."),
	},
	yard = {
		tomas("This heart of mine runs on Genesis power. Best heart in the city."),
		tomas("My daughter Lucia asks what happens if the power stops. I tell her it never stops."),
	},
	centre = {
		tomas("The boss says energy is going missing. I say, touch the track."),
		tomas("Warm, isn't it? Funny place for a thief to hide."),
	},
	tower = {
		suri("Every wire is new. The supply is on. Still dark!"),
		suri("One gap. One tiny gap at the far end, and nothing moves anywhere."),
	},
	storm = {
		suri("I thought less resistance meant a better line. Easier for the current, right?"),
		suri("That's nine fuses today. Nine."),
	},
	exchange = {
		suri("I put the whole city on one path. It was neat. It was cheap."),
		suri("Then one lamp failed in the harbour, and the hospital went dark."),
	},
}
