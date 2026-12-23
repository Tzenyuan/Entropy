-- Small building blocks for every screen: boxes, frames, pictures and words.
-- Screens are 1280 x 720, measured from the bottom left.

local M = {}

local function colour(hex, alpha)
	local n = tonumber(hex, 16)
	return vmath.vector4(math.floor(n / 65536) / 255, math.floor(n / 256) % 256 / 255, n % 256 / 255, alpha or 1)
end
M.colour = colour
M.NIGHT, M.INK = colour("05060f"), colour("3b2a44")
M.WHITE, M.SOFT = colour("eef2ff"), colour("a9b2e6")
M.CYAN, M.PINK, M.GOLD = colour("5ef0ff"), colour("ff9fd8"), colour("ffe59b")

-- An invisible parent, so a group of parts can move, fade and hide together.
function M.root()
	local node = gui.new_box_node(vmath.vector3(), vmath.vector3(1, 1, 0))
	gui.set_pivot(node, gui.PIVOT_SW)
	gui.set_color(node, vmath.vector4(1, 1, 1, 1))
	gui.set_visible(node, false)
	gui.set_inherit_alpha(node, true)
	return node
end

local function join(node, parent)
	gui.set_parent(node, parent)
	gui.set_inherit_alpha(node, true)
	return node
end

function M.box(parent, x, y, w, h, col)
	local node = gui.new_box_node(vmath.vector3(x, y, 0), vmath.vector3(w, h, 0))
	gui.set_pivot(node, gui.PIVOT_SW)
	gui.set_color(node, col)
	return join(node, parent)
end

-- A picture from assets/ui.atlas. x, y is its bottom left. With "edge", the
-- picture stretches but its corners keep their size, like a picture frame.
function M.image(parent, x, y, name, w, h, edge)
	local node = gui.new_box_node(vmath.vector3(x, y, 0), vmath.vector3(w, h, 0))
	gui.set_pivot(node, gui.PIVOT_SW)
	gui.set_texture(node, "ui")
	gui.play_flipbook(node, name)
	gui.set_size_mode(node, gui.SIZE_MODE_MANUAL)
	gui.set_size(node, vmath.vector3(w, h, 0))
	if edge then gui.set_slice9(node, vmath.vector4(edge, edge, edge, edge)) end
	return join(node, parent)
end

function M.frame(parent, x, y, w, h) return M.image(parent, x, y, "ui_frame", w, h, 12) end

-- A big picture from its own atlas, centred on the screen.
function M.picture(parent, atlas, name, w, h)
	local node = gui.new_box_node(vmath.vector3(640, 360, 0), vmath.vector3(w, h, 0))
	gui.set_texture(node, atlas)
	gui.play_flipbook(node, name)
	gui.set_size_mode(node, gui.SIZE_MODE_MANUAL)
	gui.set_size(node, vmath.vector3(w, h, 0))
	gui.set_parent(node, parent)
	gui.set_inherit_alpha(node, true)
	return node
end

function M.width(words, font) return resource.get_text_metrics(gui.get_font_resource(font or "pixel"), words).width end

-- Puts line breaks in now, so words don't jump while they are being typed.
function M.wrap(words, width, font)
	local lines, line = {}, ""
	for word in words:gmatch("%S+") do
		local longer = line == "" and word or line .. " " .. word
		if M.width(longer, font) > width then
			lines[#lines + 1], line = line, word
		else
			line = longer
		end
	end
	lines[#lines + 1] = line
	return table.concat(lines, "\n"), #lines
end

-- x, y is the top left of the words.
function M.text(parent, x, y, words, font, col)
	local node = gui.new_text_node(vmath.vector3(x, y, 0), words or "")
	gui.set_pivot(node, gui.PIVOT_NW)
	gui.set_font(node, font or "pixel")
	gui.set_color(node, col or M.WHITE)
	gui.set_outline(node, vmath.vector4(0, 0, 0, 0))
	gui.set_shadow(node, vmath.vector4(0, 0, 0, 0))
	return join(node, parent)
end

-- A keyboard key with its name on it. Returns how wide it is.
function M.key(parent, x, y, name)
	local w = math.max(28, M.width(name) + 18)
	M.image(parent, x, y, "ui_key", w, 30, 7)
	M.text(parent, x + (w - M.width(name)) / 2, y + 22, name, "chalk", M.INK)
	return w
end

-- 2400 becomes "2,400".
function M.number(n)
	local s = tostring(math.floor(n + 0.5))
	return (s:reverse():gsub("(%d%d%d)", "%1,"):reverse():gsub("^,", ""))
end

return M
