# Pseudocode: how the moving parts of the lake palace work

Language-agnostic steps that explain the logic. This is not the source code and is not copied from
it. Each part matches a prompt in [prompts.md](prompts.md).

**Conventions:** `dt` is the time since the last frame. `u` is the rail: −1 to 0 is the opening, then
one unit per chapter. `→` means "leads to". `#` starts a note on why.

## Contents

1. [Scroll to rail](#1-scroll-to-rail)
2. [Chapters that arrive ready](#2-chapters-that-arrive-ready)
3. [One fixed pool of lights](#3-one-fixed-pool-of-lights)
4. [Sharpness that steps down and back up](#4-sharpness-that-steps-down-and-back-up)
5. [The hour from the scroll](#5-the-hour-from-the-scroll)
6. [Gold names that write themselves](#6-gold-names-that-write-themselves)
7. [The lake mirror and the wake](#7-the-lake-mirror-and-the-wake)
8. [Petals, kites and birds on the GPU](#8-petals-kites-and-birds-on-the-gpu)
9. [The toran and the doors](#9-the-toran-and-the-doors)
10. [Walking from chapter to chapter](#10-walking-from-chapter-to-chapter)
11. [Henna that spreads](#11-henna-that-spreads)
12. [A thousand mirrors from one candle](#12-a-thousand-mirrors-from-one-candle)
13. [Embers that write the date](#13-embers-that-write-the-date)
14. [Cards that stand in their arches](#14-cards-that-stand-in-their-arches)
15. [The turntable](#15-the-turntable)
16. [Serving the thali](#16-serving-the-thali)
17. [Tying the kalava](#17-tying-the-kalava)
18. [Petals and the shared counter](#18-petals-and-the-shared-counter)
19. [Fireworks and floating lamps](#19-fireworks-and-floating-lamps)
20. [Nobody gets stuck](#20-nobody-gets-stuck)

---

## 1. Scroll to rail

```text
ON RESIZE: measure where each chapter's section starts, how long it stays pinned, where it ends
u = −1 + scroll / first start, while still above the first chapter        # the opening
IN chapter i: pinned part → u from i to i + 0.9 ; hand-over part → i + 0.9 to i + 1
EVERY FRAME: smoothed u eases toward u ; camera, light, text and sound all read it
a link to a chapter = scroll to the place that gives its u                 # one number, no drift
```

---

## 2. Chapters that arrive ready

```text
WHEN u comes within a set distance of a chapter: mount it hidden and let its files load
    compile its shaders one at a time, a few milliseconds per frame, with the real lights in place
    upload its textures a few per frame ; draw each mesh once off screen    # first real look costs nothing
WHEN u is well past it: unmount it and free what it built on the GPU       # phones sooner: memory
after a texture is on the GPU: drop its decoded copy in normal memory
```

---

## 3. One fixed pool of lights

```text
ONCE: create the pool: one shadowed sun, one shadowed spot, a few plain spots and points
every lamp a chapter declares becomes a hidden source the renderer does not count
EVERY FRAME: rank the sources by brightness and distance to the camera
    copy the best ones into the pool ; the rest of the pool stays at zero
# the number of lights is baked into every shader: a changing count recompiled everything mid-scroll
```

---

## 4. Sharpness that steps down and back up

```text
EVERY 2.5 SECONDS: take the median frame time of the window            # one hitch cannot trigger it
IF two windows in a row are slow → one level down: lighter effects, then fewer pixels, cheaper water
IF three windows in a row are comfortably fast → one level up again
space the changes out, and never go below 1.5 pixels per CSS pixel on a phone
a device with no real graphics chip starts low and stays there
```

---

## 5. The hour from the scroll

```text
a table of (u, hour) pairs: dawn at the opening, morning at the gate, golden hour at the reply, night
hour = smooth blend between the two pairs around u                      # never a step
sun direction = a real arc from the hour ; sun height picks sky, light, fog, water and lamp colours
the hour moves fastest where the sky is hidden: corridors, the passage, the stair
each chapter adds a light "key" that blends in and out across its joins
```

---

## 6. Gold names that write themselves

```text
ONCE: cut the names from the page's own fonts, extrude with a bevel, fit them between the lines above and below
EVERY FRAME on the opening: reveal = time since start, part by part: Aarav, &, Meera, left to right
    a thin gold rim burns on the writing edge ; later a band of light sweeps across, then now and then
WHEN the guest begins: the names rise and dissolve into gold dust from the same kind of edge
the names are never drawn into the lake's mirror                         # no reversed "Meera" in the water
```

---

## 7. The lake mirror and the wake

```text
EVERY FRAME: mirror the camera in the water plane ; draw the scene from there, smaller, into a picture
    clip everything below the water out of that picture
WATER PIXEL: the mirror picture, shifted by the waves ; mix with the lake's colour by the viewing angle
    add the sun's glitter path ; the wake = V-shaped arms and cross waves behind the boat's position
the boat and the camera read ONE pose: course, swell, pitch and roll at this moment   # the guest feels each swell
```

---

## 8. Petals, kites and birds on the GPU

```text
ONCE: one draw per kind ; each instance gets a seed, a start and its own speeds
PER INSTANCE, in the vertex shader: position = start + wind × time + flutter, wrapped in a box round the camera
    fade near the box's edges and right at the lens                     # no popping, nothing hits the camera
"Begin" and the palace appearing each throw a gust → petals fly up and out, then settle
egrets: IF the boat is within reach → take off, run across the water, climb and glide away
```

---

## 9. The toran and the doors

```text
EACH STRAND: a chain of points ; EVERY STEP: move by its last motion + gravity + wind, then keep the gaps
WHEN tapped: push every point sideways ; throw hundreds of petals that fall and stay on the steps
doors open = the larger of: the tap's timer, the scroll through the chapter ; heavy, they follow with lag
light through the doors: soft slices across the doorway, as wide as the gap between the leaves
fade the slices as the camera walks into them                            # no wall of haze
```

---

## 10. Walking from chapter to chapter

```text
EACH JOIN: eye-height waypoints from the last pose of one chapter to the first pose of the next
path = a smooth curve through them, travelled by distance, not by curve parameter
the join's width on the rail = its length ÷ a fixed metres per unit    # every scroll covers the same ground
speed: set off gently, walk steadily, slow to a stop
head: look a few metres ahead along the path, blended from the old view into the new one
```

---

## 11. Henna that spreads

```text
ONCE: paint the design in code into a picture: lines, the order to draw them, the hidden initials
reveal mask: scroll → reveal every part whose order is below the progress
    a finger or cone on the palm → paint the mask there at once
HAND PIXEL: where the mask arrived, grow the line from a hairline with an inky, uneven edge
    age it: wet, dark and raised for a few seconds, then a dry orange-brown stain
IF a stroke passes the heart of a mandala → that initial is found and glints
```

---

## 12. A thousand mirrors from one candle

```text
wall and vault are plain surfaces ; the shader lays a grid of rosettes, stars and mirror chips on them
PER MIRROR PIECE: its own small tilt, or a dome for the round ones → its own normal
    the candle and lamps are real lights → each piece flashes when its normal catches one
    # no reflections per tile: just a slightly different normal per piece
pieces smaller than a few pixels fade into an even sheen                 # no flicker far away
the candle: held at the guest's right, follows the pointer or the tilt
```

---

## 13. Embers that write the date

```text
ONCE: draw the date as text on a hidden canvas → sample points inside the letters
split the points into five groups, one per great diya
WHEN diya i is lit: its embers rise out of the flame in a curl, then settle on their points
settled embers shimmer a little ; the matching word on the page appears
WHEN all five are lit: "Save the date"
```

---

## 14. Cards that stand in their arches

```text
EVERY FRAME, in 3D: project the foot of each arch onto the screen → x, y and size, with a time stamp
EVERY FRAME, on the page: IF the screen is wide and the stamp is fresh → stand each card on its arch
    one card width for all five, from the spacing of the arches
ELSE: an even row ; on phones, the card nearest the middle of the swipe row is the chosen one
chosen card → its arch's lantern and silk glow, the mood light takes its colour
```

---

## 15. The turntable

```text
yaw = start angle + scroll × a slow turn + the guest's own turn
WHILE dragging: own turn follows the finger ; velocity = a smoothed rate of change
ON RELEASE: IF the finger stopped first → velocity 0 ; ELSE keep a capped flick
EVERY FRAME: own turn += velocity × dt ; velocity fades ; the model eases toward yaw
horizontal drags turn it, vertical swipes still scroll the page
```

---

## 16. Serving the thali

```text
served = 0 ; each button press or tap on the scene → served + 1 and stamp the time of that dish
EVERY FRAME, FOR each served dish: age = now − its stamp
    solids drop in from above and land with a small bounce ; gravies rise to the brim
    steam: strong when the dish lands, settling to a gentle rise          # the food stays hot
"Clear the thali": served = 0 and the stamps reset → the thali is empty again
```

---

## 17. Tying the kalava

```text
the thread is one tube along a path: a hanging tail, four turns round the pillar, the knot
WHILE the button is held: target = 1 ; ELSE before the knot: target = 0     # let go and it slips back
EVERY FRAME: tie moves toward target at a set speed ; draw the tube only up to tie
    the first nine tenths are the turns, the last tenth swells into the knot
WHEN tie reaches 1: check the form, send the reply, launch the guest's lamp to the lake
```

---

## 18. Petals and the shared counter

```text
TAP: the point a little in front of the camera → a burst of petals with speed, spin and birth time
PER PETAL, in the vertex shader: air drag toward a slow fall, wind, flutter, then flat on the floor
counter on screen += 1 at once ; pending += 1
IF no batch is waiting: send pending to the server after about a second, then show the server's total
a written blessing → its own diya lights on the parapet and its card joins the wall
```

---

## 19. Fireworks and floating lamps

```text
lamps = the family's + one per guest who replied (from the server, up to a limit) + the guest's own
EACH LAMP: a lane, a speed, a phase ; it drifts out toward the palace, fades far away, then loops
"Release your lamp" → the guest's lamp sets off straight out from the camera
EVERY 0.6 TO 1.4 SECONDS: a burst over the palace: sparks fly out, fall and fade
the lake's mirror draws them again in the water
```

---

## 20. Nobody gets stuck

```text
FOR each thing the guest can do (open the gate, trace, light, serve): a scroll point that does it too
    IF the guest has not done it by that point → do it for them
every tap target also works by keyboard ; every hover has a tap
WHEN reduced motion is asked: the camera follows the scroll at once, with no sway and no long glides
IF loading stalls: start the journey anyway after a safety time
```
