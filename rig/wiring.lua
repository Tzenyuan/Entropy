-- Cables with a loose end. The player picks an end up, walks or climbs with it,
-- and joins it to a post. What the wires then do is up to physics/circuit.lua.
local flow = require("rig.flow")
local sound = require("game.sound")
local state = require("game.state")
local use = require("game.use")
local M = {}

-- ends[name] = { x, y: where the cable starts.  rest: { x, y } where a loose end
--   lies.  floor: the height of the floor there.  on: the post it is joined to.
--   sag, droop: how low it hangs, and how much lower for each unit of length. }
-- posts[name] = { x, y, floor, words }.  Each post takes one end.
-- free(): may the player touch the cables now?  changed(name, post): something
-- was joined, or taken off (then post is nil).
function M.new(o)
	local w = { ends = o.ends, posts = o.posts, free = o.free, changed = o.changed, things = {}, time = 0 }
	local function sag(e, x, y)                      -- a longer stretch of cable hangs lower
		return e.sag + (math.abs(x - e.x) + math.abs(y - e.y)) * (e.droop or 0)
	end
	w.sag = sag
	for name, e in pairs(w.ends) do
		e.sag = e.sag or 12
		local at = e.on and w.posts[e.on] or { x = e.rest[1], y = e.rest[2] }
		e.name, e.tx, e.ty = name, at.x, at.y
		e.wire = flow.new(flow.hang(e.x, e.y, e.tx, e.ty, sag(e, e.tx, e.ty), e.pieces, 66), { drawn = true, z = e.z or -0.14, every = o.every })
		e.thing = use.add({ x = e.tx, y = e.floor, reach = 20, rank = 1, what = "take:" .. name, words = function()
			if w.held or not w.free() then return end
			return e.on and "Take the cable off" or "Pick up the cable"
		end })
		w.things[#w.things + 1] = e.thing
	end
	for name, p in pairs(w.posts) do
		w.things[#w.things + 1] = use.add({ x = p.x, y = p.floor, reach = p.reach or 24, rank = 3, hands = true, what = "join:" .. name, words = function()
			if w.held then return M.on(w, name) and "This post is taken" or "Join it to " .. p.words end
		end })
	end
	w.drop = use.add({ x = 0, y = 0, reach = 1e6, rank = 0, hands = true, what = "drop", words = function() if w.held then return "Let go of the cable" end end })
	w.things[#w.things + 1] = w.drop
	return w
end

function M.final(w) for _, thing in ipairs(w.things) do use.remove(thing) end end

function M.on(w, post) for _, e in pairs(w.ends) do if e.on == post then return e end end end

-- Returns true if this key press was about a cable.
function M.use(w, what)
	local act, name = (what or ""):match("^(%a+):?(%w*)$")
	if act == "take" then
		local e = w.ends[name]
		local was = e.on
		w.held, state.held, e.on = e, "cable", nil
		sound.play("clink", 0.5, 0.9)
		if was then w.changed(name, nil) end
	elseif act == "join" then
		if M.on(w, name) then sound.play("clink", 0.3, 0.6) return true end
		local e = w.held
		w.held, state.held, e.on = nil, nil, name
		sound.play("clamp", 0.6, 1.5)
		msg.post("/effects", "burst", { kind = "sparks", x = w.posts[name].x, y = w.posts[name].y, count = 6, wide = 6 })
		w.changed(name and e.name, name)
	elseif act == "drop" then
		w.held, state.held = nil, nil
		sound.play("thud", 0.25, 1.5)
	else return false end
	return true
end

function M.update(w, dt)
	w.time = w.time + dt
	local player = go.get_position("/player")
	for _, e in pairs(w.ends) do
		local x, y, ease = e.rest[1], e.rest[2], 6
		if e == w.held then x, y, ease = player.x + (state.facing or 1) * 15, player.y + 33, 22
		elseif e.on then x, y, ease = w.posts[e.on].x, w.posts[e.on].y, 18 end
		local dx, dy = x - e.tx, y - e.ty
		if math.abs(dx) + math.abs(dy) > 0.2 or not e.still then
			local k = math.min(1, dt * ease)
			e.tx, e.ty = e.tx + dx * k, e.ty + dy * k
			flow.move(e.wire, flow.hang(e.x, e.y, e.tx, e.ty, w.sag(e, e.tx, e.ty), e.pieces, 66))
			if e.plug then go.set_position(vmath.vector3(e.tx, e.ty, e == w.held and 0.05 or -0.12), e.plug) end
			e.still = math.abs(dx) + math.abs(dy) < 0.2
		end
		e.thing.x, e.thing.y = e.on and w.posts[e.on].x or e.rest[1], e.on and w.posts[e.on].floor or e.floor
	end
	w.drop.x, w.drop.y = player.x, player.y
end

return M
