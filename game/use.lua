-- Things the player can use by standing near them and pressing E. Each thing
-- says where it is and what its words are; the player script finds the best
-- one, shows its words, and sends "use" to the object that owns it.
local M = { things = {} }

-- x, y: where it is.  reach: how close to stand.  words(): what to show, or
-- nil when it can't be used now.  hands: true if it works while carrying.
-- rank: which one wins when two are close (higher first).
function M.add(thing)
	thing.owner = msg.url()
	thing.reach, thing.rank = thing.reach or 26, thing.rank or 1
	M.things[thing] = true
	return thing
end

function M.remove(thing) M.things[thing] = nil end

function M.best(x, y, carrying)
	local best, words, score
	for thing in pairs(M.things) do
		local gap = math.abs(thing.x - x)
		if gap < thing.reach and math.abs(thing.y - y) < 40 and (thing.hands or not carrying) then
			local s = thing.rank * 1000 - gap
			if not score or s > score then
				local w = thing.words()
				if w then best, words, score = thing, w, s end
			end
		end
	end
	return best, words
end

return M
