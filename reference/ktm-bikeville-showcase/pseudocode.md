# Pseudocode: how the moving parts work

Language-agnostic pseudocode for the systems behind KTM Bikeville. It explains the logic. It is not the site's source code and is not copied from it.

Conventions:
- `clamp01(x)` limits x to 0..1. `lerp(a, b, t)` is a + (b − a) · t.
- `smooth(a, b, x)` is the usual S-curve: 0 below a, 1 above b.
- `ease(rate)` is 1 − e^(−rate · dt). Moving a value by that share of the gap each frame looks the same at 60 and at 120 frames a second.
- `screen` is one viewport height. `dt` is the time since the last frame in seconds, never more than 0.05.

## Contents

1. One clock and smooth scroll
2. Sleeping sections
3. When things make their entrance
4. Headline letters
5. Preloader
6. Header
7. Film that plays with the scroll
8. Panning a film on narrow screens
9. Bikes: a flat photo with depth
10. Bikes: how they ride in
11. Fitting the line-up on upright screens
12. Showroom, frame by frame
13. Lighting looks
14. Repainting a photo
15. Opening a bike from anywhere
16. The gallery corridor
17. The gallery walk
18. Offers band
19. Leaning doors
20. Reel wheel
21. Reel viewer gestures
22. Footer ride-in
23. Cart store
24. Adaptive sharpness
25. Building 3D scenes without stutter

---

## 1. One clock and smooth scroll

```text
ON START:
    IF visitor prefers reduced motion: use the browser's own scrolling, stop here
    scroller = SmoothScroll(lerp 0.11)          # touch keeps its own momentum
    IF preloader is showing: scroller.stop()
    EVERY FRAME (animation library's ticker): scroller.advance(now)
    ticker.lagSmoothing = OFF
    scroller.onScroll -> scrollTriggers.update()

scrollTo(target, duration = 1.4):
    use the scroller if it runs, otherwise the browser's smooth scroll
```

## 2. Sleeping sections

```text
WATCH every section and the footer, margin 10%:
    in view  -> remove mark "asleep"
    out      -> set mark "asleep"

STYLE RULE: every decorative loop inside an "asleep" section is paused.
```

## 3. When things make their entrance

```text
watchCue(element, play):
    host  = nearest parent that switches on and off (hero message, caption, panel), or none
    due   = host is none OR host is on
    seen  = false

    check():
        IF NOT due OR NOT seen OR preloader is showing: return
        due = false
        IF host is none: stop watching            # once is enough
        play()

    WHEN host switches on:        due = true ; check()
    WHEN host switches off:       due = false
    WHEN element enters the view: seen = true ; check()
    WHEN preloader leaves:        check()

Text is only hidden by script. Without script it is simply there.
```

## 4. Headline letters

The word keeps its size. What one letter gains, its neighbours give up.

```text
MEASURE once per headline (and again when its size changes):
    for each letter: narrow = width at 50%, wide = width at 125%, even = width at rest
    lock each word's width

THE LAST WORD AT REST:
    letter i of n gets width  50% + 75% * (i / last) ^ 1.5       # pulls away, narrow to wide

EVERY FRAME, for headlines on screen:
    IF page scrolled within the last 120 ms AND nothing is moving yet: skip
    for each letter:
        a = bell( distance to cursor, reach about 1.15 letter heights )
        b = bell( distance to the running sweep )                 # crosses in 1.15 s
        goal = max(a, b)
        open += (goal - open) * ease( goal > open ? 15 : 4.5 )    # opens fast, lets go slowly
    for each word:
        grow = sum of  open * (wide - even)
        room = sum of  (1 - open) * (even - narrow)
        give = min(1, room / grow)      # how much of the growth fits
        take = min(1, grow / room)      # how much the others must shrink
        letter change = open * give * (wide - even) - (1 - open) * take * (even - narrow)
        turn the change into a font width, round to half a percent, write only if it differs
    letter colour and lean follow "open"

READ all boxes first, then WRITE all letters: several headlines cost one layout.
ON TOUCH: none of this runs. Words rise as a whole.
```

## 5. Preloader

```text
ON LOAD:
    lock scrolling ; play the logo film at normal speed
    IN THE BACKGROUND: for each section below the hero
        wait for an idle moment ; let the browser lay that section out
    then refresh scroll positions

finish() runs once, at whichever comes first:
    film ended
    1.4 s passed and the film is still not running
    3.2 s passed

finish(): fade out 0.6 s ; unlock scrolling ; entrances may play ; remove the preloader
```

## 6. Header

