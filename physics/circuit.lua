-- The rules of electric circuits, with no graphics. The Multimeter, every
-- lamp, coil and fuse in Chapter 3 all ask this file, so what players measure
-- on a bench is exactly what happens in the city.
--
-- Voltage (V) is the supply's push. Resistance (ohms) is how much a part holds
-- back. Current (A) is what gets through, and it flows from + to -.
-- Two things are simpler than real life: the supply keeps the same voltage
-- however much current is taken, and plain cables have no resistance.
local M = {}

M.GAP = math.huge                                -- a break in the path: nothing gets through

-- Ohm's Law, voltage = current x resistance, turned round to find each part.
function M.current(volts, ohms) return volts / ohms end
function M.voltage(amps, ohms) return amps * ohms end
function M.resistance_for(volts, amps) return volts / amps end

-- One path: the parts come one after another, so their resistances add up and
-- the same current goes through all of them. "parts" is a list of resistances.
-- Returns the current, and the voltage across each part.
function M.path(volts, parts)
	local r = { ohms = 0, volts = {} }
	for _, ohms in ipairs(parts) do
		r.ohms = r.ohms + ohms
		r.open = r.open or ohms == M.GAP
	end
	r.short = r.ohms == 0                          -- nothing holds the current back, so the supply must switch off
	r.amps = r.short and 0 or M.current(volts, r.ohms)
	local gaps = 0
	for _, ohms in ipairs(parts) do if ohms == M.GAP then gaps = gaps + 1 end end
	for i, ohms in ipairs(parts) do
		if r.open then r.volts[i] = ohms == M.GAP and volts / gaps or 0      -- the whole push waits at the gap
		else r.volts[i] = M.voltage(r.amps, ohms) end
	end
	return r
end

-- Separate paths: each one gets the supply's full voltage, as if the others
-- were not there, and the supply gives all of their currents added together.
function M.paths(volts, list)
	local all = { total = 0 }
	for i, parts in ipairs(list) do
		all[i] = M.path(volts, parts)
		all.total = all.total + all[i].amps
		all.short = all.short or all[i].short
	end
	return all
end

-- A fuse is a thin wire that melts first. It holds at the number written on it.
function M.holds(rating, amps) return amps <= rating + 1e-9 end

-- Follows cables from post to post, the way the current would have to go.
-- links[post] is the next post. "lamps" says which posts have something with a
-- resistance on them. closed is true if the walk gets all the way home.
function M.trace(links, from, home, lamps)
	local r, seen, at = { parts = {}, posts = {}, closed = false }, {}, from
	while at and not seen[at] do
		seen[at] = true
		r.posts[#r.posts + 1] = at
		if at == home then r.closed = true break end
		if lamps[at] then r.parts[#r.parts + 1] = lamps[at] end
		at = links[at]
	end
	return r
end

return M
