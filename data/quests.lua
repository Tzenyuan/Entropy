-- What the player is trying to do, in order. "done" names the moment that
-- finishes each one, from state.seen or state.solved.
return {
	{ text = "Get to the door", done = { "seen", "drop_room" } },
	{ text = "Open Dr Cole's lock", done = { "solved", "the_drop" } },
	{ text = "Go through the round door", done = { "seen", "garden_room" } },
	{ text = "Find a way through the garden", done = { "solved", "the_heavy_switch" } },
	{ text = "Go down to the trams", done = { "seen", "hall_room" } },
	{ text = "Stop the tram at the far platform", done = { "solved", "the_runaway_cart" } },
	{ text = "Go through to Workshop 3", done = { "seen", "lift_room" } },
	{ text = "Get the lift working", done = { "solved", "dead_lift" } },
	{ text = "Go through the top door", done = { "seen", "gap_room" } },
	{ text = "Cross the broken bridge", done = { "solved", "the_gap" } },
	{ text = "Go through the far door", done = { "seen", "core_room" } },
	{ text = "Stop the fall", done = { "solved", "stop_the_fall" } },
	{ text = "Go out into the city", done = { "seen", "street_room" } },
	{ text = "Find the way to the Energy Core", done = { "seen", "hill_room" } },
	{ text = "Open the first gate on Hill Street", done = { "seen", "hill_gate" } },
	{ text = "Open the second gate", done = { "solved", "the_slope" } },
	{ text = "Go on to the flywheel yard", done = { "seen", "yard_room" } },
	{ text = "Turn the first flywheel", done = { "seen", "yard_gate" } },
	{ text = "Turn the second flywheel", done = { "solved", "the_flywheel" } },
	{ text = "Go on to the post office", done = { "seen", "post_room" } },
}
