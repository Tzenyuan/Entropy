-- Conversations that aren't part of a puzzle. Copied from Dialogue.md, and a
-- test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	waking = {
		nova("Good morning. Please move slowly. You usually fall over."),
		you("Usually?"),
		nova("People usually do. I am NOVA. I run this facility."),
		you("I can't remember anything."),
		nova("You are a research intern. The Genesis Engine has failed, and this city is falling."),
		nova("Three cores must be restarted. You have permission to do it."),
		you("Why would an intern have permission?"),
		nova("Everyone else is gone. Please walk to the door."),
	},
}
