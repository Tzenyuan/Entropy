-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local circuit = require("physics.circuit")
local t = require("tests.check")
local GAP = circuit.GAP

-- Ohm's Law: voltage = current x resistance.
t.check("12 V through 6 ohms is 2 A", circuit.current(12, 6) == 2)
t.check("twice the voltage pushes twice the current", circuit.current(24, 6) == 2 * circuit.current(12, 6))
t.check("twice the resistance lets half the current through", circuit.current(12, 12) == circuit.current(12, 6) / 2)
t.check("a gap lets nothing through", circuit.current(12, GAP) == 0)
t.check("a coil that gives 2 A can be worked out", circuit.resistance_for(12, 2) == 6)

-- One path: resistances add up, and the current is the same all the way round.
local one = circuit.path(12, { 2, 4 })
t.check("2 and 4 ohms on one path give 2 A", one.amps == 2 and one.ohms == 6)
t.check("the lamps share the voltage, 4 V and 8 V", one.volts[1] == 4 and one.volts[2] == 8)
t.check("the shares add up to the supply", one.volts[1] + one.volts[2] == 12)
t.check("the order makes no difference", circuit.path(12, { 4, 2 }).amps == one.amps)
for place = 1, 3 do
	local parts = { 2, 4, 1 }
	parts[place] = GAP
	local broken = circuit.path(12, parts)
	t.check("a gap in place " .. place .. " stops the current everywhere", broken.amps == 0 and broken.open)
	t.check("and all 12 volts are across that gap", broken.volts[place] == 12)
end
t.check("two gaps also stop it", circuit.path(12, { GAP, 4, GAP }).amps == 0)

-- No resistance at all would mean endless current, so it has its own result.
local short = circuit.path(12, { 0, 0 })
t.check("a short circuit is reported, with no endless number", short.short and short.amps == 0)
t.check("so is a path with nothing on it", circuit.path(12, {}).short)

-- Separate paths: each gets the full voltage, and the currents add up.
local two = circuit.paths(12, { { 6 }, { 3 } })
t.check("6 and 3 ohms on their own paths take 2 A and 4 A", two[1].amps == 2 and two[2].amps == 4)
t.check("the supply gives 6 A", two.total == 6)
t.check("each lamp has all 12 volts", two[1].volts[1] == 12 and two[2].volts[1] == 12)
local failed = circuit.paths(12, { { GAP }, { 3 } })
t.check("one path can fail without the other", failed[1].amps == 0 and failed[2].amps == 4 and failed.total == 4)
t.check("adding a path never dims the others", circuit.paths(12, { { 6 }, { 3 }, { 4 } })[1].amps == two[1].amps)
t.check("the three cores take 9 A", circuit.paths(12, { { 6 }, { 3 }, { 4 } }).total == 9)
t.check("a short on one path trips the whole supply", circuit.paths(12, { { 6 }, { 0 } }).short)

-- A fuse holds at the number written on it, and melts above it.
t.check("a 3 A fuse holds at 3 A", circuit.holds(3, circuit.current(12, 4)))
t.check("it holds below", circuit.holds(3, 2.9))
t.check("it melts above", not circuit.holds(3, circuit.current(12, 3)))

-- Following the cables of the Signal Tower from post to post.
local LAMPS = { b = 2, d = 2 }
local full = { a = "b", b = "c", c = "d", d = "home" }
local function without(post) local out = {} for k, v in pairs(full) do if k ~= post then out[k] = v end end return out end
local round = circuit.trace(full, "a", "home", LAMPS)
t.check("a complete loop gets home and passes both lamps", round.closed and #round.parts == 2)
for post in pairs(full) do
	t.check("with no cable at " .. post .. ", it never gets home", not circuit.trace(without(post), "a", "home", LAMPS).closed)
end
local straight = circuit.trace({ a = "c", c = "home" }, "a", "home", LAMPS)
t.check("a cable past every lamp gets home with nothing in the way", straight.closed and circuit.path(12, straight.parts).short)
t.check("cables in a ring don't trap it for ever", not circuit.trace({ a = "b", b = "c", c = "a" }, "a", "home", LAMPS).closed)

-- Every setting a player can choose, for the numbers agreed for Chapter 3.
local function only(volts, amps, coils)
	local found = {}
	for _, ohms in ipairs(coils) do if circuit.current(volts, ohms) == amps then found[#found + 1] = ohms end end
	return #found == 1 and found[1]
end
local COILS = t.range(1, 12, 1)
t.check("the door's first bolt: only 6 ohms", only(12, 2, COILS) == 6)
t.check("the door's second bolt: only 12 ohms", only(12, 1, COILS) == 12)
t.check("the first bridge span: only 4 ohms", only(12, 3, COILS) == 4)
t.check("the second bridge span: only 8 ohms", only(24, 3, COILS) == 8)
t.check("the first span's answer burns the second fuse", not circuit.holds(3, circuit.current(24, 4)))
do
	local found = {}
	for _, ohms in ipairs(COILS) do if circuit.path(12, { 2, ohms }).amps == 2 then found[#found + 1] = ohms end end
	t.check("the hospital lamp: only 4 ohms", #found == 1 and found[1] == 4)
end

-- What is said in Chapter 3 outside its puzzles.
t.spoken(12, require("data.signal"))
t.spoken(18, require("data.scraps"))
t.finish()
