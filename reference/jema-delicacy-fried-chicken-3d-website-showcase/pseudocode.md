# Pseudocode: the logic of Jema Delicacy

How the parts of the site work together, written like code. It is **simplified** on purpose: it is
not the source code, it will not run, and the exact methods are not in here.

**How to read it**

- `DO name(...)` is a step that other parts can call.
- `WHEN` waits for the visitor, `IF` checks something, `FOR EACH` goes through a list.
- `order` is the one thing that every part shares.
- Under each part you find the links to the parts around it.

## Contents

1. [From logo to lid](#1-from-logo-to-lid)
2. [Changing the dish](#2-changing-the-dish)
3. [Filling the plate](#3-filling-the-plate)
4. [Four ways to cook](#4-four-ways-to-cook)
5. [Reading the menu](#5-reading-the-menu)
6. [Threading the skewer](#6-threading-the-skewer)
7. [Changing the offers](#7-changing-the-offers)
8. [Serving the order](#8-serving-the-order)

---

## What every part shares

```text
order
    things    what was picked, and how many of each
    offer     the offer that was taken, if there is one
    total     always counted from the lines above

DO add(thing)
    IF thing is already in order    one more of it
    ELSE                            put it on the list

WHEN order changes
    the menu, the slip and the top bar read it again
```

<sub>Used by all parts, from [2](#2-changing-the-dish) to [8](#8-serving-the-order)</sub>

---

## 1. From logo to lid

```text
DO start()
    show a white page
    bring in the letters of the logo, one by one
    load what the first screen needs

    WHEN the logo is finished
        move the logo to the top bar
        take the white page away
        showDish(first dish)         // part 2

    load the other parts quietly
```

<sub>Calls: [2. Changing the dish](#2-changing-the-dish) · The idea: [prompt 2](prompts.md#2-the-opening)</sub>

---

## 2. Changing the dish

```text
DO showDish(dish)
    lower the lid
    put dish on the plate
    change the wall to the colour of dish
    write its name, its text and its price
    lift the lid

WHEN the visitor swipes or taps an arrow
    showDish(the next one, or the one before)

WHEN "Add to order" is tapped
    add(the dish on the plate)

WHEN the wall has a new colour
    FOR EACH part below, except the offers
        use the same colour
```

<sub>Called by: [1](#1-from-logo-to-lid) · Next: [3. Filling the plate](#3-filling-the-plate) · The idea: [prompt 3](prompts.md#3-under-the-silver-lid)</sub>

---

## 3. Filling the plate

```text
plate = empty

WHEN something on the counter is tapped
    IF plate is full    say so
    ELSE
        let it fly to a free place on the leaf
        countPlate()

WHEN something on the plate is tapped
    take it off
    countPlate()

DO countPlate()
    show the price, a little less when there is enough on it

WHEN "Order this plate" is tapped
    add(plate)
    the plate flies to the top bar
    plate = empty
```

<sub>Before: [2](#2-changing-the-dish) · Next: [4. Four ways to cook](#4-four-ways-to-cook) · The idea: [prompt 4](prompts.md#4-fill-your-plate)</sub>

---

## 4. Four ways to cook

```text
ways = oil, fire, steam, spice

DO showWay(way)
    fill the screen with what it cooks in
    write its word, and leave one letter out
    let the food take the place of that letter

WHEN the visitor swipes
    showWay(the next one, or the one before)

WHEN the price is tapped
    add(the food in the word)
```

<sub>Before: [3](#3-filling-the-plate) · Next: [5. Reading the menu](#5-reading-the-menu) · The idea: [prompt 5](prompts.md#5-four-ways-we-cook)</sub>

---

## 5. Reading the menu

```text
WHILE the visitor scrolls through the menu
    roll the paper on
    mark the chapter that is in view

FOR EACH dish on the paper
    show its picture, name, price and text
    show how many are in order

WHEN a dish is tapped
    add(dish)

WHEN the name of a chapter is tapped
    roll the paper to that chapter
```

<sub>Before: [4](#4-four-ways-to-cook) · Next: [6. Threading the skewer](#6-threading-the-skewer) · The idea: [prompt 6](prompts.md#6-the-menu)</sub>

---

## 6. Threading the skewer

```text
skewer = empty

WHEN a piece is tapped
    IF there is room on the skewer
        slide the piece on, next to the last one
        say how many are missing

WHEN "Take one off" is tapped
    the last piece slides off again

WHEN the skewer is full
    show the button that orders it

WHEN that button is tapped
    add(skewer)
```

<sub>Before: [5](#5-reading-the-menu) · Next: [7. Changing the offers](#7-changing-the-offers) · The idea: [prompt 7](prompts.md#7-thread-your-own)</sub>

---

## 7. Changing the offers

```text
DO showOffer(offer)
    change the colour of the table
    lay its platter on it
    write the words

WHILE nobody touches the screen
    after a short while    showOffer(the next one)

WHEN the visitor swipes
    showOffer(the next one, or the one before)

WHEN "Take this offer" is tapped
    order.offer = this offer
    count the total again
```

<sub>Before: [6](#6-threading-the-skewer) · Next: [8. Serving the order](#8-serving-the-order) · The idea: [prompt 8](prompts.md#8-the-offers)</sub>

---

## 8. Serving the order

```text
WHEN the visitor arrives at the order
    IF order is empty    keep the lid on, show the way to the menu
    ELSE
        lay the ordered dishes on the plate
        write every line on the slip

WHEN a number on the slip is changed
    change the plate and the total

WHEN "Send to the kitchen" is tapped
    IF the name or the phone number is missing
        ask for it
    ELSE
        lower the lid
        the hand carries the plate away
        say thank you

WHEN the visitor scrolls on
    the footer rises over the lower half
    lift its lids, one after another
```

<sub>Before: [7](#7-changing-the-offers) · The ideas: [prompt 9](prompts.md#9-your-order) and [prompt 10](prompts.md#10-the-footer)</sub>
