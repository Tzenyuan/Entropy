<div align="center">

# ENTROPY: The Falling City

**The laws of physics broke. Learn them. Save the city.**

<img src="docs/banner-3x2.png" alt="ENTROPY: a figure in a long coat and pink scarf looks out at a beam of light over a falling city" width="860">

<br><br>

<p>
  <img alt="Defold" src="https://img.shields.io/badge/Defold-1a1744?style=for-the-badge">
  <img alt="Lua" src="https://img.shields.io/badge/Lua-2C2D72?style=for-the-badge&logo=lua&logoColor=white">
  <img alt="WebAssembly" src="https://img.shields.io/badge/WebAssembly-654FF0?style=for-the-badge&logo=webassembly&logoColor=white">
  <img alt="WebGL" src="https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white">
</p>

[Why I built it](#why-i-built-it) · [Preview](#preview) · [Features](#features) · [Architecture](#architecture) · [Installation](#installation) · [Usage](#usage) · [Judge's guide](<Judge Guide.md>)

</div>

ENTROPY is a 2D story-driven physics RPG for the browser. You wake in a falling city with no memory, and repair it by experimenting with real physics. It was made solo for Cosmo Hacks 2026 (College+ division).

All three chapters are playable from start to end.

## Why I built it

Physics is often taught as formulas first, with the reason to care left for later. I wanted to turn that around: give players a city worth saving, and make physics the way to save it.

Many learning tools are simulations or quizzes with a game's look. ENTROPY is **a complete video game first**. It has a world to explore, a mystery to follow and an ending to reach, and you learn physics by playing it.

| | Typical physics simulation | Typical quiz app | ENTROPY |
|---|---|---|---|
| **What you do** | Change values and watch | Pick an answer | Explore a city and repair its machines |
| **Why you do it** | To see what happens | To earn points | To save the city and find out what went wrong |
| **When you're wrong** | You work out why yourself | You're told it's wrong | You see what your answer does, then try again |
| **How it ends** | It's open-ended | With a score | With one of two endings you choose |

**Trial and error is how you play.** At a broken bridge, for example, you choose a crate and push off it to fly across. Choose the wrong one and you bump into a closed door. A rope pulls you back, and you can try another straight away.

### Who it's for

Physics beginners, especially students just starting secondary school. You don't need to know any physics before you play.

### Inspiration

The dark neon ruins take direction from *Hyper Light Drifter*, the light and suspense from *INSIDE*, and the characters and cosy interiors from *Eastward*. All the art in ENTROPY is original.

## Preview

| | |
|:---:|:---:|
| <img src="docs/gallery/04-chapter-1.png" alt="Chapter 1: floating buildings, a tram and a broken lift"><br>**Chapter 1: The Falling City** | <img src="docs/gallery/05-chapter-2.png" alt="Chapter 2: a street at sunset, a cart on a hill and the Energy Core"><br>**Chapter 2: The City of Silence** |
| <img src="docs/gallery/06-chapter-3.png" alt="Chapter 3: a pylon in a storm, a beacon and a model city"><br>**Chapter 3: The Last Signal** | <img src="docs/gallery/02-how-it-plays.png" alt="The five steps of a puzzle: explore, experiment, predict, run it, record"><br>**How every puzzle works** |
| <img src="docs/gallery/09-the-gap.png" alt="The player flies across a broken bridge after pushing a heavy crate"><br>**Every push pushes back** | <img src="docs/gallery/14-the-journal.png" alt="An open notebook explaining how height turns into speed"><br>**The Research Journal** |

More pictures are in [docs/gallery](docs/gallery).

## Features

- **17 physics puzzles in three chapters**, from falling weights to electric circuits.
- **Machines instead of quizzes.** You carry, turn, push and wire things. Nothing is multiple choice.
- **Experiment first, explain after.** Wrong tries cost nothing, and each one shows you why.
- **A Research Journal** that gains a page for each puzzle you solve.
- **Two endings.** You decide what happens to the city.
- **Saves by itself** in your browser. There's no login, no account and nothing to pay.
- **Original art and sound**, all made by scripts in this repo.

<details>
<summary><b>See every puzzle and what it teaches</b></summary>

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

</details>

**Judging, or stuck on a puzzle?** The [Judge's guide](<Judge Guide.md>) has every answer, with steps, pictures and the physics behind it.

## Architecture

The physics rules are kept apart from the graphics. The machines on screen and the tests use the same sums, so what you see is what was tested.

```mermaid
flowchart TD
    Main["<b>main</b><br/>loads one room at a time"] --> Rooms["<b>rooms</b><br/>places and what happens in them"]
    Main --> Screens["<b>screens</b><br/>menu, speech, Journal"]
    Rooms --> Rig["<b>rig</b><br/>the puzzle machines"]
    Rooms --> Player["<b>player</b><br/>walking and floating"]
    Rig --> Physics["<b>physics</b><br/>the sums, with no graphics"]
    Rig --> Data["<b>data</b><br/>numbers, words and hints"]
    Screens --> Data
    Rig --> Game["<b>game</b><br/>progress, saving, settings"]
    Screens --> Game
    Game <--> Browser[("Browser storage")]
    Tests["<b>tests</b>"] -.-> Physics
    Tests -.-> Data
    Tools["<b>tools</b><br/>draw the art, make the sound"] -.-> Assets["<b>assets</b>"]
    Assets --> Render["<b>render</b><br/>light and glow"]
    Rooms --> Render
```

Every main puzzle follows the same five steps:

```mermaid
flowchart LR
    A[Explore] --> B[Experiment] --> C[Predict] --> D[Run it]
    D -- "not yet: see why" --> B
    D -- "it works" --> E[Record]
```

## Installation

You need Windows, [Defold](https://defold.com/) and [Python](https://www.python.org/).

1. Get the code:

   ```powershell
   git clone https://github.com/Tzenyuan/Entropy.git
   cd Entropy
   ```

2. If Defold isn't in `Downloads\Defold-x86_64-win32\Defold`, set `DEFOLD_HOME` to the folder that contains `Defold.exe`.

3. Build the game for the browser:

   ```powershell
   powershell -ExecutionPolicy Bypass -File tools/build_web.ps1
   ```

## Usage

Start a local server, then open <http://localhost:5180>:

```powershell
python -m http.server 5180 --directory bundle/ENTROPYTheFallingCity
```

You can also open `game.project` in the Defold editor.

### Controls

| Key | What it does |
|---|---|
| **Arrow keys**, or **A** and **D** | Move |
| **Space**, **Up** or **W** | Jump (hold for a higher jump) |
| **E** | Use what you are standing beside |
| **H** | Ask for a hint |
| **Tab** | Show your current goal |
| **J** | Open the Research Journal, once you have a page |
| **Esc** | Return to the main menu |

At machines and with the Gravity Glove, the keys to use appear on screen. In the prologue, **Space** goes on and **Esc** skips. In the Journal, **left** and **right** turn the page.

### For developers

| Task | Command |
|---|---|
| Run the tests | `powershell -ExecutionPolicy Bypass -File tools/test.ps1` |
| Redraw the art (needs [Node](https://nodejs.org/)) | `node tools/art/make.mjs` |
| Redraw the banners | `node tools/art/banner.mjs` |
| Remake the sound | `node tools/make_sound.mjs` |

The tests also compare the spoken lines with the writer's script. That script gives away the whole story, so it isn't here and the tests skip that part.

## Project structure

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
| `tests` | Checks for the puzzles, saving, movement and the menu |
| `docs` | The banners, the gallery and the Judge's guide pictures |

## Credits

- **Engine:** Defold.
- **Inspiration:** *Hyper Light Drifter*, *INSIDE* and *Eastward*. No art or other content from them is used.
- **Art and lettering:** original, drawn by the code in `tools/art`.
- **Sound and music:** original, made by `tools/make_sound.mjs`.
- **Badges:** [Shields.io](https://shields.io/) and [Simple Icons](https://simpleicons.org/).

## License

[MIT](LICENSE) © 2026 Tzenyuan. You may reuse the code, art and sound if you keep the copyright notice.
