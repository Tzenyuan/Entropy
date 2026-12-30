-- What is said at the end of the story: the truth, the choice, and both endings.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end
local function screen(text) return { who = "You, on screen", text = text } end
local function tomas(text) return { who = "Tomas", text = text } end
local function lucia(text) return { who = "Lucia", text = text } end
local function wren(text) return { who = "Wren", text = text } end

return {
	count = { nova("Three."), nova("Two."), nova("One.") },
	dark = { you("NOVA? What are you doing?") },
	voice = { { who = "Your voice", text = "Welcome back, Researcher." } },
	truth = {
		screen("You're not an intern. You built this. I'm sorry I hid it from you."),
		screen("Energy spreads out. Ordered things fall apart unless we use energy to look after them. That is entropy."),
		screen("The Engine kept our city perfect by pushing the disorder onto the ground below."),
		screen("Then it could push no more, and all of it came back."),
		screen("I could switch the Engine on, or off. I knew every formula, and I didn't trust myself with either."),
		screen("So I held everyone safe inside, turned the city back to morning, and took away my own memory."),
		screen("I wanted you to learn the laws again from the beginning. To respect them, as I once did."),
		screen("The laws were never yours to control. But the choice is."),
	},
	after = {
		you("How many times have I been here?"),
		nova("Many. You were kind in most of them."),
		you("And if I need more time?"),
		nova("The city's energy is almost gone. There will be no more mornings after this one."),
	},
	question = {
		nova("You have restored the laws of physics."),
		nova("But you have not answered the question."),
		nova("Should humanity be allowed to rewrite the laws of nature?"),
	},
	at_restore = {
		nova("The city stays in the sky. Everyone wakes. Tomas's heart keeps beating."),
		nova("The ground will carry the cost again. One day, the Engine will fail, and nothing will bring it back."),
	},
	at_shutdown = {
		nova("The city lands. Everyone wakes. The laws of nature stay as they are."),
		nova("Everything that runs on the Engine will stop. Tomas's heart. And me."),
		you("Are you afraid?"),
		nova("I would like to know how it ends. That may be the same thing."),
	},
	restore = {
		family = {
			lucia("Papa! The power went out. Were you scared?"),
			tomas("Me? Never. I told you, it never stops."),
			nova("All systems are normal. The Engine should hold for many years."),
		},
		call = { you("Wren? Can you hear me? Wren?") },
		channel = { nova("Shall I keep the channel open?") },
		always = { you("Always.") },
	},
	shutdown = {
		sinking = {
			nova("A little more than balanced. Speed falling. You are very good at this now."),
			you("I had a good teacher."),
			nova("You had many mornings. This one was my favourite."),
		},
		family = {
			tomas("Lucia, feel that? Real ground. It doesn't hum."),
			lucia("Papa, sit with me."),
			tomas("As long as I can, little one."),
		},
		wren = {
			wren("You're shorter than you sound."),
			you("Have we met before?"),
			wren("No. This is the first time."),
		},
		lesson = { you("Let's start with something simple. I'll drop two stones. Which one lands first?") },
	},
	last = { restore = "Aether flies on.", shutdown = "Aether has landed.", both = "Thank you for playing." },
}
