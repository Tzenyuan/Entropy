# Judge's guide to ENTROPY

This guide takes you through Chapter 1 from start to end. For each puzzle it gives the answer, the steps and the physics behind it. **It contains every solution**, so try a puzzle first if you'd like the surprise.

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
5. Do nothing for a moment. The clamps catch the platform, and the chapter ending plays.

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

## Things worth finding

- **Seven old radios,** one in each room. Each tells one day of the disaster, and together they fill a Journal page called "The seven days".
- **Dr Cole,** a glowing figure in three of the rooms.
- **The Journal (J).** Each solved puzzle adds a page with the idea, the formula and an example.
- **Things to look at.** Press **E** beside signs, animals and odd objects.

Chapters 2 and 3 are planned but not built yet, so the game ends after Chapter 1.
