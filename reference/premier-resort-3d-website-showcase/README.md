<div align="center">

<img src="screenshots/01-hero.jpg" alt="The first screen: a stacked building with hanging gardens in afternoon sun, a lake and mountains behind it" width="100%">

# PREMIER REAL ESTATE

### Turn the building. Open a floor. Step inside.

A 3D website for a garden residence by a lake. You pick a floor, the floors above lift away, and you look round the rooms in 360 degrees, from afternoon light to night.

**[Screenshots](screenshots)** &nbsp;·&nbsp; **[Prompts](prompts.md)** &nbsp;·&nbsp; **[Pseudocode](pseudocode.md)** &nbsp;·&nbsp; **[How we made it](how-we-made.md)**

</div>

---

## What is in here

| File | What you get |
|---|---|
| 🖼️ **[screenshots](screenshots)** | All 20 pictures in full size |
| 🧩 **[prompts.md](prompts.md)** | 12 short prompts with the idea behind each part |
| ⚙️ **[pseudocode.md](pseudocode.md)** | The general logic in a few plain lines |
| 📖 **[how-we-made.md](how-we-made.md)** | The short story behind the site |

> **This is a simplified overview.** The source code, the exact prompts and the exact methods are private and are not in this repo. It is here to give you ideas for your own site, not to rebuild this one.

---

## The visit in one line

<div align="center">

**The logo draws itself** &nbsp;→&nbsp; **Turn the building** &nbsp;→&nbsp; **Change the hour** &nbsp;→&nbsp; **Pick a floor** &nbsp;→&nbsp; **The building opens** &nbsp;→&nbsp; **Look round the rooms** &nbsp;→&nbsp; **Arrive through the garden** &nbsp;→&nbsp; **Book a viewing**

<table>
<tr>
<td align="center" width="280"><h2>33</h2>homes to open</td>
<td align="center" width="280"><h2>9</h2>rooms in 360°</td>
<td align="center" width="280"><h2>4</h2>times of day</td>
</tr>
</table>

</div>

---

## Take the tour

### 1. The logo builds itself

<img src="screenshots/02-preloader.jpg" alt="Four moments of the preloader: an orange roof line, the walls growing under it, the finished logo, and the page opening to the building" width="100%">

You ride along the roof of the logo, then the walls grow up and become its letters. When the site is ready, the nav bar opens out of it.

<sub>The idea: [prompt 2](prompts.md#2-preloader), [3](prompts.md#3-nav-bar) · The logic: [pseudocode 1](pseudocode.md#1-from-logo-to-page)</sub>

<br>

### 2. Pick your hour

<img src="screenshots/03-evening.jpg" alt="The building in early evening light, with the lake behind it" width="100%">

<img src="screenshots/04-night.jpg" alt="The building at night with warm light under every floor and dark mountains behind it" width="100%">

One slider takes the whole place from afternoon to night.

<sub>The idea: [prompt 4](prompts.md#4-the-building), [5](prompts.md#5-day-to-night), [6](prompts.md#6-lake-forest-and-mountains) · The logic: [pseudocode 3](pseudocode.md#3-day-to-night)</sub>

<br>

### 3. Choose a floor

<img src="screenshots/05-choose-a-floor.jpg" alt="The building with a white flag that shows the name and size of the chosen home" width="100%">

<img src="screenshots/06-the-lift.jpg" alt="The lift: a narrow white panel with every floor, west and east" width="100%">

Drag to turn the building all the way round. Point at a floor and it lights up, or press it in the lift at the left edge.

<sub>The idea: [prompt 7](prompts.md#7-choose-a-floor) · The logic: [pseudocode 2](pseudocode.md#2-one-place-for-every-choice), [4](pseudocode.md#4-choosing-a-floor)</sub>

<br>

### 4. The building opens

<img src="screenshots/07-open-floor.jpg" alt="A furnished home seen from above, with its floor plan at the side" width="100%">

<img src="screenshots/13-penthouse.jpg" alt="The penthouse from above, with its round pool" width="100%">

The floors above lift away and you look down into the furnished home. Its floor plan and its size stand beside it.

<sub>The idea: [prompt 8](prompts.md#8-the-building-opens) · The logic: [pseudocode 5](pseudocode.md#5-opening-a-floor)</sub>

<br>

### 5. Step inside

<img src="screenshots/08-living-room.jpg" alt="The living room with green sofas, a white piano and the lake outside" width="100%">

<img src="screenshots/09-kitchen.jpg" alt="The kitchen with a green stone island" width="100%">

<img src="screenshots/10-main-bedroom.jpg" alt="The main bedroom with a wall of wooden slats and the forest outside" width="100%">

<img src="screenshots/11-guest-bedroom.jpg" alt="The guest bedroom with a green bed" width="100%">

<img src="screenshots/12-bathroom.jpg" alt="The bathroom with a stone tub at the window" width="100%">

Look round in 360 degrees and follow the small door signs to the next room.

<sub>The idea: [prompt 9](prompts.md#9-step-inside) · The logic: [pseudocode 6](pseudocode.md#6-into-a-room), [7](pseudocode.md#7-looking-round)</sub>

<br>

### 6. The penthouse

<img src="screenshots/14-piano-room.jpg" alt="The piano room with orange leather sofas, a grand piano and a ring-shaped chandelier" width="100%">

<img src="screenshots/15-rooftop-spa.jpg" alt="The rooftop spa: a round pool in a timber deck, with the lake outside" width="100%">

A piano room, a long dining table, a bedroom at the top and a pool above the lake.

<sub>The idea: [prompt 9](prompts.md#9-step-inside) · The logic: [pseudocode 6](pseudocode.md#6-into-a-room)</sub>

<br>

### 7. Arrive

<img src="screenshots/16-water-garden.jpg" alt="The water garden: a long still pool that mirrors the building, with a stone path beside it" width="100%">

<img src="screenshots/17-entrance.jpg" alt="The glass lobby between rough stone walls, under a planted deck" width="100%">

<img src="screenshots/18-forest-parking.jpg" alt="The forest parking with cars between pines, hedges and low stone walls" width="100%">

A long water garden, a glass lobby between stone walls, and parking among the pines.

<sub>The idea: [prompt 10](prompts.md#10-arrival)</sub>

<br>

### 8. Book a viewing

<img src="screenshots/19-book-a-viewing.jpg" alt="The booking form titled Come and see it" width="100%">

The home you were looking at is already filled in. It is a concept, so nothing is sent anywhere.

<sub>The idea: [prompt 11](prompts.md#11-book-a-viewing)</sub>

<br>

### 9. On a phone

<img src="screenshots/20-phone.jpg" alt="Four phone screens: the building, an open home, the living room and the water garden" width="100%">

The same building and the same rooms, with everything you tap within reach of a thumb.

<sub>The idea: [prompt 12](prompts.md#12-on-a-phone) · The logic: [pseudocode 8](pseudocode.md#8-keeping-it-smooth)</sub>

---

## Make something of your own

1. Look through the [screenshots](screenshots) and pick the part you like most.
2. Read the matching idea in [prompts.md](prompts.md).
3. Try it with your own building, your own place and your own colours.

<div align="center">

**[See the ideas →](prompts.md)**

</div>
