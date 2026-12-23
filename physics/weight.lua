-- Weight: how hard gravity pulls on a mass. Used by the garden's switches.
local M = {}

M.PIXELS = 90                                    -- 1 N/kg moves things in the room by this much, so 10 N/kg is normal

function M.weight(mass, g) return mass * g end   -- kg × N/kg = N

-- Can someone lift it, if this is the most they can hold up?
function M.can_lift(mass, g, strength) return M.weight(mass, g) < strength end

-- What a switch does under this weight. Some switches also have a most.
function M.press(weight, needs, most)
	if weight < needs then return "too_little" end
	if most and weight > most then return "too_much" end
	return "good"
end

-- How high a jump goes: speed² ÷ (2 × gravity), in game units.
function M.jump(speed, g) return speed * speed / (2 * g * M.PIXELS) end

return M
