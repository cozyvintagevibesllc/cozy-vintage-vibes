# Pseudocode: how the moving parts of Dhamtari Roadways work

Language-agnostic steps that explain the logic. This is not the source code and is not copied from
it. Each part matches a prompt in [prompts.md](prompts.md).

**Conventions:** `dt` is the time since the last frame. `→` means "leads to". `#` starts a note on
why. "Ease" means a value glides to its target instead of jumping. A "stage" is the one step of
the booking the visitor is in: loading, showroom, entering, cabin, seat, checkout, paying, ticket.

## Contents

1. [Seat map from a seed](#1-seat-map-from-a-seed)
2. [The logo drives in](#2-the-logo-drives-in)
3. [Warm up before the first frame](#3-warm-up-before-the-first-frame)
4. [Calibrate on real frames](#4-calibrate-on-real-frames)
5. [Remember the level](#5-remember-the-level)
6. [The logo flies to the navbar](#6-the-logo-flies-to-the-navbar)
7. [Handing over to the navbar](#7-handing-over-to-the-navbar)
8. [Shadows only when something moves](#8-shadows-only-when-something-moves)
9. [One coach model, five coaches](#9-one-coach-model-five-coaches)
10. [Paint the livery in the shader](#10-paint-the-livery-in-the-shader)
11. [Seat colours without new draws](#11-seat-colours-without-new-draws)
12. [Swipe: roll out, roll in](#12-swipe-roll-out-roll-in)
13. [Letters rise and sink](#13-letters-rise-and-sink)
14. [Keep the coach in the free strip](#14-keep-the-coach-in-the-free-strip)
15. [Walk in through the door](#15-walk-in-through-the-door)
16. [Look, walk and cut away the roof](#16-look-walk-and-cut-away-the-roof)
17. [Into the seat along the aisle](#17-into-the-seat-along-the-aisle)
18. [Fares and the bill](#18-fares-and-the-bill)
19. [Pay, drive off, ticket](#19-pay-drive-off-ticket)
20. [After landing: only step down](#20-after-landing-only-step-down)

---

## 1. Seat map from a seed

```text
seed = route + date ; random = a small seeded generator, started from a hash of coach + seed
FOR each place in the coach's layout (rows of recliners, or berths on two decks):
    booked = random() < a chance, a little higher for window places    # windows sell first
the same coach, route and date always give the same map ; keep it in a cache under that key
a new route or date only recolours the places, it never rebuilds the coach
```

---

## 2. The logo drives in

```text
the base style IS the finished logo ; each animation starts from its "before" state
drive (coach AND name, same curve): far left → a touch past its spot → back → still
blur: a blurred copy of each part rides along, strong while fast, gone before it stops
as it stops: the coach's nose dips on the suspension and settles → lamps ignite
then nothing moves until the flight          # a still logo can't show a hitch behind the white
reduced motion → no animation → the finished logo is simply there
```

---

## 3. Warm up before the first frame

```text
WHEN the showroom is added behind the white:
    wait a moment, so every coach, letter and light is in the scene
    compile all shaders at once, aimed at the same half-float target the effects draw into
    # a shader depends on where it draws: the wrong target means frame one recompiles them all
THEN let the 3D loop run ; until then it draws nothing
AFTER the logo lands: warm the coaches not on show the same way, in idle-time slices, nearest first
```

---

## 4. Calibrate on real frames

```text
ladder = levels best first: full effects sharp, full effects less sharp, then fewer effects
REPEAT a few times at most, within a deadline:
    wait until no frame has been slow for a short while        # uploads and compiles are done
    cost = trimmed average of the next frames ; stop early IF it is far over budget
    IF cost fits 60 fps → done ; ELSE step down, skipping levels whose pixel count is still too many
```

---

## 5. Remember the level

```text
key = graphics chip name + screen size + pixel ratio + the device's top tier
save { the ladder itself, the step chosen } under that key
NEXT VISIT: IF the saved ladder equals today's ladder → start at the saved step
    the check then usually confirms it with one measurement         # no walk down the ladder
IF storage is blocked or the ladder has changed → treat it as a first visit
```

---

## 6. The logo flies to the navbar

```text
FOR each layer (the mark, word one, word two):
    from = its centre on screen now ; to = where that part sits in the navbar's logo
    path = rise first, then glide across, with a small dip at take-off ; scale to the navbar size
    the words leave a beat after the mark        # the one-line name splits into two lines on the way
play each path as a transform-only animation    # the compositor runs it even if the page is busy
```

---

## 7. Handing over to the navbar

```text
WHEN the quality check is done: start fading the white at once   # never fly over a white page
    blend the logo's colours from the white-page set to the navbar set
a moment later, with the site mostly visible: fly (part 6) ; the 3D keeps drawing behind it
WHEN it lands: show the navbar's own logo in the same spot, remove the loader
no navbar target, or reduced motion → no flight: the white goes, the navbar logo appears
```

---

## 8. Shadows only when something moves

```text
the sun's shadow map is the most expensive pass, so it is never updated by itself
EVERY FRAME: busy = a coach rolls OR any tween runs OR the stage just changed
    keep the shadow area centred near the camera, snapped to a grid   # so the shadow never swims
    IF busy OR the area moved → redraw it ; ELSE redraw only every eighth frame
on the lower levels, a rolling coach's shadow is redrawn every second frame
```

---

## 9. One coach model, five coaches

```text
turn the model so nose and door face fixed ways ; stand it on the ground, centred
measure length, floor, ceiling, door opening and every wheel → write them into the coach's data
the seat map and every camera path are built from those numbers   # they fit the real shell
sleeper coach: remove the stock cabin ; every point above the window sill moves up
    (one band is stretched, the roof above it is shifted) → room for two decks of berths
```

---

## 10. Paint the livery in the shader

```text
BEFORE: store each body point's position in coach space on the point   # fixed while it rolls
PER PIXEL: t = how far along the coach ; edge height = skirt + rise × (1 − t)²
    below the edge → livery colour ; a thin band just above it → pinstripe in the accent
    on each flank, inside a box → the name picture: operator, divider, coach name
    soften every edge by one pixel's width        # razor sharp, however coarse the body mesh is
```

---

## 11. Seat colours without new draws

```text
each seat part (cushion, back, light strip, top-view tile) is ONE instanced mesh per coach
WHEN the selection, the hover, the route or the date changes → at most once per frame:
    FOR each place: state = booked, your pick, hovered or free → set that instance's colour
light strips glow brighter than white, so the bloom picks them up ; tiles stay just under it
    # flat tiles with crisp edges from above, glowing lights at eye level
```

---

## 12. Swipe: roll out, roll in

```text
IF a coach is still moving → ignore ; a drag counts past a set distance, a wheel after enough scroll
old coach: speed up and leave the view ; new coach: start off screen, glide in and slow down
    the two overlap a little, so the track is never empty for long
wheels: spin += distance moved ÷ wheel radius                        # they never slide
on arrival: tip the body a little and let it spring back       # it settles on its suspension
```

---

## 13. Letters rise and sink

```text
each letter turns about its bottom centre ; t = 0 sunk under the track, 1 standing
FOR letter i: k = t stretched, minus a small delay × i ; ease k out
    depth below ground = full × (1 − k) ; tipped back by (1 − k) ; shadow under it = k²
swipe: the old letters sink and tip, starting from the swipe's side ; the new ones rise just after
cut every letter at the ground plane, so nothing shows below the track
```

---

## 14. Keep the coach in the free strip

```text
free strip = from the bottom of the top bar to the top of the card    # measured on resize only
outline = boxes and tyre contacts of all five coaches as parked    # one shot for the whole fleet
project it from the resting camera → its top and bottom on screen
IF taller than the strip → widen the lens, up to a limit
IF the wheels sit behind the card → shift the picture up, without moving the camera
ease both in and out, and work them out only when the layout changes      # so it never jitters
```

---

## 15. Walk in through the door

```text
path = a few points: outside the door → in the doorway → up the steps → the aisle at eye height
look = a second set of points the eyes follow, with the same timing
raise both by how much higher the real coach's floor is
timeline: approach → the model's own door animation → step lights glow
    → follow the curve at an even pace, widening the lens → drag-to-look from the final view
```

---

## 16. Look, walk and cut away the roof

```text
walk: drag → turn and tilt (tilt limited) ; wheel, keys or slider → move along the aisle
the camera chases its target with easing, so steps and turns never jerk
top view: one clipping plane for every coach material ; lower it from above the roof
    to the chosen deck ; raise the camera until the whole coach fits the screen
on a tall phone the coach runs up the screen ; drag up and down to slide along it
leaving the coach or going to checkout: a short dip to black hides the cut
```

---

## 17. Into the seat along the aisle

```text
waypoints: where you are → in the aisle beside the seat → that place's eye height, still in the
    aisle → in through its open side → the passenger's view         # never through a wall
the eyes have their own waypoints with the same timing, so the gaze turns where the body turns
move along a smooth curve at an even speed ; the time grows with the distance, within limits
"Back to aisle" walks the same way out ; from the top view, drop in through the open roof
```

---

## 18. Fares and the bill

```text
fare = base price × the route's factor, rounded to ten, minus one        # prices end in 9
add-ons: insurance and dinner per passenger, free cancellation once per booking
GST = 5% of the base fare ; a fixed fee when at least one seat is picked
total = base + add-ons + GST + fee ; every figure rolls to its new value
check only the fields that were typed in ; blank ones are fine               # it is a demo
```

---

## 19. Pay, drive off, ticket

```text
"Pay securely" → a PNR made of letters and digits that cannot be mixed up (no O, 0, I or 1)
three steps tick off at set moments, then the ticket stage begins
the camera eases back as the coach speeds away ; the ticket waits until it has pulled away
QR code from the PNR, coach, route and seats ; the barcode's bars come from a hash of the PNR
calendar: write a small calendar file in the browser and download it ; nothing is sent
```

---

## 20. After landing: only step down

```text
after the logo has landed, keep watching the frame rate
IF it stays under a low mark for a while → one step down the ladder ; never back up
    # no quality pumping, no resizing back and forth while someone is using it
the marks sit higher on fast screens (over 90 Hz)
a slowdown is not saved: the next visit's check finds the right level again
```
