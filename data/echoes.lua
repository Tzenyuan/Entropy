-- What each Echo repeats. An Echo is a glowing trace of someone. It never
-- answers. Copied from Dialogue.md, and a test checks they still match.
local function cole(text) return { who = "Dr Cole", text = text } end

return {
	first = {                                    -- after hearing an Echo for the first time
		{ who = "You", text = "Hello? Can you hear me?" },
		{ who = "NOVA", text = "It cannot. That is an Echo of Dr Imani Cole, who studied gravity. It repeats itself." },
		{ who = "You", text = "Where is the real one?" },
		{ who = "NOVA", text = "Not here." },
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
}
