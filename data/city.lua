-- What is said in Chapter 2 outside its puzzles: the way out of the core room,
-- Lantern Street, and Wren's first call.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end
local function wren(text) return { who = "Wren", text = text } end

return {
	way_out = {
		nova("The city door has opened. The Energy Core is on the other side of Aether."),
		you("Is it safe out there?"),
		nova("It is quiet."),
	},
	enter = {
		you("Where is everyone?"),
		nova("Not here."),
		you("That isn't an answer."),
		nova("It is an accurate one."),
	},
	lamp = {
		you("The light is running down the lamp post."),
		nova("It is going where everything goes."),
	},
	wren = {
		wren("Hello? Is that you up there again?"),
		you("Again? Who is this?"),
		wren("Wren. I'm on the ground, under your city. You always ask me that."),
		you("I've never spoken to you before."),
		wren("You always say that too."),
		nova("Radio signals are unreliable. I suggest we continue."),
	},
	turned = {                                   -- a frozen person who has moved since last time
		you("Wasn't that one facing the other way?"),
		nova("I would not stare. It is rude."),
	},
}
