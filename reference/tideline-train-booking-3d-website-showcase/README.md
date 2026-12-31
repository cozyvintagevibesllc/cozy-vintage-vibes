<div align="center">

<img src="screenshots/01-hero.jpg" alt="The first screen: a green engine pulls blue coaches over a long low bridge above a blue sea" width="100%">

# TIDELINE

### See your berth before you book.

A 3D website for booking a train that crosses the sea. You look at the train from above, open a coach, check every berth, go inside, and leave with a ticket.

**The 3D scene was made in Blender. It is a real 3D world, shown in real time.**

**[Screenshots](screenshots)** &nbsp;·&nbsp; **[Prompts](prompts.md)** &nbsp;·&nbsp; **[Pseudocode](pseudocode.md)** &nbsp;·&nbsp; **[How we made it](how-we-made.md)**

</div>

---

## What is in here

| File | What you get |
|---|---|
| 🖼️ **[screenshots](screenshots)** | All 15 pictures in full size |
| 🧩 **[prompts.md](prompts.md)** | 11 prompts with the idea behind each part |
| ⚙️ **[pseudocode.md](pseudocode.md)** | The logic part by part, written like code |
| 📖 **[how-we-made.md](how-we-made.md)** | The short story behind the site |

> **This is a simplified overview.** The source code, the exact prompts and the exact methods are private and are not in this repo. It is here to give you ideas for your own site, not to rebuild this one.

---

## The visit in one line

<div align="center">

**The name rises from the water** &nbsp;→&nbsp; **The train crosses the sea** &nbsp;→&nbsp; **Pick a class** &nbsp;→&nbsp; **Open a coach** &nbsp;→&nbsp; **Choose a berth** &nbsp;→&nbsp; **Go inside** &nbsp;→&nbsp; **Add passengers** &nbsp;→&nbsp; **Get the ticket**

<table>
<tr>
<td align="center" width="280"><h2>5</h2>classes to book</td>
<td align="center" width="280"><h2>4</h2>trains a day</td>
<td align="center" width="280"><h2>4</h2>times of day</td>
</tr>
</table>

</div>

---

## Take the tour

### 1. Across the sea

<img src="screenshots/02-the-long-bridge.jpg" alt="The train from above on a long low bridge, with foam around the stone piers" width="100%">

A real looking Indian train on a long, low bridge. Drag to look at it from every side.

<sub>The idea: [prompt 2](prompts.md#2-the-opening), [3](prompts.md#3-train-bridge-and-sea) · The logic: [pseudocode 1](pseudocode.md#1-from-name-to-sea)</sub>

<br>

### 2. Four trains, four skies

<img src="screenshots/03-sunset.jpg" alt="The train on the bridge in low golden light" width="100%">

<img src="screenshots/04-night.jpg" alt="The train at night with lit windows and headlights" width="100%">

Pick another train and the whole place changes to the hour it crosses the sea.

<sub>The idea: [prompt 4](prompts.md#4-four-times-of-day) · The logic: [pseudocode 2](pseudocode.md#2-choosing-the-train)</sub>

<br>

### 3. Choose a coach

<img src="screenshots/05-choose-a-coach.jpg" alt="The train from above with coach numbers, free berths and five classes with their fares" width="100%">

Every coach shows its number and its free berths. Every class shows its fare.

<sub>The idea: [prompt 5](prompts.md#5-choose-a-coach) · The logic: [pseudocode 3](pseudocode.md#3-choosing-a-class)</sub>

<br>

### 4. Open it and check every berth

<img src="screenshots/06-open-coach.jpg" alt="An open three tier coach from above, with a plan of all its berths below" width="100%">

<img src="screenshots/09-first-class-coach.jpg" alt="The open first class coach with its wooden cabins" width="100%">

<img src="screenshots/11-chair-car.jpg" alt="The open chair car with rows of seats" width="100%">

The roof opens and you see all berths: free, taken or yours. Tap one in the coach or in the plan.

<sub>The idea: [prompt 6](prompts.md#6-open-a-coach), [7](prompts.md#7-pick-a-berth) · The logic: [pseudocode 4](pseudocode.md#4-opening-a-coach), [5](pseudocode.md#5-picking-a-berth)</sub>

<br>

### 5. Go inside

<img src="screenshots/07-sleeper-bay.jpg" alt="Inside a sleeper bay with blankets on the berths and the sea outside the window" width="100%">

<img src="screenshots/08-ac-two-tier.jpg" alt="An upper berth in a two tier coach, coloured lime because it is chosen" width="100%">

<img src="screenshots/10-first-class-cabin.jpg" alt="A first class cabin with a ladder and the sea outside" width="100%">

<img src="screenshots/12-chair-car-inside.jpg" alt="The chair car from a seat, with the chosen seat in lime" width="100%">

Go down to your own berth, look round and see the view you will wake up to.

<sub>The idea: [prompt 8](prompts.md#8-go-inside) · The logic: [pseudocode 6](pseudocode.md#6-going-inside)</sub>

<br>

### 6. Passengers and ticket

<img src="screenshots/13-passengers.jpg" alt="The passenger form beside the open coach, with the fare" width="100%">

<img src="screenshots/14-ticket.jpg" alt="The finished ticket with a window through which the train is seen" width="100%">

A short form, a clear fare, and a ticket you can save. It is a concept: no real ticket is booked and nothing is paid.

<sub>The idea: [prompt 9](prompts.md#9-passengers), [10](prompts.md#10-the-ticket) · The logic: [pseudocode 7](pseudocode.md#7-booking)</sub>

<br>

### 7. On a phone

<img src="screenshots/15-phone.jpg" alt="Four phone screens: the train, the coaches, an open first class coach and the ticket" width="100%">

The same train and the same berths, with the plan standing upright under your thumb.

<sub>The idea: [prompt 11](prompts.md#11-on-a-phone) · The logic: [pseudocode 8](pseudocode.md#8-on-every-screen)</sub>

---

## Make something of your own

1. Look through the [screenshots](screenshots) and pick the part you like most.
2. Read the matching idea in [prompts.md](prompts.md).
3. Try it with your own vehicle, your own place and your own colours.

<div align="center">

**[See the ideas →](prompts.md)**

</div>

<sub>Credit: the gulls in the pictures are "Seagull" by Dayvable (CC BY 4.0). The train line, times and fares are made up.</sub>
