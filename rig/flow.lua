-- Cables, and the current in them. The drops of light are evenly spaced and
-- all move at one speed, faster for more amps. So the flow looks the same
-- before and after a lamp, and a gap stops it everywhere at once.
-- The script that uses this needs a "charge" factory and a "cable" factory.
local M = {}
local PACE = 30                                  -- units each second, for each amp
local PIECE = 32                                 -- how long the picture of a cable is

-- A cable that hangs between two places, as a list of short straight pieces.
-- It can't hang below the floor.
function M.hang(x1, y1, x2, y2, sag, pieces, floor)
	local points = {}
	pieces = pieces or 10
	for i = 0, pieces do
		local t = i / pieces
		points[i + 1] = { x1 + (x2 - x1) * t, math.max(floor or -999, y1 + (y2 - y1) * t - math.sin(t * math.pi) * sag) }
	end
	return points
end

local function measure(w, points)
	w.points, w.bends, w.long = points, { 0 }, 0
	for i = 2, #points do
		local dx, dy = points[i][1] - points[i - 1][1], points[i][2] - points[i - 1][2]
		w.long = w.long + math.sqrt(dx * dx + dy * dy)
		w.bends[i] = w.long
	end
end

local function draw(w)
	for i = 2, #w.points do
		local a, b = w.points[i - 1], w.points[i]
		local id = w.pieces[i - 1]
		if not id then
			id = factory.create("#cable", vmath.vector3(0, -900, 0))
			w.pieces[i - 1] = id
			if w.tint then go.set(msg.url(nil, id, "sprite"), "tint", w.tint) end
		end
		go.set_position(vmath.vector3((a[1] + b[1]) / 2, (a[2] + b[2]) / 2, w.z), id)
		go.set_rotation(vmath.quat_rotation_z(math.atan2(b[2] - a[2], b[1] - a[1])), id)
		go.set_scale(vmath.vector3((w.bends[i] - w.bends[i - 1] + 1.5) / PIECE, w.thick, 1), id)
	end
end

-- drawn: true for a cable that the game draws. Otherwise it is already in the
-- room's picture, and only its light is added.
function M.new(points, o)
	o = o or {}
	local w = { pieces = {}, drops = {}, z = o.z or -0.3, every = o.every or 30, size = o.size or 0.34, thick = o.thick or 1, tint = o.tint, drawn = o.drawn, at = 0, shine = 0 }
	measure(w, points)
	if w.drawn then draw(w) end
	return w
end

function M.move(w, points)
	measure(w, points)
	if w.drawn then draw(w) end
end

local HIDDEN = vmath.vector3(0, -900, 0)
-- Call this every frame. amps: 0 means nothing moves, anywhere on this cable.
-- Below 0, it runs from the far end back to the start.
function M.run(w, amps, dt)
	local on = math.abs(amps) > 0.001
	w.at = w.at + (on and amps * PACE * dt or 0)
	w.shine = math.max(0, math.min(1, w.shine + (on and dt or -dt) * 8))
	local need = w.shine > 0 and math.ceil(w.long / w.every) or 0
	for n = #w.drops + 1, need do w.drops[n] = factory.create("#charge", HIDDEN, nil, {}, w.size) end
	for n, drop in ipairs(w.drops) do
		local along = (n * w.every + w.at) % (math.max(1, need) * w.every)
		if n > need or along > w.long then go.set_position(HIDDEN, drop)
		else
			local i = 2
			while i < #w.points and w.bends[i] < along do i = i + 1 end
			local a, b = w.points[i - 1], w.points[i]
			local t = (along - w.bends[i - 1]) / math.max(0.01, w.bends[i] - w.bends[i - 1])
			go.set_position(vmath.vector3(a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, w.z + 0.005), drop)
			go.set_rotation(vmath.quat_rotation_z(math.atan2(b[2] - a[2], b[1] - a[1])), drop)
			go.set(msg.url(nil, drop, "sprite"), "tint", vmath.vector4(w.shine, w.shine, w.shine, 1))
		end
	end
end

-- 2 becomes "2", and 1.333 becomes "1.3".
function M.words(n) return (string.format("%.1f", n):gsub("%.0$", "")) end

return M
