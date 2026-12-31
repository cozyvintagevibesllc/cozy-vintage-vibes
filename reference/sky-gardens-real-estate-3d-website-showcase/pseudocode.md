# Pseudocode: the logic of Sky Gardens

How the parts of the site work together, written like code. It is **simplified** on purpose: it is
not the source code, it will not run, and the exact methods are not in here.

**How to read it**

- `DO name(...)` is a step that other parts can call.
- `WHEN` waits for the visitor, `IF` checks something, `FOR EACH` goes through a list.
- `visit` is the one thing that every part shares.
- Under each part you find the links to the parts around it.

## Contents

1. [The first screen](#1-the-first-screen)
2. [Afternoon to night](#2-afternoon-to-night)
3. [Choosing a floor](#3-choosing-a-floor)
4. [Opening the building](#4-opening-the-building)
5. [Walking through the home](#5-walking-through-the-home)
6. [The gardens](#6-the-gardens)
7. [Booking a visit](#7-booking-a-visit)
8. [On every screen](#8-on-every-screen)

---

## What every part shares

```text
visit
    view      towers, floor, room or gardens
    home      the home you are looking at
    room      the room you stand in
    place     shops, roof garden or sky bridge
    hour      from afternoon to night

WHEN visit changes
    the building, the view and the panels read it again
```

<sub>Used by all parts, from [1](#1-the-first-screen) to [8](#8-on-every-screen)</sub>

---

## 1. The first screen

```text
DO start()
    visit.view = towers
    visit.hour = blue hour
    show the towers, the name and the small panels

WHEN the visitor drags
    turn the building with the hand
    WHEN they let go
        let it glide to a rest

WHEN the visitor picks something very early
    remember it
    go there as soon as the home is ready
```

<sub>Next: [2. Afternoon to night](#2-afternoon-to-night) or [3. Choosing a floor](#3-choosing-a-floor) · The idea: [prompt 2](prompts.md#2-the-first-screen), [3](prompts.md#3-the-towers), [4](prompts.md#4-the-place-around-them)</sub>

---

## 2. Afternoon to night

```text
WHEN the slider moves
    visit.hour = slider.position
    slider.label = the time on the clock
    changeLight(visit.hour)

DO changeLight(hour)
    FOR EACH of sky, sun, windows, lamps and cars
        glide from the old hour to the new one
    IF a home is open OR you stand in a room
        change the light in there as well

WHEN the sun or the moon beside the slider is tapped
    move the slider to that end
```

<sub>Works in every view, from [1](#1-the-first-screen) to [6](#6-the-gardens) · The idea: [prompt 5](prompts.md#5-afternoon-to-night)</sub>

---

## 3. Choosing a floor

```text
FOR EACH home in both towers
    draw one little window
    colour it: open for visits, on hold or taken

WHEN the pointer is over a window OR over a real floor
    light up that floor on the building
    mark the same window in the drawing
    show a tag with name, floor and size

WHEN a window OR a real floor is clicked
    openHome(that home)              // part 4

WHEN the bridge, the shops or the roof garden is clicked
    goOutside(that place)            // part 6
```

<sub>Before: [1](#1-the-first-screen) · Calls: [4. Opening the building](#4-opening-the-building), [6. The gardens](#6-the-gardens) · The idea: [prompt 6](prompts.md#6-choose-a-floor)</sub>

---

## 4. Opening the building

```text
DO openHome(home)
    IF another home is open
        close it first
    visit.home = home
    visit.view = floor
    fly there and let the storeys above rise away
    bring in the furniture
    show the sheet: name, plan, size, bedrooms

WHEN a room is chosen                // on the plan or in the home
    walkInto(that room)              // part 5

WHEN "Book a visit" is tapped
    openCard(visit.home)             // part 7

WHEN the arrow back is tapped
    close the building again
    visit.view = towers
```

<sub>Called by: [3](#3-choosing-a-floor) · Calls: [5. Walking through the home](#5-walking-through-the-home), [7. Booking a visit](#7-booking-a-visit) · The idea: [prompt 7](prompts.md#7-the-building-opens)</sub>

---

## 5. Walking through the home

```text
DO walkInto(room)
    visit.room = room
    visit.view = room
    go down to eye height in that room
    show signs over the ways to the other rooms

WHILE the visitor drags
    look round, as far as they like
    turn the light cone on the little plan too

WHEN a sign OR a small picture is tapped
    walkInto(that room)

WHEN the arrow back is tapped
    go up again to the open floor    // part 4
```

<sub>Called by: [4](#4-opening-the-building) · Next: [7. Booking a visit](#7-booking-a-visit) · The idea: [prompt 8](prompts.md#8-walk-in), [9](prompts.md#9-interior-style)</sub>

---

## 6. The gardens

```text
DO goOutside(place)
    IF a home is open
        close it on the way
    visit.place = place
    visit.view = gardens
    fly to the shops, the roof garden or the bridge
    show all three places, with this one marked

WHEN another place is tapped
    goOutside(that place)

WHEN the name at the top is tapped
    visit.view = towers              // home again, from anywhere
```

<sub>Called by: [3](#3-choosing-a-floor) · Next: [1. The first screen](#1-the-first-screen) · The idea: [prompt 10](prompts.md#10-shops-roof-garden-and-sky-bridge)</sub>

---

## 7. Booking a visit

```text
DO openCard(home)
    IF home is open for visits OR on hold
        choose it in the list
    ask for name, email, phone, day and home
    ask for morning, afternoon or blue hour

WHEN "Ask for this day" is tapped
    IF something is missing
        go to that field and say what is needed
    ELSE
        thank the visitor by name
        repeat the day, the hour and the home
        say that this is a preview and nothing was sent
```

<sub>Called by: [4](#4-opening-the-building), [5](#5-walking-through-the-home) · The idea: [prompt 11](prompts.md#11-book-a-visit)</sub>

---

## 8. On every screen

```text
IF the screen is small
    hide the drawing of the towers behind one button
    WHEN the button is tapped
        bring it up from below, with large windows
    put the sheets at the bottom, near the thumb
ELSE
    keep the drawing at the left edge, always in view

IF the device is slow
    draw a little less, but keep it moving smoothly
```

<sub>Changes how parts [3](#3-choosing-a-floor), [4](#4-opening-the-building) and [5](#5-walking-through-the-home) look · The idea: [prompt 12](prompts.md#12-on-a-phone)</sub>
