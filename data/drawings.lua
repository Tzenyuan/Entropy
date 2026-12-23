-- Six chalk drawings by Lucia, Tomas's daughter, one in each room of Chapter 2.
-- "note" is what goes in the Journal.
-- Spoken lines are copied from Dialogue.md, and a test checks they still match.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	{ room = "street", note = "My city", lines = { you('"My city, by Lucia." All the houses are smiling.'), nova("She drew what she saw.") } },
	{ room = "hill", note = "Papa wins a sandwich", lines = { you('"Papa wins a sandwich." The cart has a face.'), nova("So does the sandwich.") } },
	{ room = "yard", note = "Papa's heart has a light in it", lines = { you('"Papa\'s heart has a light in it." She drew it bigger than he is.'), nova("I see nothing wrong with the scale.") } },
	{ room = "post", note = "Papa, come home for soup", lines = { you('"Papa, come home for soup." It was never posted.'), nova("The post stopped on the fourth day.") } },
	{ room = "centre", note = "Papa keeps the lights on for everybody", lines = { you('"Papa keeps the lights on for everybody."'), nova("It is very close to the real wiring diagram.") } },
	{ room = "energy", note = "Papa says the lights are tired", lines = { you('"Papa says the lights are tired."'), nova("She noticed before the engineers did.") } },
}
