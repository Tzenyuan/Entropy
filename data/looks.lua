-- Things worth a closer look. Each has a place, words for the key hint, and a
-- short remark that doesn't stop play. The lines come from Dialogue.md.
local function you(text) return { who = "You", text = text } end
local function nova(text) return { who = "NOVA", text = text } end

return {
	wake = {
		{ x = 152, y = 64, words = "Look at the marks", lines = {
			you("Someone counted the days on this wall. They stopped at six."),
			nova("Perhaps they ran out of wall."),
		} },
		{ x = 252, y = 64, words = "Look at the screen", lines = {
			you("This line is the city's height. It only goes down."),
			nova("I find it helps not to look."),
		} },
		{ x = 474, y = 64, words = "Look outside", lines = {
			you("That drone is still trying to deliver a parcel."),
			nova("The address has drifted eleven kilometres. It will not give up."),
		} },
		{ x = 1470, y = 64, words = "Look at the eye", lines = {
			you("Is that your eye?"),
			nova("One of them. Please stand up straight."),
		} },
	},
	lift = {
		{ x = 128, y = 64, words = "Look at the mug", lines = {
			you("This tea is still warm."),
			nova("The facility is very well insulated."),
		} },
		{ x = 236, y = 64, words = "Look outside", lines = {
			you("Whole houses are floating away."),
			nova("It has not been good for house prices."),
		} },
	},
	gap = {
		{ x = 556, y = 80, words = "Look at the robot", lines = {
			you("It's sweeping, but there's no floor."),
			nova("Please don't tell it."),
		} },
		{ x = 1206, y = 80, words = "Look at the table", lines = {
			you("Someone left in the middle of breakfast."),
			nova("The coffee is still in the cup. It is also beside the cup, and above it."),
		} },
		{ x = 1290, y = 80, words = "Look at the fish", lines = {
			you("Those fish are swimming in the air."),
			nova("Their tank broke. I do not think they have noticed."),
		} },
		{ x = 2000, y = 64, words = "Look outside", lines = {
			you("Is that the Genesis Engine?"),
			nova("Most of it."),
		} },
	},
	core = {
		{ x = 110, y = 64, words = "Read the plate", lines = {
			you("Someone has scratched the designer's name off this plate."),
			nova("People can be careless with sharp objects."),
		} },
		{ x = 276, y = 64, words = "Look down", lines = {
			you("I can't see the bottom."),
			nova("That is the best thing about it."),
		} },
		{ x = 560, y = 64, words = "Look at the core", lines = {
			you("It's humming. I think I know the tune."),
			nova("You do not."),
		} },
	},
	drop = {
		{ x = 88, y = 64, words = "Look at the desk", lines = {
			you("She wrote down every single drop."),
			nova("Four thousand and twelve. She said the first eleven were luck."),
		} },
		{ x = 890, y = 64, words = "Look at the poster", lines = {
			you("Aether looks peaceful from above."),
			nova("It was painted from below. The artist could not afford the lift."),
		} },
	},
	garden = {
		{ x = 640, y = 64, words = "Watch the frog", lines = {
			you("That frog just flew."),
			nova("It jumped. Gravity did the rest."),
		} },
		{ x = 950, y = 64, words = "Look up at the tree", lines = {
			you("How old is this tree?"),
			nova("Older than the city. They built the floor around it."),
		} },
	},
	hall = {
		{ x = 150, y = 64, words = "Read the timetable", lines = {
			you("The next tram was due seven days ago."),
			nova("It is running a little late."),
		} },
		{ x = 420, y = 64, words = "Look at the snack machine", lines = {
			you("It still has one sandwich."),
			nova("It had that sandwich before the Entropy Event."),
		} },
	},
	-- Chapter 2
	street = {
		{ x = 645, y = 64, words = "Look at the window", lines = {
			you("The people in the windows aren't moving."),
			nova("It is late. They may be tired."),
		}, later = { seen = "street_left", lines = require("data.city").turned } },
		{ x = 330, y = 64, words = "Look at the bread", lines = {
			you("The bread is seven days old, and it isn't even stale."),
			nova("It was a very good bakery."),
		} },
		{ x = 950, y = 64, words = "Look at the clocks", lines = {
			you("Every clock has stopped at the same minute."),
			nova("At least they agree."),
		} },
	},
	hill = {
		{ x = 640, y = 64, words = "Look at the pipes", lines = {
			you("All the pipes run the same way."),
			nova("Aether was a very well organised city."),
		} },
		{ x = 984, y = 64, words = "Look at the stall", lines = {
			you('"Tomas Reyes eats free on Fridays."'),
			nova("It was a large bet."),
		} },
	},
	yard = {
		{ x = 1245, y = 64, words = "Look at the generator", lines = {
			you("This could light half the city."),
			nova("It does light half the city. The half has moved."),
		} },
		{ x = 615, y = 64, words = "Look at the spare wheel", lines = {
			you("There's a nest in this wheel."),
			nova("I have listed it as essential equipment."),
		} },
	},
	post = {
		{ x = 262, y = 64, words = "Look at the letters", lines = {
			you("Hundreds of letters, and nobody to read them."),
			nova("I have read them. Most people were asking about the weather."),
		} },
		{ x = 960, y = 64, words = "Look at the postcards", lines = {
			you("\"Wish you were here.\" It's a picture of here."),
			nova("The shop did not sell any others."),
		} },
	},
	centre = {
		{ x = 400, y = 64, words = "Look at the frost", lines = {
			you("Why is there ice in here?"),
			nova("Warmth is energy too. Someone has been thorough."),
		} },
		{ x = 1035, y = 64, words = "Look at the window", lines = {
			you("Someone is standing behind that glass."),
			nova("The night shift is very dedicated."),
		} },
		{ x = 930, y = 64, words = "Look at the cat", solved = "the_rough_track", lines = {
			you("That's the cat from the tram."),
			nova("It has found the missing energy. It has not reported it."),
		} },
	},
	energy = {
		{ x = 1172, y = 64, words = "Look out of the window", lines = {
			you("I can see the whole city from here."),
			nova("That is why the desk faces it."),
		} },
		{ x = 1128, y = 64, words = "Look at the chair", lines = {
			you("This chair is already set to my height."),
			nova("It is an average height."),
		} },
	},
	rim = {
		{ x = 640, y = 64, words = "Look at the screens", lines = {
			you("That screen shows me half a second ago."),
			nova("The storm slows the signal down. You look well in both."),
		} },
		{ x = 352, y = 64, words = "Look at the Engine", lines = {
			you("It's bigger than the city."),
			nova("It had to be. It was holding up a great many other things."),
		} },
		{ x = 210, y = 64, words = "Look at the compass", lines = {
			you("This compass can't decide where north is."),
			nova("Electric currents pull on compasses. This one is surrounded by opinions."),
		} },
		{ x = 135, y = 64, words = "Look at the umbrellas", lines = {
			you("All of these umbrellas are open the wrong way up."),
			nova("For a while, the rain came from below."),
		} },
		{ x = 512, y = 64, words = "Look at the board", lines = {
			you('"2,914 days without an accident."'),
			nova("There was only one accident. It was a large one."),
		} },
	},
	tower = {
		{ x = 90, y = 64, words = "Look at the spools", lines = {
			you("There must be forty spools of cable here."),
			nova("Suri liked to be sure. She was never short of cable, only of sleep."),
		} },
		{ x = 376, y = 64, words = "Read the sign", lines = {
			you("\"Please do not climb the tower.\""),
			nova("I am looking the other way."),
		} },
		{ x = 428, y = 448, words = "Look at the dish", lines = {
			you("Who was this tower talking to?"),
			nova("The ground, once. Then the city stopped listening."),
		} },
		{ x = 722, y = 64, words = "Look at the kettle", lines = {
			you("Her kettle is wired into the tower."),
			nova("It took a minute off her tea, and a year off me."),
		} },
		{ x = 812, y = 450, words = "Look outside", lines = {
			you("The lightning always hits the same place."),
			nova("It is the tallest thing left. It has stopped taking it personally."),
		} },
	},
	door = {
		{ x = 456, y = 64, words = "Look at the jars", lines = {
			you("These batteries are in jam jars."),
			nova("The jam came first. The batteries were better."),
		} },
		{ x = 800, y = 64, words = "Read the sign", lines = {
			you("\"Authorised staff only.\""),
			nova("You are the only staff. I checked."),
		} },
		{ x = 162, y = 64, words = "Look at the calendar", lines = {
			you("Every day on this calendar is the same day."),
			nova("It has been a long one."),
		} },
		{ x = 112, y = 64, words = "Look at the coat", lines = {
			you("This coat is my size."),
			nova("A great many people are your size. Please leave it there."),
		} },
		{ x = 940, y = 64, words = "Look at the door", unless = "the_dark_door", lines = {
			you("There's a light on behind that door."),
			nova("It has been on the whole time. I was asked not to mention it."),
		} },
	},
	storm = {
		{ x = 1314, y = 64, words = "Look in the crate", lines = {
			you("A whole crate of burnt fuses."),
			nova("Suri labelled every one. This one says \"oops\"."),
		} },
		{ x = 145, y = 64, words = "Read the sign", lines = {
			you("\"Danger. High voltage.\" Somebody has added \"Very.\""),
			nova("That was me."),
		} },
		{ x = 765, y = 64, words = "Look down", lines = {
			you("There are tiny lights down there."),
			nova("Campfires. They are closer than they used to be."),
		} },
		{ x = 177, y = 64, words = "Look at the boot", lines = {
			you("One boot."),
			nova("The other one is on the far side. It was a long story and a short jump."),
		} },
		{ x = 1385, y = 64, words = "Look at the rain", lines = {
			you("The rain is falling up."),
			nova("The Engine is losing its grip. Down has become a suggestion."),
		} },
	},
	exchange = {
		{ x = 130, y = 64, words = "Look at the switchboard", lines = {
			you("All these lines, and nobody talking."),
			nova("Everyone is on hold. It is a very long hold."),
		} },
		{ x = 614, y = 64, words = "Look at the model street", lines = {
			you("There's a tiny Lantern Street in here."),
			nova("The bakery lights up. Suri insisted."),
		} },
		{ x = 186, y = 64, words = "Look at the headset", lines = {
			you("This headset is still warm."),
			nova("So is the toast in the bakery. It is still the same morning."),
		} },
		{ x = 1335, y = 64, words = "Look at the chess board", lines = {
			you("Somebody left in the middle of a game."),
			nova("Suri was winning. I had let her, and then I had not."),
		} },
		{ x = 647, y = 64, words = "Look at the map", lines = {
			you("On this map, the whole city hangs from one wire."),
			nova("It was cheaper to draw."),
		} },
	},
	engine = {
		{ x = 476, y = 256, words = "Look at the Engine", lines = {
			you("It's beautiful."),
			nova("You said that the first time, too."),
		} },
		{ x = 102, y = 64, words = "Read the name plate", lines = {
			you("The name on this plate has been scratched out."),
			nova("Not by me."),
		}, later = { seen = "truth", lines = {
			you("It was my name."),
			nova("You did it yourself, with a spoon. It took all night."),
		} } },
		{ x = 446, y = 256, words = "Look at the chair", lines = {
			you("One chair, facing the Engine."),
			nova("Somebody sat there for a long time, trying to decide."),
		} },
		{ x = 154, y = 64, words = "Look at the wall", lines = {
			you("There are marks scratched all over this wall."),
			nova("One for each morning. I told Wren I had lost count. That was a lie, too."),
		} },
	},
	robots = {
		engine = { you("It came all this way."), nova("It says the floor was worth it.") },
		exchange = { you("It's sweeping the harbour."), nova("The very small harbour. It is pleased with its progress.") },
		storm = { you("It's sweeping the rain back down."), nova("I admire its principles.") },
		door = { you("It's waiting for the door to open."), nova("It has wanted to clean the other side for years.") },
		tower = { you("It's trying to sweep up a cable."), nova("The cable is four hundred metres long. It is an optimist.") },
		rim = { you("It's chasing sparks."), nova("They go out before it reaches them. It is counting them as swept.") },
		energy = { you("It's going round the wires very carefully."), nova("It saw what happened to Unit 11.") },
		centre = { you("It's sweeping snow. Indoors."), nova("It has waited its whole life for this.") },
		post = { you("It's sorting the dust by size."), nova("Standards must be kept.") },
		yard = { you("It's polishing the bolts."), nova("There are nine thousand. It has favourites.") },
		hill = { you("It's sweeping uphill."), nova("The dust always comes back down. It calls this job security.") },
		street = { you("It's sweeping up newspapers."), nova("They all have the same date. It finds that tidy.") },
		hall = {
			you("It's sweeping right up to the edge."),
			nova("It is very careful. It is the third one to have this job."),
		},
		drop = {
			you("It's polishing the vault door."),
			nova("It cannot open it. It can make it shine."),
		},
		garden = {
			you("It's sweeping up the leaves, one at a time."),
			nova("There are more leaves than minutes. I have not told it."),
		},
		core = {
			you("Does it know this thing might fall?"),
			nova("I told it. It asked to finish the corner first."),
		},
		wake = {
			you("At least someone is still working."),
			nova("Unit 12 sweeps this floor every day. Nobody has told it to stop."),
		},
		lift = {
			you("It's sweeping up bits of the ceiling."),
			nova("The ceiling provides more each day. It is a secure job."),
		},
	},
}
