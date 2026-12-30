# ENTROPY: The Falling City

A 2D story-driven physics RPG for the browser, made with Defold and Lua for Cosmo Hacks 2026 (College+ division, solo). Players repair a falling city by experimenting with real physics.

**Progress:** all three chapters are playable from start to end, with 17 puzzles and two endings. Progress saves by itself in your browser.

### Chapter 1: The Falling City

| Puzzle | What you do | What you discover |
|---|---|---|
| The drop | Strike two bolts at the same instant with falling weights | Without air, everything falls together |
| The heavy switch | Change gravity in a garden until a crate presses hard enough | Weight changes with gravity, mass doesn't |
| The runaway cart | Ride and stop a tram that has rolled all night | Things keep moving until something pushes back |
| The dead lift | Work out the force for a broken lift, then ride it | Force = mass × acceleration |
| The gap | Push crates to fly across a bridge with no gravity | Every push has an equal push back |
| Stop the fall | Bring a falling platform to rest | Balanced forces mean steady speed, not stillness |

### Chapter 2: The City of Silence

| Puzzle | What you do | What you discover |
|---|---|---|
| The slope | Roll a cart down a street to hit a switch at the right speed | Height turns into speed, whatever the mass |
| The flywheel yard | Throw metal balls to turn giant wheels | Twice the speed is four times the energy |
| The spring lift | Launch parcels to the roof of a post office with a spring | Work is force × distance, and a spring stores it |
| The rough track | Send a cart along an icy track to fill a receiver | Friction turns movement into heat, and nothing disappears |
| Restart the Energy Core | Join a hill, a spring and a rough track into one machine | Energy in, less heat, is what arrives |

### Chapter 3: The Last Signal

| Puzzle | What you do | What you discover |
|---|---|---|
| The broken line | Climb a tower and join its loose cables | Current needs one complete path |
| The dark door | Set a coil so that exactly the right current moves each bolt | Current = voltage ÷ resistance |
| The burning fuse | Lower a bridge in a storm without melting its fuses | Too little resistance lets too much current through |
| One path | Light two lamps on one wire, then take one out | One path shares one current, and one failure stops everything |
| Two paths | Give each lamp its own path | Each path gets the full voltage, and the currents add up |
| Open the Engine | Use a lift, a spring and three circuits, one after another | One idea from each chapter |

At the end you choose what happens to the city by holding one of two switches.

**Judging, or stuck on a puzzle?** The [Judge's guide](<Judge Guide.md>) has every answer, with steps, pictures and the physics behind it.

## Controls
- **Arrow keys or A and D:** move
- **Space, Up or W:** jump (hold for a higher jump)
- **E:** use what you are standing beside
- **Tab:** show your current goal
- **Esc:** return to the main menu
- **J:** open the Research Journal, once you have a page
- **At machines and with the Gravity Glove:** the keys to use appear on screen
- **In the prologue:** Space goes on, Esc skips
- **In the Journal:** left and right turn the page
- **H:** ask for a hint

## Run it on Windows
You need [Defold](https://defold.com/) and Python. If Defold isn't in `Downloads\Defold-x86_64-win32\Defold`, set `DEFOLD_HOME` to the folder that contains `Defold.exe`.

1. Build: `powershell -ExecutionPolicy Bypass -File tools/build_web.ps1`
2. Start: `python -m http.server 5180 --directory bundle/ENTROPYTheFallingCity`
3. Open `http://localhost:5180`.

You can also open `game.project` in the Defold editor. To run the tests, use `powershell -ExecutionPolicy Bypass -File tools/test.ps1`. The tests also compare the spoken lines with the writer's script. That script gives away the whole story, so it isn't here and the tests skip that part.

To redraw the art or remake the sound, you need [Node](https://nodejs.org/): `node tools/art/make.mjs` and `node tools/make_sound.mjs`.

## Where things are

| Folder | What it holds |
|---|---|
| `main` | The start: loads rooms and holds the screens |
| `rooms` | Each room and what happens in it |
| `rig` | The machines of each puzzle: glass tubes, garden switches, tram, test rig and lift, bridge, falling platform, hills and winches, ball throwers, Spring Launcher, rough tracks, the Energy Core, cables, coils, the Multimeter, the bridge, the model city and the Genesis Engine |
| `physics` | The physics rules, with no graphics |
| `data` | Each puzzle's numbers, words and Journal page, the prologue, the radio recordings, Lucia's drawings, the old recording, the goals, the endings, and remarks about things in the rooms |
| `screens` | The menu's words, the prologue, conversations, key hints, the Journal, the chapter endings and the last screens |
| `render` | Lighting, glow and the final picture |
| `game` | What the rooms share: progress, saving, settings, goals, lights, sound, camera and usable things |
| `player` | Movement sums for walking and floating, controls and collisions |
| `camera` | Following the player, and background depth |
| `scenery` | Floating objects, the Echoes, radios, chalk drawings, the cleaning robot, animals, lights, sparks, dust, snow, the shaft, NOVA's eye, the storm, the bent air and the late screens |
| `tools` | Drawing the art, making the sound, building and testing |

## Credits
- **Engine:** Defold.
- **Inspiration:** Hyper Light Drifter, INSIDE and Eastward. No art or other content from them is used.
- **Art and lettering:** original, drawn by the code in `tools/art`.
- **Sound and music:** original, made by `tools/make_sound.mjs`.

## Use of AI
Claude Code, an AI assistant by Anthropic, helped with planning, the story and dialogue, the game code, and the code that makes the art and sound. The game itself contains no AI.