```text
MEASURE only when the page changes size: page length, top of every section

ON SCROLL (at most once per frame):
    compact = y > 24
    hidden  = going down AND y > 320 AND no menu open AND no menu click in the last 1.7 s
    progress line = y / page length
    current = last section whose top is above 45% of the screen height
              (at the very bottom of the page: always the last link)

WHEN current changes: slide the dark pill to the link's measured position and width
WHEN cursor enters a link: slide the light pill there
BIKES PANEL: opens on hover or with its arrow button ; closes 160 ms after the cursor leaves
```

## 7. Film that plays with the scroll

```text
FILM = list of numbered pictures (300 on laptops, 150 on phones and tablets)

LOAD ORDER:
    every 16th picture, then every 8th, 4th, 2nd, all      # on a saving or slow line stop at every 4th
    4 downloads at a time
    IF the film is far off screen: hold everything finer than every 8th
    keep the files compressed

PLAN (after every move and every download):
    wanted = 20 nearest downloaded pictures,
             those ahead in the direction of travel count as closer than those behind
    throw away decoded pictures that are not wanted
    decode the missing ones off the main thread, 3 at a time

setProgress(p):
    goal = p
    MOUSE: position = goal                                 # the page itself already glides
    TOUCH: every frame  position += (goal - position) * ease(13)
           but jump if the gap is more than a third of the film

DRAW:
    picture = nearest decoded picture to position          # never wait for the exact one
    draw it like "cover" ; pixel ratio at most 1.5

WHEN the film is more than one screen away: drop the decoded pictures, pause the downloads
WHEN the screen changes shape: pick the film again (tall, small, full)
```

## 8. Panning a film on narrow screens

```text
PAN = list of (scroll progress, part of the picture to put in the middle)
      whole bike -> rear wheel -> along the loose parts -> front wheel -> whole bike

view(progress):
    width = enough to fill the height, but at most 2.6 screen widths    # any wider cuts the wheels off
    focus = value between the two nearest PAN entries, blended with an S-curve

IF the picture is lower than the screen:
    stretch its first line of pixels up to the top edge and its last line down to the bottom edge
    darken both towards the edges
```

## 9. Bikes: a flat photo with depth

```text
PER BIKE: photo with transparency
          map: surface direction in red + green, depth in blue
          rear tyre point, front tyre point, headlight point

SIZE: scale so that rear tyre to front tyre = 2 units for every bike
MESH: plane with 156 x 120 cells, origin half way between the tyres, on the ground

FOR EACH POINT:
    ray   = direction from the point to the resting camera
    point = point + ray * (depth - 0.45) * relief
    # seen from the resting camera nothing moves; from anywhere else near parts shift against far parts

FOR EACH PIXEL:
    normal = from the map
    colour = photo * ( ambient fill
                     + light bouncing up from the floor, for surfaces facing down
                     + key light, wrapped softly round into the shade )
    add a small highlight
    add the strip light: a narrow band that bends with the normal as it travels along the bike
    add the rim light: where the photo ends just above or beside this pixel
    roll very bright values off towards a limit, so orange stays orange

MOTION BLUR: while riding, average 11 samples along the bike, as wide as the speed asks for

MIRROR: the same mesh flipped at the line between the two tyres
    ripple sideways and blur, both growing with the distance from the tyres ; fade out with height

SHADOW: lay the silhouette on the floor, away from the light, starting exactly under the tyres
    softer the further it is from them
```

## 10. Bikes: how they ride in

```text
SPEED = 13 units/s ; BRAKING = 1.1 s ; GAP = 0.2 s

distanceLeft(t seconds before standing still):
    while braking:  SPEED * t^2 / (2 * BRAKING)
    before that:    SPEED * (t - BRAKING / 2)

PLAN: for each bike, from its slot to just outside the left edge of the frame
    stopTime = the time that distance takes
    stopTime = at least GAP later than the previous bike

AT TIME now:
    left  = stopTime - now
    place = slot - distanceLeft(left)                  # it also comes slightly forward on the way
    pitch = nose down while braking,
            then  -0.024 * e^(-5 * since) * cos(10 * since)      # rocks back and settles

TRIGGER: when the section is 0.3 screens from being pinned. From then on it runs on time, not on scroll.
RESET:   when the section has left below the screen, so the bikes ride in again next time.
```

## 11. Fitting the line-up on upright screens

```text
tip the view down ; place the bikes in two staggered columns
camera distance = near enough to fill the width

REPEAT up to 40 times:
    project every bike's top and every bike's name on to the screen
    IF highest top to lowest name fits between the heading and the bottom edge: stop
    step back 3%

shift the view so that the group sits in the middle of the free space
```

## 12. Showroom, frame by frame

