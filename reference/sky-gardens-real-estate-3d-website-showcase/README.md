<div align="center">

<img src="screenshots/01-hero.jpg" alt="The first screen: two white towers with planted balconies and a garden bridge at blue hour, beside a busy road" width="100%">

# SKY GARDENS

### Turn the building. Open a floor. Walk in.

A 3D website for two planted residential towers. You pick a floor, the building opens, and you look round the rooms in 360 degrees, from afternoon to night.

**[Screenshots](screenshots)** &nbsp;·&nbsp; **[Prompts](prompts.md)** &nbsp;·&nbsp; **[Pseudocode](pseudocode.md)** &nbsp;·&nbsp; **[How we made it](how-we-made.md)**

</div>

---

## What is in here

| File | What you get |
|---|---|
| 🖼️ **[screenshots](screenshots)** | All 15 pictures in full size |
| 🧩 **[prompts.md](prompts.md)** | 12 prompts with the idea behind each part |
| ⚙️ **[pseudocode.md](pseudocode.md)** | The logic part by part, written like code |
| 📖 **[how-we-made.md](how-we-made.md)** | The short story behind the site |

> **This is a simplified overview.** The source code, the exact prompts and the exact methods are private and are not in this repo. It is here to give you ideas for your own site, not to rebuild this one.

---

## The visit in one line

<div align="center">

**Turn the towers** &nbsp;→&nbsp; **Change the hour** &nbsp;→&nbsp; **Point at a floor** &nbsp;→&nbsp; **The building opens** &nbsp;→&nbsp; **Walk through the rooms** &nbsp;→&nbsp; **See the shops and gardens** &nbsp;→&nbsp; **Book a visit**

<table>
<tr>
<td align="center" width="280"><h2>38</h2>homes to open</td>
<td align="center" width="280"><h2>5</h2>rooms in 360°</td>
<td align="center" width="280"><h2>3</h2>places outside</td>
</tr>
</table>

</div>

---

## Take the tour

### 1. Two towers and a garden in the air

<img src="screenshots/02-turn-the-towers.jpg" alt="Both towers from the front in late sun, joined by the garden bridge, with the shops and the road below" width="100%">

Two white towers with plants on every balcony, joined by a bridge full of palms. Drag to see them from every side.

<sub>The idea: [prompt 2](prompts.md#2-the-first-screen), [3](prompts.md#3-the-towers), [4](prompts.md#4-the-place-around-them) · The logic: [pseudocode 1](pseudocode.md#1-the-first-screen)</sub>

### 2. Pick your hour

<img src="screenshots/03-night.jpg" alt="The towers at night with lit windows, glowing shops and lights on the road" width="100%">

One slider takes the whole place from afternoon sun to night. Windows, shops and the road light up on the way.

<sub>The idea: [prompt 5](prompts.md#5-afternoon-to-night) · The logic: [pseudocode 2](pseudocode.md#2-afternoon-to-night)</sub>

### 3. Point at a floor

<img src="screenshots/04-point-at-a-floor.jpg" alt="The pointer on the 16th floor, with a small tag that shows the name and size of the home" width="100%">

A small drawing of the towers has one window for every home: open for visits, on hold or taken. Point at one and that floor lights up on the building.

<sub>The idea: [prompt 6](prompts.md#6-choose-a-floor) · The logic: [pseudocode 3](pseudocode.md#3-choosing-a-floor)</sub>

### 4. The building opens

<img src="screenshots/05-open-floor.jpg" alt="The open 14th floor from above, furnished, with the floor plan and the size of the home beside it" width="100%">

The storeys above rise away and you look down into the furnished home.

<sub>The idea: [prompt 7](prompts.md#7-the-building-opens) · The logic: [pseudocode 4](pseudocode.md#4-opening-the-building)</sub>

### 5. Walk in

**Living room.** Drag to look all the way round.

<img src="screenshots/06-living-room.jpg" alt="The living room with a cream sofa, leather chairs, plants and a long curved window over the city" width="100%">

**Kitchen and dining.** A long stone island and the table by the window.

<img src="screenshots/07-kitchen.jpg" alt="The kitchen in the evening with a long stone island, leather stools and a lamp over the table" width="100%">

**Main bedroom.** The little plan in the corner shows where you stand and which way you look.

<img src="screenshots/08-main-bedroom.jpg" alt="The main bedroom with a cream headboard wall, two pictures and armchairs by the curved window" width="100%">

**Guest bedroom.** With a writing desk by the window.

<img src="screenshots/09-guest-bedroom.jpg" alt="The guest bedroom with soft striped walls and a desk with a leather chair" width="100%">

**Bathroom.** Follow the small signs or the row of pictures to the next room.

<img src="screenshots/10-bathroom.jpg" alt="The bathroom in pale stone with two round lit mirrors and two basins" width="100%">

<sub>The idea: [prompt 8](prompts.md#8-walk-in), [9](prompts.md#9-interior-style) · The logic: [pseudocode 5](pseudocode.md#5-walking-through-the-home)</sub>

### 6. Shops, roof garden, sky bridge

**Shops.** Cafes and shops along the street.

<img src="screenshots/11-shops.jpg" alt="The curved row of shops with palms, parked cars and people in late sun" width="100%">

**Roof garden.** Palms, lawns and a pool above the shops.

<img src="screenshots/12-roof-garden.jpg" alt="The roof garden above the lit shops in the evening, with people on the street below" width="100%">

**Sky bridge.** A garden between the towers, high above the road.

<img src="screenshots/13-sky-bridge.jpg" alt="The planted bridge between the towers in the evening, with palms and hanging plants" width="100%">

<sub>The idea: [prompt 10](prompts.md#10-shops-roof-garden-and-sky-bridge) · The logic: [pseudocode 6](pseudocode.md#6-the-gardens)</sub>

### 7. Book a visit

<img src="screenshots/14-book-a-visit.jpg" alt="The booking card with a photo of a tower, a short form and three times of day" width="100%">

Choose a day, a time and a home. It is a preview, so nothing is sent anywhere.

<sub>The idea: [prompt 11](prompts.md#11-book-a-visit) · The logic: [pseudocode 7](pseudocode.md#7-booking-a-visit)</sub>

### 8. On a phone

<img src="screenshots/15-phone.jpg" alt="Four phone screens: the towers, the list of floors, the open home and the living room" width="100%">

The same towers and the same rooms, with everything you tap within reach of a thumb.

<sub>The idea: [prompt 12](prompts.md#12-on-a-phone) · The logic: [pseudocode 8](pseudocode.md#8-on-every-screen)</sub>

---

## Make something of your own

1. Look through the [screenshots](screenshots) and pick the part you like most.
2. Read the matching idea in [prompts.md](prompts.md).
3. Try it with your own building, your own rooms and your own colours.

<div align="center">

**[See the ideas →](prompts.md)**

</div>
