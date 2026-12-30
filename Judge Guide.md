# Judge's guide to ENTROPY

This guide takes you through all three chapters from start to end. For each puzzle it gives the answer, the steps and the physics behind it. **It contains every solution**, so try a puzzle first if you'd like the surprise.

To install and start the game, see the [README](README.md#run-it-on-windows).

## All the answers

| # | Puzzle | Answer |
|---|---|---|
| 1 | [The drop](#1-the-drop) | Pump the air out, then hang both weights at **20 m** |
| 2 | [The heavy switch](#2-the-heavy-switch) | 60 kg crate at **10 N/kg**, then 120 kg crate at **5 N/kg** |
| 3 | [The runaway cart](#3-the-runaway-cart) | Reach **8 m/s**, let go past all seven posts, then push back to stop at the doors |
| 4 | [The dead lift](#4-the-dead-lift) | **2,400 N**, carrying nothing |
| 5 | [The gap](#5-the-gap) | **240 kg** crate at the first gap, **120 kg** at the second |
| 6 | [Stop the fall](#6-stop-the-fall) | **60,000 N** when the next ring is 9 m away, then **50,000 N** once it stops |
| 7 | [The slope](#7-the-slope) | Start the cart at **5 m**, then at **20 m** |
| 8 | [The flywheel yard](#8-the-flywheel-yard) | **2 kg at 20 m/s**, then **4 kg at 20 m/s** |
| 9 | [The spring lift](#9-the-spring-lift) | Press the spring **0.5 m**, then **0.4 m** |
| 10 | [The rough track](#10-the-rough-track) | Start the cart at **10 m**, then at **12 m** |
| 11 | [Restart the Energy Core](#11-restart-the-energy-core) | Hill at **4 m** and spring pressed **0.5 m** |
| 12 | [The broken line](#12-the-broken-line) | Join the **three loose cables** into one complete loop |
| 13 | [The dark door](#13-the-dark-door) | **6 Ω**, then **12 Ω** |
| 14 | [The burning fuse](#14-the-burning-fuse) | **4 Ω**, then **8 Ω** |
| 15 | [One path](#15-one-path) | Fit the **4 Ω** lamp, then take either lamp out |
| 16 | [Two paths](#16-two-paths) | Give each lamp its own path, set the supply to **6 A**, then take the harbour lamp out |
| 17 | [Open the Engine](#17-open-the-engine) | Lift **3,300 N**, spring **0.6 m**, cores **6, 3 and 4 Ω**, supply **9 A** |

## Before you start

| Key | What it does |
|---|---|
| Arrow keys, or A and D | Move |
| Space | Jump (hold it to jump higher) |
| E | Use whatever you are standing beside |
| H | Get a hint. Press again for the next one. |
| Tab | Show your current goal |
| J | Open the Journal, once you have a page |
| Esc | Return to the main menu |

- **Wrong tries cost nothing.** The game runs your numbers and shows what happens. Try again as often as you like.
- **Progress saves by itself.** Choose Continue on the main menu to carry on.
- **Weight is easy to work out here.** Gravity pulls with 10 newtons (N) on each kilogram, except where changing gravity is the puzzle.
- **To skip the opening pictures,** press Esc.

# Chapter 1: The Falling City

**The first room** has no puzzle. Jump across the floating platforms to the door on the right. If you fall, you go back to the last safe spot.

---

## 1. The drop

**Goal:** open the round door. Its two bolts must be struck together, two seconds after you pull the lever.

**Answer:** no air in the tubes, and both weights at 20 m. Any two weights work.

![A steel block and a paper ball falling side by side](docs/judge-guide/drop.jpg)

*A 20 kg steel block and a 10 g paper ball, falling side by side.*

### Steps
1. Stand at the left winch and press **E**. Press **Down** twice to lower the steel block from 30 m to 20 m. Press **E** to let go.
2. At the right winch, press **E**, then **Up** twice to raise the paper ball from 10 m to 20 m. Press **E** to let go.
3. Go to the red wheel on the bench between the tubes and press **E** to pump the air out.
4. Pull the lever beside it with **E**. The bolts open.
5. Go through the round door.

### Why it works
Gravity makes everything fall 10 m/s faster each second, whatever its mass. Paper usually falls slowly only because air pushes back on it.

```text
distance fallen = 5 × time × time = 5 × 2 × 2 = 20 m
```

### If it doesn't open
- **They land at different times:** the heights are different, or there is still air in the tubes. In air, paper takes 3.5 seconds to fall 20 m and steel takes 2.0.
- **They land together, but not at 2 seconds:** they are too high or too low.
- **NOVA says they struck on time, but there is air in the tubes:** the lock opens only when the air is out. Some pairs land on time in air, such as paper at 10 m and steel at 20 m, but they don't count. Pump the air out, then set both weights to 20 m.

---

## 2. The heavy switch

**Goal:** open two gates. Each has a floor switch that needs a push of 600 N.

**Answer:** the 60 kg crate at 10 N/kg, then the 120 kg crate at 5 N/kg.

![The 120 kg crate on the second switch, with the chalkboard showing 120 × 5 = 600](docs/judge-guide/switch.jpg)

*The board shows each try. 120 × 5 = 600, and the gate opens.*

### Steps
1. Take the **Gravity Glove** from the stand near the entrance with **E**. **Up** and **Down** now change gravity, so use **Space** to jump.
2. Pick up the 60 kg crate and put it on the first switch.
3. Press **Up** until gravity is **10 N/kg**. The first gate opens.
4. Press **Down** until gravity is **2 N/kg**. You can now jump much higher.
5. Jump onto the tall block marked HEAVY LOADS and pick up the 120 kg crate.
6. Carry it off the right side and put it on the second switch.
7. Press **Up** until gravity is **5 N/kg**. The second gate opens.
8. Take the door marked TRAMS.

### Why it works
Mass is how much stuff is there, and it never changes. Weight is how hard gravity pulls on it, so it changes with gravity.

```text
weight = mass × gravity
60 kg × 10 N/kg = 600 N
120 kg × 5 N/kg = 600 N
```

### If you get stuck
- **"Too heavy":** you can lift up to 500 N. Lower gravity, pick the crate up, and raise gravity again once it is on the switch. The 120 kg crate can be lifted at 4 N/kg or less.
- **The second switch locks:** it wants exactly 600 N. Lower gravity to 5 N/kg.

---

## 3. The runaway cart

**Goal:** ride the tram through a speed test, then stop it at the far doors.

**Answer:** pass all seven posts at 8 m/s without touching the lever. Then push backwards to stop.

![The tram passing the posts at 8.0 metres per second](docs/judge-guide/tram.jpg)

*Nobody is pushing, and every post still reads 8.0.*

### Steps
1. Wait on the platform. When the tram passes, press **E** to jump on. It is already moving at 4 m/s.
2. Hold **Right** for about 2 seconds, until the number above the tram reads about **8.0 M/S**. Let go **before the first post**.
3. Touch nothing until the **seventh post** shows its number. The sign at the far doors changes to STOP HERE.
4. Now hold **Left** until the speed drops to about **2 M/S**, then let go and roll slowly.
5. Just before the middle of the far doors, hold **Left** until the tram stops. The doors open.
6. Press **E** to step off, and go to Workshop 3.

### Why it works
This is Newton's First Law. Nothing rubs against the tram, so with no push it keeps the same speed. It only slows down when something pushes back.

```text
The tram and you have a mass of 160 kg, and the lever pushes with 320 N.
320 ÷ 160 = 2, so each second of pushing changes the speed by 2 m/s.
From 4 to 8 m/s takes 2 seconds. From 8 m/s to a stop takes 4 seconds and 16 m.
```

### If you get stuck
- **You miss the posts or the doors:** stay on. The track is a loop, so the tram comes round again.
- **The test fails:** the speed wasn't between about 7.7 and 8.3, or you touched the lever between the first and last post. Correct your speed and go round again.
- **You start going backwards:** you kept pushing after it stopped. Hold **Right**.
- **It stops in the wrong place:** push gently towards the doors and stop again. Once you've passed the test, you don't need to repeat it.

---

## 4. The dead lift

**Goal:** set the motor by hand so the broken lift reaches the top floor.

**Answer:** 2,400 N, with no crate in your hands.

![The lift's motor set to 2,400 newtons](docs/judge-guide/lift.jpg)

*The yellow plate gives two clues: an empty cage of 140 kg, and a start of 2 m/s² upward.*

### Steps
1. *Optional, but it's how players discover the rule:* load crates onto the test rig on the left, take its wheel, and press **Space** to release the brake. Find the force that makes each load rise at 2 m/s².
2. Put down any crate you are carrying.
3. Take the wheel beside the lift with **E**. It starts at 1,000 N. Press **Right** until it reads **2,400 N**, then press **E** to let go.
4. Step into the lift and pull the lever with **E**.
5. At the top, go through the door on the right.

### Why it works
This is Newton's Second Law. The motor has to hold the lift up *and* speed it up.

```text
Mass: 140 kg cage + 60 kg you = 200 kg
To hold it still: 200 × 10 = 2,000 N
To speed it up at 2 m/s²: 200 × 2 = 400 N more
2,000 + 400 = 2,400 N
```

The test rig can't give you this answer directly, because it only carries 150 kg. It shows the pattern instead:

| Load on the rig | Holds still | Rises at 2 m/s² |
|---|---|---|
| 50 kg | 500 N | 600 N |
| 100 kg | 1,000 N | 1,200 N |
| 150 kg | 1,500 N | 1,800 N |
| **200 kg (the real lift)** | **2,000 N** | **2,400 N** |

### If you get stuck

| Motor force | What happens |
|---|---|
| Below 2,000 N | The lift falls |
| 2,000 N | It stays still, because the forces balance |
| 2,100 to 2,300 N | The brakes stop it below the top floor |
| 2,500 N or more | It hits the roof |

Carrying a 50 kg crate changes the answer to 3,000 N, because the lift is now heavier.

---

## 5. The gap

**Goal:** cross two broken parts of a bridge where there is no gravity. The far door opens for only 1.5 seconds, when a crate hits the plate behind you.

**Answer:** push off the 240 kg crate at the first gap, and the 120 kg crate at the second.

![The player flying over the second gap at 2 m/s while the 120 kg crate moves the other way at 1 m/s](docs/judge-guide/gap.jpg)

*One push, two results: the player moves at 2 m/s and the 120 kg crate at 1 m/s, in opposite directions.*

### Steps
1. *Optional practice:* push the first three crates between the nets. The board records how fast each crate moves, and how fast you move.
2. Move along the rail to the first gap. Take the **240 kg** crate with **E**.
3. Go to the end of the rail and press **E** to push off. The door opens as you arrive.
4. At the second gap, take the **120 kg** crate and push off the same way.
5. Go through the door at the far end.

### Why it works
This is Newton's Third Law. When you push a crate, it pushes you back equally hard. You always move at the same speed, but a heavier crate moves more slowly.

You need 6.5 seconds to fly 12 m, so choose the crate that takes 6.5 seconds to reach its plate.

| Crate | Its speed | First gap: plate 3 m away | Second gap: plate 6 m away |
|---|---|---|---|
| 60 kg | 2 m/s | 2 s, too early | 3.5 s, too early |
| 120 kg | 1 m/s | 3.5 s, too early | **6.5 s, just right** |
| 240 kg | 0.5 m/s | **6.5 s, just right** | 12.5 s, too late |

### If you get stuck
A wrong crate means a closed door and a soft bump. A rope pulls you back to try again.

---

## 6. Stop the fall

**Goal:** stop the falling core platform beside one of the docking rings, and hold it there until the clamps catch it.

**Answer:** pull with 60,000 N when the next ring is 9 m away. Go back to 50,000 N when the speed reaches zero.

![The platform stopped beside a docking ring, with 50,000 newtons up and 50,000 newtons down](docs/judge-guide/fall.jpg)

*Beside the ring with the forces balanced. The graph shows a steady fall, then the slowdown.*

### Steps
1. Stand at the big lever and press **E**. The clamp breaks and the platform starts to fall. Read NOVA's messages with **Space**.
2. Watch **NEXT RING** on the screen behind you. Leave the lever alone until it reads **9 M**.
3. Press **Up** once, for 60,000 N. The platform slows down for about 3 seconds.
4. When **SPEED** is almost **0.0 M/S**, press **Down** once, for 50,000 N.
5. Do nothing for a moment. The clamps catch the platform, and the chapter ending plays. Chapter 2 starts through the door on the right.

### Why it works
This puzzle uses all three laws, and corrects a common mistake. **Balanced forces don't mean standing still. They mean the speed doesn't change.** The platform weighs 50,000 N and the engine pulls up with 50,000 N, so it keeps falling at a steady 6 m/s.

```text
Extra force: 60,000 − 50,000 = 10,000 N
Slowing down: 10,000 N ÷ 5,000 kg = 2 m/s each second
Time to stop: 6 ÷ 2 = 3 seconds
Distance: the average speed is 3 m/s, and 3 × 3 = 9 m
```

Once it stops, the forces must balance again, or it starts to rise.

### If you get stuck
- **You pass a ring:** wait for the next one. There are six, 36 m apart.
- **You stop in the wrong place, or start to rise:** press **E** to give up. You start again from the top, and it costs nothing.
- **You press Down first:** pulling with less than the weight makes it fall faster. NOVA ends the run at 16 m/s.

---

# Chapter 2: The City of Silence

The door on the core platform leads out into the city. **Lantern Street** has no puzzle, so take a look around and go through the door on the right. Every machine from here on works the same way: press **E** to hold its wheel, use the arrow keys to set it, press **Space** to let it go, and press **E** to step away.

The bar that appears during a run shows where the energy is: yellow for height, blue for movement, purple for the spring and red-orange for heat. The total underneath never changes on its own.

---

## 7. The slope

**Goal:** open two gates on Hill Street. Each has a switch that wants a cart moving at an exact speed: 10 m/s, then 20 m/s.

**Answer:** start the cart at 5 m, then at 20 m. The load makes no difference.

![The cart halfway down a 20 metre hill, with the energy bar half yellow and half blue](docs/judge-guide/slope.jpg)

*Halfway down. Half the energy is still height, half is movement, and the total is the same 4,000 J.*

### Steps
1. *Optional practice:* the small hill on the left goes up to 5 m. Try the same height with different loads.
2. Take the wheel of the **big winch** with **E**. Press **Up** until the cart's label reads **5 M**.
3. Press **Space**. The first gate opens.
4. You are still holding the winch. Press **Up** until the label reads **20 M**, then press **Space**. The second gate opens.
5. Go through the door marked YARD.

### Why it works
Lifting the cart stores energy in it. On the way down that energy turns into movement. A heavier cart stores more, but it also needs more to get moving, so the mass cancels out.

```text
mass × 10 × height = ½ × mass × speed × speed
speed × speed = 20 × height
From 5 m:  20 × 5  = 100, so 10 m/s
From 20 m: 20 × 20 = 400, so 20 m/s
```

### If you get stuck
**Twice the height doesn't give twice the speed.** From 10 m the cart reaches 14.1 m/s. Twice the speed needs *four* times the height.

---

## 8. The flywheel yard

**Goal:** turn two big wheels by throwing a ball at each. The first needs exactly 400 J, the second 800 J.

**Answer:** 2 kg at 20 m/s, then 4 kg at 20 m/s.

![A 2 kg ball at 20 metres per second giving a flywheel 400 joules](docs/judge-guide/flywheel.jpg)

*The ball hands over all its energy, and the wheel glows as it starts to run.*

### Steps
1. *Optional practice:* the small thrower on the left fires at 5 or 10 m/s. The board records every new try.
2. Hold the wheel of the **second thrower** with **E**. Press **Right** once for the **2 kg** ball, and **Up** until the label reads **20 M/S**. Press **Space**.
3. At the **third thrower**, press **Right** twice for the **4 kg** ball, and **Up** until it reads **20 M/S**. Press **Space**.
4. Go through the door on the right.

### Why it works
Movement energy counts the mass once and the speed twice.

```text
movement energy = ½ × mass × speed × speed
½ × 2 × 20 × 20 = 400 J
½ × 4 × 20 × 20 = 800 J
```

| Ball | 5 m/s | 10 m/s | 15 m/s | 20 m/s | 25 m/s | 30 m/s |
|---|---|---|---|---|---|---|
| 1 kg | 12.5 J | 50 J | 112.5 J | 200 J | 312.5 J | 450 J |
| 2 kg | 25 J | 100 J | 225 J | **400 J** | 625 J | 900 J |
| 4 kg | 50 J | 200 J | 450 J | **800 J** | 1,250 J | 1,800 J |

### If you get stuck
- **Too little:** the wheel turns a little and stops.
- **Too much:** its brake shuts.
- **The second wheel needs twice the energy.** Doubling the speed gives four times as much, so double the mass instead.

---

## 9. The spring lift

**Goal:** open two shutters in the post office. Each opens when a parcel lands in the tray at the top of its shaft.

**Answer:** press the spring 0.5 m for the 5 kg parcel, then 0.4 m for the 2 kg parcel.

![A 5 kg parcel in its tray 5 metres up, with a graph of the work done on the spring](docs/judge-guide/spring.jpg)

*The purple area on the left board is the work done on the spring. It becomes 250 J of height.*

### Steps
1. Take the **Spring Launcher** from the counter with **E**.
2. *Optional practice:* the first socket throws a 2 kg parcel. Press the spring twice as far, and compare the heights.
3. At the **first shaft**, hold the wheel with **E**. Press **Up** until the label reads **0.5 M**, then press **Space**. The shutter opens.
4. At the **second shaft**, press **Up** until the label reads **0.4 M**, then press **Space**.
5. Go through the door on the right.

### Why it works
Pushing something along does work, and work moves energy. The spring pushes back harder the further it goes: 2,000 N for each metre. So the sum uses the *average* force, which is half of the last one.

```text
work = average force × distance        energy needed = mass × 10 × height
500 N × 0.5 m = 250 J                  5 × 10 × 5 = 250 J
400 N × 0.4 m = 160 J                  2 × 10 × 8 = 160 J
```

The second parcel goes higher with a *smaller* press, because it is much lighter.

### If you get stuck
- **The parcel stops below the tray:** press further.
- **The parcel hits the roof:** press less.
- A press of twice the distance stores four times the energy.

---

## 10. The rough track

**Goal:** fill two receivers in the energy centre. Each takes exactly 300 J, at the end of an icy, rough track.

**Answer:** start the cart at 10 m for the first receiver, and at 12 m for the second.

![The cart arriving with 300 joules of movement left and 200 joules of heat in the glowing rail](docs/judge-guide/track.jpg)

*The cart started with 500 J. The rail glows with 200 J of heat, and the receiver gets the other 300 J.*

### Steps
1. *Optional practice:* on the left track, the stop can stand at 5, 10 or 15 m. Three times the distance makes three times the heat.
2. Hold the wheel of the **big winch** with **E**. Press **Up** until the label reads **10 M**, then press **Space**. The first receiver fills and swings out of the way.
3. You are still holding the winch. Press **Up** until the label reads **12 M**, then press **Space**. The gate opens.
4. Go through the door marked CORE.

### Why it works
Energy never disappears. Friction pushes back with 10 N, so each metre of track turns 10 J of movement into heat.

```text
The cart is 5 kg, so each metre of hill gives 5 × 10 = 50 J.
First receiver:  10 m × 50 = 500 J,  20 m × 10 N = 200 J of heat,  500 − 200 = 300 J
Second receiver: 12 m × 50 = 600 J,  30 m × 10 N = 300 J of heat,  600 − 300 = 300 J
```

### If you get stuck
- **The cart stops on the way:** the track has all its energy as heat. Start higher.
- **The receiver throws it back:** NOVA says how much arrived. Each metre of hill changes it by 50 J.

---

## 11. Restart the Energy Core

**Goal:** deliver exactly 250 J to the core. This machine joins everything together: a hill, the Spring Launcher and a rough track.

**Answer:** start at 4 m, with the spring pressed 0.5 m.

![The Energy Core running, with the lights of the whole city on outside the window](docs/judge-guide/core.jpg)

*The core is running, and the city has its lights back.*

### Steps
1. Hold the winch with **E**. Press **Up** until the cart's label reads **4 M**.
2. Press **Right** until the FORCE × DISTANCE board reads **500 N × 0.5 M = 250 J**.
3. Press **Space**, and watch the window.
4. Something opens by itself. Look in the **desk drawer** on the right with **E**. The chapter ending follows.

### Why it works
Add the energy going in, then take away what turns to heat on the way.

```text
Hill:   5 × 10 × 4   = 200 J
Spring: 500 N × 0.5 m = 250 J
Heat:   20 m × 10 N   = 200 J
200 + 250 − 200 = 250 J
```

The track takes 200 J every time, so 450 J must go in. This is the only setting that gives it exactly.

---

# Chapter 3: The Last Signal

After the Chapter 2 ending, a storm shutter opens on the far right. It leads to **the Rim**, a walkway beside the Genesis Engine. There is no puzzle here, so look around and walk to the door at the far end.

![The Rim at night, with slow lightning behind a pylon](docs/judge-guide/rim.jpg)

*The big screens show you half a second late.*

White pulses run along every cable that carries current. A dark cable carries none. Lightning can be softened or turned off under **Settings**, then **Flashes**.

The whole chapter uses one rule:

```text
current = voltage ÷ resistance          amps (A) = volts (V) ÷ ohms (Ω)
```

---

## 12. The broken line

**Goal:** light the Signal Tower. Three of its cables have a loose end.

**Answer:** join all three, so the wire makes one complete loop through every lamp and back to the supply.

![All the tower's lamps lit, with pulses running along every cable](docs/judge-guide/tower.jpg)

*The loop is complete, so every lamp lights at the same moment.*

### Steps
1. Pick up the loose cable left of the supply with **E**.
2. Jump to the first lamp's ledge on the right, and press **E** to join it. The lamps stay dark.
3. Keep climbing to the right. Pick up the cable beside the second lamp.
4. Climb the higher ledges back to the left, and join the cable to **the beacon** at the top.
5. Go back down to the lamp on the far right and pick up its cable.
6. Drop to the floor, carry the cable left, and join it to **the supply**. Every lamp lights.
7. Look in **Suri's bag** near the door on the right to find the Multimeter, then go through the door.

### Why it works
Current has to leave the supply, pass through everything, and come all the way back. One gap anywhere stops it everywhere, even in lamps that come before the gap.

### If you get stuck
- **Still dark:** a cable end with nothing on it is a gap. The free posts glow.
- **"The supply has switched itself off":** the cable goes straight home without passing a lamp. Move it to a lamp.
- **Lit, but NOVA says some lamps are missing:** the loop skips them. Take a cable off and join it further along.

---

## 13. The dark door

**Goal:** slide back two bolts. The first moves at exactly 2 A and the second at 1 A.

**Answer:** 6 Ω for the first bolt, 12 Ω for the second.

![The door's coil at 6 ohms on 12 volts, with the first bolt moving at 2 amps](docs/judge-guide/door.jpg)

*The board shows a wrong try, then the right one: 12 V, 6 Ω, 2 A.*

### Steps
1. *Optional practice:* at Suri's bench on the left, **Left** and **Right** change the ohms, **Up** and **Down** change the volts, and **Space** closes the switch. Each new test goes on the board.
2. Take the wheel at the **door** with **E**. Press **Right** until the coil reads **6 Ω**, then press **Space**.
3. Press **E** to hold the wheel again. Press **Right** until it reads **12 Ω**, then press **Space**. The door opens.

### Why it works
Voltage is the push, resistance holds back, and current is what gets through. This is Ohm's Law.

```text
12 V ÷ 6 Ω  = 2 A
12 V ÷ 12 Ω = 1 A
```

The bench only reaches 6 V, where 3 Ω gives 2 A. Copying that number to the door gives 4 A, because the door has twice the voltage. Players need the rule, not the number.

---

## 14. The burning fuse

**Goal:** lower two spans of a bridge. Each motor needs 3 A, and each fuse melts above 3 A.

**Answer:** 4 Ω on the first span, 8 Ω on the second.

![The first span coming down, with the motor taking 3 amps through a glowing fuse](docs/judge-guide/storm.jpg)

*3 A is just enough for the motor, and just safe for the fuse.*

### Steps
1. Take the first span's wheel with **E**. Press **Left** until the coil reads **4 Ω**, then press **Space**. The span comes down.
2. Cross it. A storm raises the second supply to **24 V**.
3. Take the second wheel, press **Left** until it reads **8 Ω**, then press **Space**.
4. Cross, and go through the door on the right.

### Why it works
Less resistance lets more current through, and too much current makes a wire hot. A fuse is a thin wire that melts first, to protect everything else.

```text
12 V ÷ 4 Ω = 3 A
24 V ÷ 8 Ω = 3 A        24 V ÷ 4 Ω = 6 A, which melts the fuse
```

### If you get stuck
- **The fuse melts:** take a new one from the box with **E**, and fit it where the old one was. They never run out.
- **The motor stays still:** the current is under 3 A. Use fewer ohms.

---

## 15. One path

**Goal:** a model of the city has two lamps on one path. They need 2 A from 12 V. The harbour lamp is 2 Ω, and the hospital lamp is missing.

**Answer:** the 4 Ω lamp. Then take either lamp out and watch the other one.

![Two lamps lit on one path through a model of the city](docs/judge-guide/one-path.jpg)

*One path: the same current goes through the harbour lamp, then the hospital lamp.*

### Steps
1. Take the **4 Ω** lamp from the rack with **E**.
2. Fit it above the hospital with **E**. Both lamps light.
3. Take the harbour lamp out with **E**. Both go dark, and the puzzle is solved.
4. Press **E** to put the lamp back.

### Why it works
On one path the resistances add up, and the same current goes through everything.

```text
Resistance needed: 12 V ÷ 2 A = 6 Ω
Hospital lamp:     6 Ω − 2 Ω = 4 Ω
```

*Optional:* move the Multimeter with **E**. It reads the same current before, between and after the lamps, and the voltage across each lamp: 4 V and 8 V, which add up to 12 V.

---

## 16. Two paths

**Goal:** wire a second model so that one lamp can fail without the other. Then tell the supply how much current to have ready.

**Answer:** a path of its own for each lamp, and the supply set to 6 A.

![Suri's model with two separate paths and the supply set to 6 amps](docs/judge-guide/two-paths.jpg)

*Each lamp has its own way there and back, so each one feels all 12 volts.*

### Steps
1. Walk right to **Suri's city**. Take the cable off the **hospital lamp** with **E**, carry it left and join it to **the supply**. The harbour lamp now has its own path.
2. Pick up the loose cable beside the supply, carry it right and join it to the **hospital lamp**.
3. Go back to the supply and take its wheel with **E**. Press **Up** until it reads **6 A**, then press **Space**. Both lamps light.
4. Take the harbour lamp out with **E**. The hospital stays lit.
5. Press **E** to put the lamp back, then go through the door on the right. Doors don't open while you are carrying something.

### Why it works
Each path gets the full voltage, and the supply has to give both currents at once.

```text
Harbour lamp:  12 V ÷ 6 Ω = 2 A
Hospital lamp: 12 V ÷ 3 Ω = 4 A
Supply:        2 + 4 = 6 A
```

Adding the ohms, 6 + 3 = 9, is the common mistake. That only works on one path.

---

## 17. Open the Engine

**Goal:** three machines, one from each chapter: ride a lift, throw the main switch, and light three cores.

**Answer:** 3,300 N, then 0.6 m, then 6 Ω, 3 Ω and 4 Ω with the supply at 9 A.

![The three cores lit, each fed by its own coil](docs/judge-guide/engine.jpg)

*Gravity takes 2 A, Energy 4 A and Electric 3 A. Adding a core never dims the others.*

### Steps
1. Take the **lift's wheel** with **E**. Press **Right** until it reads **3,300 N**, then press **E** to let go. Step into the cage and pull the lever with **E**.
2. At the top, take the **main switch** with **E**. Press **Up** until the spring reads **0.6 M**, then press **Space**. The bar flies up and locks.
3. At each core, take the coil's wheel with **E**, press **Left** to set it, and press **Space**:
   - **Gravity**, 2 A: **6 Ω**
   - **Energy**, 4 A: **3 Ω**
   - **Electric**, 3 A: **4 Ω**
4. Go back to the supply, left of the cores. Take it with **E**, press **Up** until it reads **9 A**, then press **Space**.

### Why it works
```text
Lift:   300 kg × 10 = 3,000 N to hold it, and 300 × 1 = 300 N more to speed up: 3,300 N
Spring: the bar needs 6 kg × 10 × 6 m = 360 J
        average force × distance = 600 N × 0.6 m = 360 J
Cores:  12 V ÷ 6 Ω = 2 A,  12 V ÷ 3 Ω = 4 A,  12 V ÷ 4 Ω = 3 A
Supply: 2 + 4 + 3 = 9 A
```

### If you get stuck
- **The lift stops too low or hits the roof:** its brake is gentler than the one in Chapter 1, so it needs a start of 1 m/s², not 2.
- **The bar falls back:** 0.5 m stores only 250 J.

### The ending
When the Engine starts, the story gives its answer, so it isn't written here. Then two switches on the right choose the ending. **Hold E for two seconds** on either one. Letting go early changes nothing.

Neither ending is marked as good or bad. The game saves just before the switches, so choose **Continue** on the main menu to see the other one. Each is a short scene that you can walk around in.

---

## Things worth finding

- **Seven old radios,** one in each room of Chapter 1. Each tells one day of the disaster, and together they fill a Journal page called "The seven days".
- **Six chalk drawings,** one in each room of Chapter 2, by a girl called Lucia. They have their own Journal page too.
- **Six scraps of an old recording,** one in each room of Chapter 3 before the endings. Look for a tape machine.
- **Echoes:** glowing figures from the past. Dr Cole in Chapter 1, Tomas Reyes in Chapter 2 and Suri in Chapter 3.
- **The energy centre's cat.** It turns up where the track is warm.
- **The Journal (J).** Each solved puzzle adds a page with the idea, the formula and an example.
- **Things to look at.** Press **E** beside signs, animals and odd objects.
