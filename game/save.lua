-- Keeps the player's progress in their own browser, with no account.
-- pack() picks out what is worth keeping, and unpack() puts it back.
local lift = require("physics.lift")
local puzzle = require("data.dead_lift")
local drop = require("physics.drop")
local tubes = require("data.the_drop")

local M = {}

local VERSION = 1                                -- raise this if the saved shape changes
local ROOMS = { wake = true, drop = true, garden = true, hall = true, lift = true, gap = true, core = true, street = true, hill = true, yard = true, post = true, centre = true, energy = true, rim = true, tower = true, door = true, storm = true, exchange = true, engine = true }
local FIRST_GAP, SECOND_GAP = 760, 1500          -- on the bridge
local FIRST_GATE, SECOND_GATE = 550, 1110        -- in the garden
local FAR_PLATFORM = 1000                        -- in the tram hall
local UPSTAIRS = 400                             -- higher than this in the lift room is the top floor
-- From Chapter 2 on. "after" is what must be solved to be in the room at all, and
-- "read" is a moment that must have been seen. Each gate
-- is a place nobody can be beyond until that moment has been seen.
local CITY = {
	core = { gates = { { x = 660, solved = "stop_the_fall" } } },
	street = { after = "stop_the_fall", gates = {} },
	hill = { after = "stop_the_fall", gates = { { x = 1190, seen = "hill_gate" }, { x = 1636, solved = "the_slope" } } },
	yard = { after = "the_slope", gates = { { x = 1065, seen = "yard_gate" }, { x = 1505, solved = "the_flywheel" } } },
	post = { after = "the_flywheel", gates = { { x = 862, seen = "post_gate" }, { x = 1402, solved = "the_spring_lift" } } },
	centre = { after = "the_spring_lift", gates = { { x = 1376, solved = "the_rough_track" } } },
	energy = { after = "the_rough_track", gates = {} },
	rim = { after = "the_energy_core", read = "way_in", gates = {} },
	tower = { after = "the_energy_core", read = "way_in", gates = {} },
	door = { after = "the_broken_line", read = "multimeter", gates = {} },
	storm = { after = "the_dark_door", gates = { { x = 650, seen = "first_span" }, { x = 1190, solved = "the_burning_fuse" } } },
	exchange = { after = "the_burning_fuse", gates = {} },
	engine = { after = "two_paths", gates = { { x = 392, seen = "engine_lift" } } },
}

-- Each board row is a short list of words, with a name to recognise it by.
local function rows(from)
	local out = {}
	for room, list in pairs(type(from) == "table" and from or {}) do
		out[room] = {}
		for _, row in ipairs(type(list) == "table" and list or {}) do
			if type(row) == "table" and type(row.key) == "string" and #out[room] < 5 then
				local copy = { key = row.key }
				for i, cell in ipairs(row) do copy[i] = tostring(cell) end
				table.insert(out[room], copy)
			end
		end
	end
	return out
end

local function number(value, otherwise) return type(value) == "number" and value or otherwise end
local function flags(from)                       -- a clean copy of a list of names that are true
	local out = {}
	for name, on in pairs(type(from) == "table" and from or {}) do if on == true then out[name] = true end end
	return out
end

-- A drop is kept as five small numbers. The times are worked out again.
function M.pack_drops(drops)
	local out = {}
	for i, d in ipairs(drops) do out[i] = { air = d.air, a = d[1].weight, ah = d[1].height, b = d[2].weight, bh = d[2].height } end
	return out
end

local function unpack_drops(saved)
	local out = {}
	for _, d in ipairs(type(saved) == "table" and saved or {}) do
		local function side(w, h)
			local what, height = tubes.weights[w], tubes.heights[h]
			return what and height and { weight = w, height = h, time = drop.time(height, d.air and what.top or nil) }
		end
		if type(d) == "table" then
			local one, two = side(d.a, d.ah), side(d.b, d.bh)
			if one and two then table.insert(out, { air = d.air == true, one, two }) end
		end
	end
	return out
end

function M.pack(state)
	local experiments = {}
	for i, r in ipairs(state.experiments) do experiments[i] = { mass = r.mass, force = r.force } end
	return {
		version = VERSION,
		place = { room = state.place.room, x = math.floor(state.place.x), y = math.floor(state.place.y) },
		solved = flags(state.solved),
		seen = flags(state.seen),
		pushed = flags(state.pushed),
		xp = state.xp,
		hints = state.hints,
		experiments = experiments,
		drops = M.pack_drops(state.drops),
		tries = rows(state.tries),
	}
