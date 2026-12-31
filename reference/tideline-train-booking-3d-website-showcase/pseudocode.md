# Pseudocode: the logic of Tideline

How the parts of the site work together, written like code. It is **simplified** on purpose: it is
not the source code, it will not run, and the exact methods are not in here.

**How to read it**

- `DO name(...)` is a step that other parts can call.
- `WHEN` waits for the visitor, `IF` checks something, `FOR EACH` goes through a list.
- `trip` is the one thing that every part shares.
- Under each part you find the links to the parts around it.

## Contents

1. [From name to sea](#1-from-name-to-sea)
2. [Choosing the train](#2-choosing-the-train)
3. [Choosing a class](#3-choosing-a-class)
4. [Opening a coach](#4-opening-a-coach)
5. [Picking a berth](#5-picking-a-berth)
6. [Going inside](#6-going-inside)
7. [Booking](#7-booking)
8. [On every screen](#8-on-every-screen)

---

## What every part shares

```text
trip
    route     from, to, date
    train     one of four, each with its own hour
    class     SL, 3A, 2A, 1A or CC
    coach     the coach that is open now
    berths    the berths that are yours, up to six
    people    name, age and berth of each passenger
    view      sea, train, coach, inside, form or ticket

WHEN trip changes
    the scene, the plan and the fare read it again
```

<sub>Used by all parts, from [1](#1-from-name-to-sea) to [8](#8-on-every-screen)</sub>

---

## 1. From name to sea

```text
DO start()
    show a white page with the name on a thin line
    load(train, bridge, sea, coaches)

    WHILE something is loading
        let the line grow with what is ready

    WHEN everything is ready
        open the page along the line
        trip.view = sea
        train.roll()                 // and it never stops
        suggestTrip()                // route, date and train are filled in
```

<sub>Next: [2. Choosing the train](#2-choosing-the-train) · The idea: [prompt 2](prompts.md#2-the-opening), [3](prompts.md#3-train-bridge-and-sea)</sub>

---

## 2. Choosing the train

```text
WHEN the visitor picks a train
    trip.train = that train
    changeHour(train.hour)
    IF berths were chosen on another train
        let them go

DO changeHour(hour)
    FOR EACH of sky, sea, sun and lamps
        glide from the old hour to the new one
    IF hour is evening or night
        light the coach windows and the headlights

WHEN "Book a berth" is tapped
    trip.view = train                // the train from above
```

<sub>Before: [1](#1-from-name-to-sea) · Next: [3. Choosing a class](#3-choosing-a-class) · The idea: [prompt 4](prompts.md#4-four-times-of-day)</sub>

---

## 3. Choosing a class

```text
FOR EACH class of the train
    left = berths that are still free
    IF left > 0         show left + " free"
    ELSE IF RAC is open show "RAC"
    ELSE                show "waiting list"
    show the fare for one person

WHEN a class is tapped
    trip.class = that class
    coach = a coach of this class with free berths
    move the view along the train to coach
    button.text = "Open " + coach.name

WHEN the button is tapped
    openCoach(coach)                 // part 4
```

<sub>Before: [2](#2-choosing-the-train) · Calls: [4. Opening a coach](#4-opening-a-coach) · The idea: [prompt 5](prompts.md#5-choose-a-coach)</sub>

---

## 4. Opening a coach

```text
DO openCoach(coach)
    IF another coach is open
        close it first
    trip.coach = coach
    trip.view = coach
    roll along to the new coach, then fold its roof and side away

    FOR EACH berth in coach
        IF berth is taken       show someone asleep in it
        ELSE IF berth is yours  show it in lime
        ELSE                    leave it empty

    showPlan(coach)                  // part 5
    IF trip.berths is empty
        trip.berths = suggest(trip.people)

WHEN a name in the row of coaches is tapped
    openCoach(that coach)
```

<sub>Called by: [3](#3-choosing-a-class) · Calls: [5. Picking a berth](#5-picking-a-berth) · The idea: [prompt 6](prompts.md#6-open-a-coach)</sub>

---

## 5. Picking a berth

```text
DO showPlan(coach)
    FOR EACH kind of berth            // upper, middle, lower, side
        draw one row with its numbers
        mark them as free, taken or yours

WHEN a berth is tapped                // in the plan or in the coach itself
    IF berth is taken       do nothing
    ELSE IF berth is yours  give it back
    ELSE                    take it
    update plan, coach and fare together

WHEN someone else books a berth
    mark it as taken on this screen too
    IF it was yours
        take it off the ticket and say so
```

<sub>Called by: [4](#4-opening-a-coach) · Next: [6. Going inside](#6-going-inside) or [7. Booking](#7-booking) · The idea: [prompt 7](prompts.md#7-pick-a-berth)</sub>

---

## 6. Going inside

```text
WHEN "View from" is tapped
    trip.view = inside
    fly down into the coach, to the chosen berth
    let the visitor look round freely
    keep the number on every free berth close by

WHEN "Back up" is tapped
    fly out the same way
    trip.view = coach                // the coach is still open, part 4

WHEN "Continue" is tapped
    openForm()                       // part 7
```

<sub>Before: [5](#5-picking-a-berth) · Calls: [7. Booking](#7-booking) · The idea: [prompt 8](prompts.md#8-go-inside)</sub>

---

## 7. Booking

```text
DO openForm()
    FOR EACH berth in trip.berths
        ask for name, age and gender
        IF age is 60 or more AND berth is not a lower one
            offer a free lower berth
    ask for one mobile number
    show fare + reservation + tax = total

WHEN "Book ticket" is tapped
    IF something is missing
        go to that field and say what is needed
    ELSE
        ticket = trip + a new ticket number
        trip.view = ticket
        show the train through the window of the ticket
```

<sub>Called by: [5](#5-picking-a-berth), [6](#6-going-inside) · The idea: [prompt 9](prompts.md#9-passengers), [10](prompts.md#10-the-ticket)</sub>

---

## 8. On every screen

```text
IF the screen is tall
    stand the coach upright, with the plan below it
    WHEN the plan is scrolled
        move the coach along with it
ELSE
    lay the coach across, with the plan as a low strip

IF the device is slow
    draw a little less, but keep it moving smoothly
IF 3D is not possible
    show photos instead, and keep the booking working
```

<sub>Changes how parts [4](#4-opening-a-coach), [5](#5-picking-a-berth) and [6](#6-going-inside) look · The idea: [prompt 11](prompts.md#11-on-a-phone)</sub>
