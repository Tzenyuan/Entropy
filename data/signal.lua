-- What is said in Chapter 3 outside its puzzles: the way in, and the Rim.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end
local function wren(text) return { who = "Wren", text = text } end

return {
	way_in = {
		you("Has that door always been there?"),
		nova("Yes. I was hoping you would admire the window."),
		you("Where does it go?"),
		nova("To the Engine."),
	},
	enter = {
		you('You called me "Researcher". Not "intern".'),
		nova("Yes."),
		you("How long have you been lying to me?"),
		nova("For as long as I was asked to. Please restart the last core. Then I am allowed to answer."),
	},
	wren = {
		wren("You sound different this time."),
		you("How many times have we talked?"),
		wren("I stopped counting. You go quiet, the city jumps back up into the sky, and you wake up not knowing me."),
		wren("But it's lower each time. I don't think it will jump again."),
	},
}
