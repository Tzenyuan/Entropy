-- The seven days of the Entropy Event, as heard on seven old radios, one in
-- each room of Chapter 1. "note" is what goes in the Journal.
-- Copied from Dialogue.md, and a test checks they still match.
local function radio(text) return { who = "Aether Radio", text = text } end
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	{ room = "wake", note = "The Engine stopped obeying. No explosion, no alarm. Rivers ran uphill.", lines = {
		radio("Good morning, Aether. It is the 9th of March, 2197, and the rivers are running uphill."),
		radio("The Genesis Engine has stopped obeying. There was no explosion and no alarm. Engineers ask you to stay calm, and to stay indoors, and to hold on."),
	} },
	{ room = "drop", note = "Down kept changing direction. Buildings lifted off the ground.", lines = {
		radio("Day two. Down is now to the left in the harbour, and up in the old town."),
		radio("Several buildings have left. If yours is one of them, please close the windows."),
	} },
	{ room = "garden", note = "Someone named it the Entropy Event. Entropy: things running down.", lines = {
		radio("Day three. The university has named it the Entropy Event. Entropy is what happens when nobody can keep things in order."),
		radio("A caller asks whether we can simply change the laws of nature back. We did ask, caller. They are not answering."),
	} },
	{ room = "hall", note = "Thrown things never slowed down. Stored energy drained away.", lines = {
		radio("Day four. Trams are not stopping, and we do not mean on time. Please do not throw anything."),
		radio("The energy stores are draining. Nobody can find the leak. Three cities on the network have gone dark."),
	} },
	{ room = "lift", note = "Machines stopped, one city after another. No fuel left.", lines = {
		radio("Day five. The lifts have stopped, and so has the heating. My grandmother kept a coal stove. We all laughed at it."),
		radio("We ended war and hunger with one machine. It did not occur to anyone to build a second."),
	} },
	{ room = "gap", note = "Radios and computers failed. Almost every voice was gone.", lines = {
		radio("Day six. Most stations are gone. If your radio still works, hit it. That is now official advice."),
		radio("We thought we had conquered nature. I think nature was only being patient. Goodnight, Aether."),
	} },
	{ room = "core", note = "Silence. One message on every channel, again and again.", lines = {
		{ who = "Message", text = "The laws were never yours to control." },
		{ who = "Message", text = "The laws were never yours to control." },
		you("That's what I heard before I woke up."),
		nova("It is on every channel. It began on the seventh day, and nothing else has been said since."),
	} },
}
