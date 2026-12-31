<div align="center">

<img src="screenshots/01-hero.jpg" alt="The first screen: a white bay with five villas, palms, pools and clear water" width="100%">

# MIRAVANE

### Float over the bay. Lift off a roof. Step inside.

A 3D website for a beach resort with five villas. You pick a villa, its roof lifts away, and you look round the rooms in 360 degrees while the waves keep moving outside.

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

**The logo becomes a wave** &nbsp;→&nbsp; **Float over the bay** &nbsp;→&nbsp; **Change the hour** &nbsp;→&nbsp; **Pick a villa** &nbsp;→&nbsp; **The roof lifts off** &nbsp;→&nbsp; **Look round the rooms** &nbsp;→&nbsp; **Stand on the beach** &nbsp;→&nbsp; **Book a stay**

<table>
<tr>
<td align="center" width="280"><h2>5</h2>villas to open</td>
<td align="center" width="280"><h2>9</h2>rooms in 360°</td>
<td align="center" width="280"><h2>4</h2>places on the beach</td>
</tr>
</table>

</div>

---

## Take the tour

### 1. The logo is a wave

<img src="screenshots/02-opening.jpg" alt="Four moments of the opening: a line becomes waves, the logo stands, the page runs off, the bay appears" width="100%">

A line turns into two waves, and the waves become the logo. Then the page runs off like water and the bay is there.

<sub>The idea: [prompt 2](prompts.md#2-opening) · The logic: [pseudocode 1](pseudocode.md#1-from-logo-to-bay)</sub>

<br>

### 2. Pick your hour

<img src="screenshots/03-evening.jpg" alt="The villas and the beach in soft evening light" width="100%">

<img src="screenshots/04-night.jpg" alt="The bay at night with glowing pools, warm windows and lamps along the walk" width="100%">

One small sun on a slider takes the bay from late afternoon to night. The pools glow, and lamps light up along the walk.

<sub>The idea: [prompt 4](prompts.md#4-the-bay), [6](prompts.md#6-afternoon-to-night) · The logic: [pseudocode 3](pseudocode.md#3-the-sea), [4](pseudocode.md#4-afternoon-to-night)</sub>

<br>

### 3. Choose a villa

<img src="screenshots/05-choose-a-villa.jpg" alt="The bay with the villa Coralstone selected and its price under the name" width="100%">

There is no nav bar. The menu is a small map of the bay, and every villa is one click away.

<sub>The idea: [prompt 3](prompts.md#3-the-map-is-the-menu), [5](prompts.md#5-five-villas) · The logic: [pseudocode 2](pseudocode.md#2-one-place-for-every-choice), [7](pseudocode.md#7-the-map)</sub>

<br>

### 4. The roof lifts off

<img src="screenshots/06-open-villa.jpg" alt="The large villa without its roof, furnished, with labels on the rooms" width="100%">

<img src="screenshots/07-upstairs.jpg" alt="The upper floor of a smaller villa with two bedrooms and a bathroom" width="100%">

The villa opens like a doll's house. Change between downstairs and upstairs and pick a room.

<sub>The idea: [prompt 7](prompts.md#7-open-a-villa) · The logic: [pseudocode 5](pseudocode.md#5-opening-a-villa)</sub>

<br>

### 5. Step inside

<img src="screenshots/08-living-room.jpg" alt="A bright living room with a daybed, open to the deck and the sea" width="100%">

<img src="screenshots/09-kitchen.jpg" alt="The kitchen with a long wooden table and woven lamps" width="100%">

<img src="screenshots/10-main-bedroom.jpg" alt="The main bedroom with a wooden bed, a painting and a high timber ceiling" width="100%">

<img src="screenshots/11-second-bedroom.jpg" alt="The second bedroom with a hanging chair in front of the sea" width="100%">

Look round in 360 degrees. The waves keep moving outside the windows.

<sub>The idea: [prompt 8](prompts.md#8-step-into-a-room), [9](prompts.md#9-interior-style) · The logic: [pseudocode 6](pseudocode.md#6-into-a-room)</sub>

<br>

### 6. The large villa

<img src="screenshots/12-great-room.jpg" alt="The great room with a fireplace, green armchairs and wide glass doors" width="100%">

<img src="screenshots/13-ocean-suite.jpg" alt="The ocean suite with a four-poster bed under a wooden ceiling" width="100%">

<img src="screenshots/14-sea-bath.jpg" alt="A stone bath in front of the sea in the evening" width="100%">

A great room with a fire, a suite with a four-poster bed and a bath facing the sea.

<sub>The idea: [prompt 8](prompts.md#8-step-into-a-room), [9](prompts.md#9-interior-style) · The logic: [pseudocode 6](pseudocode.md#6-into-a-room)</sub>

<br>

### 7. Stand on the beach

<img src="screenshots/15-pool-deck.jpg" alt="The pool deck at night, with the moon over the water" width="100%">

<img src="screenshots/16-waters-edge.jpg" alt="The water's edge with foam on wet sand and the sun low over the sea" width="100%">

<img src="screenshots/17-dune-path.jpg" alt="The wooden walk through the dune grass, with a reed sunshade and two loungers" width="100%">

<img src="screenshots/18-jetty.jpg" alt="The bay with its villas seen from the water" width="100%">

The pool deck, the water's edge, the walk through the dunes and a last look back from the water.

<sub>The idea: [prompt 10](prompts.md#10-stand-outside) · The logic: [pseudocode 7](pseudocode.md#7-the-map)</sub>

<br>

### 8. Book a stay

<img src="screenshots/19-book-a-stay.jpg" alt="The booking sheet with villas, calendar, guests and the total price" width="100%">

Choose the villa, the days and the guests, and the price is added up. It is a concept, so nothing is sent anywhere.

<sub>The idea: [prompt 11](prompts.md#11-book-a-stay) · The logic: [pseudocode 8](pseudocode.md#8-booking)</sub>

<br>

### 9. On a phone

<img src="screenshots/20-phone.jpg" alt="Four phone screens: the bay, an open villa, the great room and the bay at night" width="100%">

The same bay and the same rooms, with everything you tap within reach of a thumb.

<sub>The idea: [prompt 12](prompts.md#12-on-a-phone) · The logic: [pseudocode 9](pseudocode.md#9-keeping-it-smooth)</sub>

---

## Make something of your own

1. Look through the [screenshots](screenshots) and pick the part you like most.
2. Read the matching idea in [prompts.md](prompts.md).
3. Try it with your own place, your own houses and your own colours.

<div align="center">

**[See the ideas →](prompts.md)**

</div>
