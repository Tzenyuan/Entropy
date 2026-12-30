-- Run with: powershell tools/test.ps1
package.path = "./?.lua;" .. package.path
local T = require("tests.check")
local circuit = require("physics.circuit")
local one, two = require("data.one_path"), require("data.two_paths")
local check, near = T.check, T.near

local good = {}
for _, ohms in ipairs(one.rack) do
	if near(circuit.path(one.volts, { one.harbour, ohms }).amps, one.goal) then good[#good + 1] = ohms end
end
check("only the 4 ohm lamp gives both lamps 2 amps", #good == 1 and good[1] == one.answer)
check("  the 6 ohm lamp doesn't: the harbour lamp is already on the path", one.rack[6] == 6 and circuit.path(12, { 2, 6 }).amps < 2)
local shared = circuit.path(one.volts, { one.harbour, one.answer })
check("the two lamps divide the 12 volts: 4 and 8", near(shared.volts[1], 4) and near(shared.volts[2], 8))
local gone = circuit.path(one.volts, { circuit.GAP, one.answer })
check("take one lamp out, and nothing gets through", gone.amps == 0)
check("  the whole push waits at the empty socket", near(gone.volts[1], 12))

local paths = circuit.paths(two.volts, { { two.harbour }, { two.hospital } })
check("each lamp feels all 12 volts", near(paths[1].volts[1], 12) and near(paths[2].volts[1], 12))
check("2 amps and 4 amps make 6", near(paths[1].amps, 2) and near(paths[2].amps, 4) and near(paths.total, two.answer))
check("the supply can be set to the answer", two.answer >= two.supply.min and two.answer <= two.supply.max)
check("adding the ohms gives a different, wrong answer", not near(circuit.current(two.volts, two.harbour + two.hospital), two.answer) and two.harbour + two.hospital ~= two.answer)
check("take the harbour lamp out, and the hospital takes the same 4 amps", near(circuit.paths(two.volts, { { circuit.GAP }, { two.hospital } })[2].amps, 4))
T.spoken(26, one.say, one.hints, two.say, two.hints, require("data.echoes").exchange)
T.finish()