```text
focus = 0: line-up ; focus = 1: configurator           # eased over 1.2 s in, 1 s out

EVERY FRAME:
    camera = blend(line-up pose, configurator pose, focus)
           + small sway from the cursor + sideways offset from dragging * focus
    room light = glide towards the chosen look (section 13)

    FOR EACH bike:
        position = its slot, or on its way in (section 10)
        hovered bike: rolls forward, headlight on ; the others: light down to half
        chosen bike: moves to the middle with focus
        other bikes: slide outwards with focus and fade

    numeral of the chosen bike:
        height = -(1 - focus) * its own height         # stands below the floor, then rises
        cut off everything below floor level
        its reflection comes from above and is cut off above floor level

    IF focus < 0.5:
        project every bike to a box on the screen
        move the real buttons with the names and prices on to those boxes

ONLY RUN while the section is on screen.
```

## 13. Lighting looks

```text
LOOK = one list of values:
    bike:    key colour, direction, level, softness ; fill ; bounce ; rim colour, level, side ; headlight ; beam
    room:    wall colours low, middle, high ; one soft spot (place and size) ; slat side ; rails
             floor pool ; cone of light ; wetness
    shadow:  direction and length per unit of height, level
    numeral: sky, ground, edge light, wash light, glow behind

EVERY FRAME: current look = current look + (chosen look - current look) * ease(5), value by value

wallColour(x, y) = mix(low, middle, high by height) + spot * bell(distance to the spot)
FLOOR PIXEL: follow the reflected ray to the wall, ask wallColour there,
             multiply by the glancing angle and by the wear of the concrete

HEADLIGHT BEAM (night): aim along the line the two tyres draw on the floor
    a patch of light on the ground ahead of the front wheel
    + a flat cone in the air, turned to face the camera, with dust noise
```

## 14. Repainting a photo

```text
PER PIXEL, in the photo's own colour space:
    brightest, darkest = largest and smallest of red, green, blue
    isOrange = red is the largest
               AND hue lies between red-orange and yellow-orange, with soft edges
               AND saturation is high AND it is not almost black
    shade    = brightest ^ 1.25
    painted  = new colour * shade, plus the photo's own white highlights
    colour   = mix(colour, painted, isOrange * finishAmount)

BIKES PHOTOGRAPHED IN WHITE OR BLUE also have a mask: panels, their shading, trim
    colour = mix(colour, panel colour * panel shading, panels * finishAmount)
    colour = mix(colour, trim colour * panel shading, trim * finishAmount)

CHANGING FINISH: glide colour and finishAmount with ease(6).
The photo's own finish has finishAmount 0, and the mask is not even read.
```

## 15. Opening a bike from anywhere

```text
openBike(id):                                   # header menu, gallery, doors, reel viewer, cart
    five orange slats grow across the screen, 0.05 s apart
    behind them: jump the page to the showroom
                 put all bikes in their places at once
                 open the configurator without its camera move
    the slats shrink away to the other side

close():
    panel out, camera back, lighting back to the line-up, scrolling on
    give the keyboard focus back to what opened it
```

## 16. The gallery corridor

```text
CENTRE LINE: s = metres walked, from -8 to 72
    heading(s) = 0.85 * sin(2 * PI * s / 48)          # radians ; held at its value after 60 m = straight
    add up small steps of 10 cm along the heading -> table of positions

at(s, side) = position on the line + side metres to the right of it

EVERYTHING is placed with it:
    walls 4 m to each side ; photos, cards and promises flat on a wall, turned to face in
    bikes on plinths 2.6 m to one side ; road in the middle
    a wall outside a bend is longer than the line, inside it is shorter:
        stretch(s, side) = 1 + turn(s) * side          # used for murals and for the curved lettering

FLOOR: draw the room upside down into a half-size picture, then use it as the reflection
BIKES ON PLINTHS: turn towards the visitor, but at most about 60 degrees from where they were set
```

## 17. The gallery walk

```text
ONCE, for every 10 cm from the start to the end:
    for each thing worth a glance:
        weight = bell( it is about 3 m ahead ) * its importance
    side  = step away from the wall being looked at
    look  = direction along the path, pulled towards the weighted middle of those things
    near the end: the weights fade out, so the walk ends square to the last wall
BLUR the three lists (turn, nod, side) with a wide Gaussian that keeps both ends in place

EVERY FRAME:
    target = start + (end - start) * clamp01(scroll progress / 0.9)
    walked = spring(walked -> target), critically damped, stiffness 7.5, at most 15 m/s
             # a jump of more than 12 m may go faster
    eye height 1.62 m ; turn, nod and side = look them up at "walked"
    lean a little into the bends
    add a small look-around from the cursor

ROOM PLATES: the current room is the last one whose door is less than 2.5 m ahead
CLICK on a plate: scroll to the progress where you stand at that door, 1.4 to 4 s by distance
```

