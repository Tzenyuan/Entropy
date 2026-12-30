-- Six scraps of an old recording, one in each room of Chapter 3 before the
-- endings. "note" is what goes in the Journal.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end
local function signal(text) return { who = "Signal", text = text } end

return {
	{ room = "rim", note = "Somebody humming, out of tune.", lines = { signal("Hm, hm, hmm. Hm, hm... no. Hm, hm, hmm."), you("Somebody is humming."), nova("Out of tune. I never had the heart to mention it.") } },
	{ room = "tower", note = '"Is this on? There\'s a red light. Is red good?"', lines = { signal("Is this on? There's a red light. Is red good?"), you("Did anyone tell them?"), nova("Red was good.") } },
	{ room = "door", note = '"Eat something that isn\'t toast."', lines = { signal("Note to self. Eat something that isn't toast."), you("I could eat some toast."), nova("Yes. I know.") } },
	{ room = "storm", note = "It rained upwards, and somebody stood in it until their shoes were dry.", lines = { signal("It rained upwards this morning. I stood in it until my shoes were dry."), you("I don't remember that."), nova("You were late for a meeting. You said it was worth it.") } },
	{ room = "exchange", note = "NOVA's first joke. It was about toast.", lines = { signal("NOVA told its first joke today. I laughed so much that it asked if I was unwell."), you("What was the joke?"), nova("It was about toast.") } },
	{ room = "engine", note = '"You look at things properly. Good. Keep doing that."', lines = { signal("If you've found all of these, you look at things properly. Good. Keep doing that."), you("Was that for me?"), nova("It was always for you.") } },
}
