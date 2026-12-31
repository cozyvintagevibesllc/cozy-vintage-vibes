# Pseudocode: the logic of Dada Bhai Biriyani

How the parts of the site work together, written like code. It is **simplified** on purpose: it is
not the source code, it will not run, and the exact methods are not in here.

**How to read it**

- `DO name(...)` is a step that other parts can call.
- `WHEN` waits for the visitor, `IF` checks something, `FOR EACH` goes through a list.
- `order` is the one thing that every part shares.
- Under each part you find the links to the parts around it.

## Contents

1. [From logo to fire](#1-from-logo-to-fire)
2. [Turning the ring](#2-turning-the-ring)
3. [Setting the table](#3-setting-the-table)
4. [Filling the pot](#4-filling-the-pot)
5. [Reading the menu](#5-reading-the-menu)
6. [Choosing a combo](#6-choosing-a-combo)
7. [Packing the box](#7-packing-the-box)
8. [Changing the offers](#8-changing-the-offers)
9. [On every screen](#9-on-every-screen)

---

## What every part shares

```text
order
    dishes    what was picked, and how many of each
    meals     the combos that were picked
    heat      how hot it should be
    way       bring it to me, or I pick it up
    total     always counted from the lines above

DO add(dish)
    IF dish is already in order    one more of it
    ELSE                           put it on the list

WHEN order changes
    the table, the menu, the box and the top bar read it again
```

<sub>Used by all parts, from [1](#1-from-logo-to-fire) to [9](#9-on-every-screen)</sub>

---

## 1. From logo to fire

```text
DO start()
    show a white page
    draw the logo: pot, steam, name
    load what the first screen needs

    WHEN the logo is finished
        lift the white page away
        move the logo to the top bar
        take the lids off the pots
        showRing(chicken)            // part 2

    load the other parts quietly, the next one first
```

<sub>Calls: [2. Turning the ring](#2-turning-the-ring) · The idea: [prompt 2](prompts.md#2-the-opening)</sub>

---

## 2. Turning the ring

```text
DO showRing(dish)
    turn the ring until dish is in front
    show its name, its text and its price
    change the colour of the floor

WHEN the ring is dragged
    turn it with the hand
    WHEN the hand lets go
        showRing(the dish closest to the front)

WHEN "Add" is tapped
    add(the dish in front)

WHEN the visitor scrolls on
    the dish in front flies to the table      // part 3
```

<sub>Called by: [1](#1-from-logo-to-fire) · Next: [3. Setting the table](#3-setting-the-table) · The idea: [prompt 3](prompts.md#3-the-ring-of-fire)</sub>

---

## 3. Setting the table

```text
WHEN the pot from the ring arrives
    let it land on the empty table

WHEN "+" is tapped beside a dish
    add(dish)
    IF it is not on the table yet
        fly it over and give it a free place
        move the other dishes a little closer together

WHEN "-" is tapped beside a dish
    one less of it
    IF none is left
        take it off the table

WHEN the table is dragged
    turn the table with everything on it

WHEN "Order this table" is tapped
    go to the box                    // part 7
```

<sub>Before: [2](#2-turning-the-ring) · Next: [4. Filling the pot](#4-filling-the-pot) or [7. Packing the box](#7-packing-the-box) · The idea: [prompt 4](prompts.md#4-set-your-table)</sub>

---

## 4. Filling the pot

```text
steps = all of it, meat, onions, rice, saffron, dum

WHILE the visitor scrolls through this part
    step = the step that belongs to this place
    FOR EACH layer
        IF its turn has come    let it fall into the pot
        ELSE                    let it float above the pot
    show the big word and one short line for step

    IF step is dum
        close the lid, lay the coals, darken the room

WHEN the name of a step is tapped
    scroll to that step
```

<sub>Before: [3](#3-setting-the-table) · Next: [5. Reading the menu](#5-reading-the-menu) · The idea: [prompt 5](prompts.md#5-layer-by-layer)</sub>

---

## 5. Reading the menu

```text
WHILE the visitor scrolls into this part
    open the book as far as they have scrolled

WHEN a chapter or an arrow is tapped
    turn the pages to that chapter

FOR EACH dish on the page
    show picture, name, text and price
    IF dish is in order    write "1 in your order" beside it
    ELSE                   write "Add" beside it

WHEN "Add" is tapped
    add(dish)
```

<sub>Before: [4](#4-filling-the-pot) · Next: [6. Choosing a combo](#6-choosing-a-combo) · The idea: [prompt 6](prompts.md#6-the-menu-book)</sub>

---

## 6. Choosing a combo

```text
FOR EACH combo                       // solo, couple, family, party
    show its food, its list and for how many people it is
    show the price one by one, and the price together

WHEN a card is pointed at
    bring it forward, let the others step back

WHEN "Add" is tapped
    put the whole combo into order.meals
    say "added" on the button
```

<sub>Before: [5](#5-reading-the-menu) · Next: [7. Packing the box](#7-packing-the-box) · The idea: [prompt 7](prompts.md#7-the-combos)</sub>

---

## 7. Packing the box

```text
DO pack()
    FOR EACH dish in order
        write a line on the bill
        drop the dish into a free place in the box

WHEN a number on the bill is changed
    update the line, the box and the total together

WHEN "Seal my order" is tapped
    IF something is missing
        go to that field and say what is needed
    ELSE
        close the lid
        put the paper band round the box
        press the seal on it
        stamp the bill and say that this is a demo

WHEN "Start a new order" is tapped
    empty the order and open the box again
```

<sub>Called from: [3](#3-setting-the-table) and the top bar · Next: [8. Changing the offers](#8-changing-the-offers) · The idea: [prompt 8](prompts.md#8-pack-the-box)</sub>

---

## 8. Changing the offers

```text
offers = rain, friday, midnight, monday, first order

DO showOffer(offer)
    slide its poster in
    write its big word
    set down the pot, and what comes with it
    stamp the new price, cross out the old one

WHEN a poster is swiped OR a name is tapped
    showOffer(that offer)

WHEN "Add" is tapped
    add(the dish of this offer) for the new price
```

<sub>Before: [7](#7-packing-the-box) · The idea: [prompt 9](prompts.md#9-the-offers), [10](prompts.md#10-the-last-screen)</sub>

---

## 9. On every screen

```text
IF the screen is tall
    put the food on top and the choice below it
    show one menu page and one combo at a time
ELSE
    put the food on one side and the words on the other

FOR EACH part
    make it fit on exactly one screen

IF the device is slow
    draw a little less, but keep it moving smoothly
IF the visitor prefers less motion
    show every part finished, without the long movements
```

<sub>Changes how all parts look · The idea: [prompt 11](prompts.md#11-on-a-phone)</sub>