## 18. Offers band

```text
the offers stand twice in a row, so the loop has no seam

EVERY FRAME while visible:
    v = scroll velocity
    IF |v| > 0.5: direction = sign(v)
    speed += ( direction * (70 + min(|v| * 26, 1500)) - speed ) * 0.08       # px per second
    x = wrap(x - speed * dt, width of one set)
    lean follows -v * 0.4, at most 16 degrees
```

## 19. Leaning doors

```text
row:    every door is skewed by -6 degrees, its content by +6, so the content stands straight
closed: 11.5% of the width ; open: takes all that is left
name:   each letter goes from narrow to the one width at which this name fills the door
bike:   two copies on top of each other: the two-ink print and the colour photo ; opening fades the print

TWO-INK PRINT: brightness of the photo -> ramp from ink to light orange, with a colour matrix

hover: start a 90 ms timer ; open when it runs out ; leaving cancels it
tap:   open at once
upright screens: doors stack ; height of open door = screen - 4 * (strip + gap)
```

## 20. Reel wheel

```text
12 cards on a ring (4 reels, 3 times) ; position = which card is in the middle, with decimals

place(card):
    o = shortest way round from position to card
    x      = sign(o) * 1.12 * |o| ^ 1.055          # in card widths
    depth  = -0.4 * |o| ^ 1.4
    turn   = sign(o) * min(|o| * 9, 45) degrees
    cards beyond the edge of the screen are not drawn

EVERY FRAME while visible:
    dragging:             position follows the finger
    settling:             position += (goal - position) * ease(7) ; when there, rest 2.5 s
    otherwise:            drift 0.13 cards a second
                          (0 while paused, under the cursor or with keyboard focus)

RELEASE: goal = nearest whole card to where the flick would carry it
VIDEOS:  only the middle card and one to each side play (phones: only the middle) ; sources load when needed
A click that ends a drag is swallowed.
```

## 21. Reel viewer gestures

```text
OPEN: move and scale the video from the clicked card's box to its place, 0.7 s

PRESS:   remember the spot ; after 220 ms without moving: "holding" -> pause
MOVE:    more than 10 px: not a hold any more
         mostly downwards: "pulling" -> the card follows the finger and shrinks a little
RELEASE:
    holding                  -> play on
    pulling, more than 110 px -> close ; less -> spring back
    sideways more than 45 px -> next or previous
    tap: left third previous, right third next, middle play or pause

SOUND: try with sound ; IF refused: mute, show it on the button, play again
One video element for all reels, so a permission once given stays.
"See it": close first, and only when the viewer is gone open the bike (section 15).
```

## 22. Footer ride-in

```text
WHEN 30% of the scene is visible, once:
    bike rides from outside the left edge to its place, 2 s, strong ease-out
    EVERY FRAME: uncover the headline up to the bike's back tyre
    at 0.95 s: dip 3 degrees round the front tyre ; at 1.35 s: spring back to 0
    side stand: folded while moving, down at 1.9 s
    button and text rise in from 0.7 s

REV (hover or focus on the main button, only after the arrival):
    on:  road marks run ; bike turns -14 degrees round the rear tyre, overshooting a little
    off: road slows to a stop ; bike falls back with a bounce ; side stand down

TOUCH: the ride is one browser animation and the headline rises by itself
```

## 23. Cart store

```text
STATE = { items: [], open: false }
add(bike, finish):  key = bike + finish ; IF key is not there yet: append
remove(key), open(), close(), toggle()
every change tells all listeners: header badge, configurator button, cart panel
```

## 24. Adaptive sharpness

```text
ratio = screen's pixel ratio, at most 1.75 (touch: 1.5)
floor = 0.85 (touch: 1.1)

EVERY FRAME with duration d (ignore gaps over 200 ms):
    IF d > 24 ms: late += 1   ELSE: late -= 1, not below 0
    IF late > 45 AND ratio > floor:
        remember the usual frame time ; ratio = ratio * 0.8
        watch the next 40 frames
        IF they are not at least 12% faster:
            put the old ratio back and never try again     # pixels were not the problem
```

## 25. Building 3D scenes without stutter

```text
WHEN the visitor gets near: fetch the 3D code, then the pictures

    for each piece (bike, numeral, photo, card, lettering):
        yield to the page ; build one piece
    compile all shaders without blocking
    for each texture: hand it to the graphics chip ; wait one frame
    draw one hidden frame of EVERY view, also the configurator, so the first click is smooth
    show the canvas

WHEN the scene leaves the screen: stop its loop. WHEN it returns: catch up unseen, then start.
WHEN the page is left: free every texture, shape and shader.
```
