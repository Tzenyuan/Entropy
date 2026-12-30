-- What the game remembers while it runs. Every script that loads this file
-- shares the same copy, so one can set a value and another can read it.
local M = {}

-- Puts everything back to the very beginning.
function M.new_game()
	M.menu = false            -- true while the main menu is showing
	M.opening = true          -- true until the opening message has gone
	M.asleep = true           -- the hero kneels until the first conversation starts
	M.busy = false            -- true while someone is talking or a page is open: the player stands still
	M.at_wheel = nil          -- "rig" or "lift" while the player holds a motor wheel
	M.riding = false          -- true while the real lift moves, or the player is flying across a gap
	M.zone = nil              -- where there is no gravity in this room: see player/floating.lua
	M.flight = nil            -- where a push is carrying the player: see rig/gap.script
	M.scene = nil             -- true while the story plays by itself, so talking doesn't free the player
	M.fall = nil              -- the core platform while it falls: see rig/core.script
	M.held = nil              -- the crate in the glove's grip
	M.place = { room = "wake", x = 150, y = 64 }   -- the last safe spot, where a saved game continues
	M.ending = nil            -- where the player stands in an ending. The saved place stays at the two switches
	M.shake = 0               -- how hard the camera is shaking, in pixels
	M.solved = {}             -- puzzles finished, by name
	M.seen = {}               -- moments that should happen only once, by name
	M.xp = 0
	M.experiments = {}        -- results from the test rig, oldest first
	M.drops = {}              -- results from the glass tubes, oldest first
	M.new_page = nil          -- the Journal page that was added to last
	M.tries = {}              -- the last few results on each board in Chapter 2, by room
	M.glove = false           -- true once the player wears the Gravity Glove
	M.field = nil             -- where the glove can change gravity: left, right and g, in N/kg
	M.seat = nil              -- while riding: x, y, z, facing and pose
	M.pushed = {}             -- crates tried on the bridge, by mass, as in pushed["60"]
	M.weighed = {}            -- masses the player has balanced, so their weight is known
	M.hints = 0               -- hints asked for
	M.load = 0                -- crates inside the real lift
	M.lift = { height = 0 }   -- the real lift, in metres above its lower floor
	M.facing = 1              -- which way the hero looks: 1 is right, -1 is left
end

M.new_game()
return M