end

local function check_city(state)
	local rules = CITY[state.place.room]
	if not rules then return end
	if rules.after and not state.solved[rules.after] or rules.read and not state.seen[rules.read] then state.place = { room = "core", x = 60, y = 64 } return end
	for _, gate in ipairs(rules.gates) do
		if state.place.x > gate.x and not (gate.seen and state.seen[gate.seen] or gate.solved and state.solved[gate.solved]) then
			state.place.x, state.place.y = 60, 64
		end
	end
end

-- Returns true if there was a game to bring back. Anything missing or damaged
-- keeps its starting value. What can be worked out is worked out again, so the
-- saved parts can never disagree with each other.
function M.unpack(data, state)
	if type(data) ~= "table" or data.version ~= VERSION then return false end
	state.solved, state.seen, state.pushed = flags(data.solved), flags(data.seen), flags(data.pushed)
	state.drops, state.tries = unpack_drops(data.drops), rows(data.tries)
	state.glove = state.seen.glove or state.solved.dead_lift or false
	state.xp, state.hints = number(data.xp, 0), number(data.hints, 0)
	state.opening, state.asleep = not state.seen.waking, not state.seen.waking

	state.experiments, state.weighed = {}, {}
	for _, r in ipairs(type(data.experiments) == "table" and data.experiments or {}) do
		if type(r) == "table" and number(r.mass, 0) > 0 and number(r.force, -1) >= 0 then
			local a = lift.acceleration(r.mass, r.force)
			table.insert(state.experiments, { mass = r.mass, force = r.force, acceleration = a })
			if a == 0 then state.weighed[r.mass] = true end
		end
	end

	local at = data.place
	if type(at) == "table" and ROOMS[at.room] and number(at.x) and number(at.y) and not state.asleep then
		state.place = { room = at.room, x = at.x, y = at.y }
		if at.room == "lift" and at.y > UPSTAIRS then
			if state.solved.dead_lift then
				state.lift.height = puzzle.shaft.top        -- the lift is where it left the player
			else
				state.place.x, state.place.y = 70, 64       -- nobody gets upstairs without the lift
			end
		elseif at.room == "gap" then
			state.lift.height = puzzle.shaft.top            -- they rode it up to get here
			local past = at.x > SECOND_GAP and state.seen.far_side or at.x <= SECOND_GAP and state.seen.across
			if at.x > FIRST_GAP and not past then state.place.x, state.place.y = 60, 64 end
		elseif at.room == "hall" then                -- nobody crosses the drop without the tram
			if at.x > FAR_PLATFORM and not state.solved.the_runaway_cart then state.place.x, state.place.y = 60, 64 end
		elseif at.room == "garden" then              -- a gate that isn't open can't be behind them
			if at.x > FIRST_GATE and not state.seen.garden_gate or at.x > SECOND_GATE and not state.solved.the_heavy_switch then
				state.place.x, state.place.y = 60, 64
			end
		elseif at.room == "core" then
			state.lift.height = puzzle.shaft.top
			if not state.solved.the_gap then state.place = { room = "gap", x = 60, y = 64 } end
		end
		check_city(state)
	end
	return true
end

local function same(a, b)
	if type(a) ~= "table" or type(b) ~= "table" then return a == b end
	for k, v in pairs(a) do if not same(v, b[k]) then return false end end
	for k in pairs(b) do if a[k] == nil then return false end end
	return true
end

local function file() return sys.get_save_file("entropy", "progress") end

function M.load(state)
	local ok, data = pcall(function() return sys.load(file()) end)
	return ok and M.unpack(data, state)
end

-- Called every second or so. Writes only when something changed, and never in
-- the middle of a conversation or a ride, so a game always resumes from a calm
-- moment. Returns false if the file couldn't be written.
function M.keep(state)
	if state.busy or state.riding or state.asleep then return true end
	local now = M.pack(state)
	if same(now, M.last) then return true end
	M.last = now
	local ok, written = pcall(function() return sys.save(file(), now) end)
	return ok and written
end

return M
