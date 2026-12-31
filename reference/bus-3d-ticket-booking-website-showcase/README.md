<div align="center">

<img src="screenshots/03-showroom.png" alt="ORION parked on a race track at sunset, its name in tall 3D letters behind it and the booking card below" width="100%">

# DHAMTARI ROADWAYS

### Book your overnight coach in 3D.

Five coaches on a race track at sunset. Swipe between them, walk in through the door, lift the roof off, sit in your seat and book it, all in one page.

**[Prompts](prompts.md)** &nbsp;·&nbsp; **[Pseudocode](pseudocode.md)** &nbsp;·&nbsp; **[How we made it](how-we-made.md)** &nbsp;·&nbsp; **[Screenshots](screenshots)**

`Next.js` &nbsp; `React` &nbsp; `three.js` &nbsp; `React Three Fiber` &nbsp; `GSAP` &nbsp; `zustand` &nbsp; `Plain CSS`

</div>

---

## What is in here

| File | What you get |
|---|---|
| 🧩 **[prompts.md](prompts.md)** | 19 short prompts for an AI coding agent, one for each part, in the order to paste them |
| ⚙️ **[pseudocode.md](pseudocode.md)** | The logic behind 20 moving parts, in plain steps |
| 📖 **[how-we-made.md](how-we-made.md)** | The whole story: decisions, design, models, speed, phones, testing |
| 🖼️ **[screenshots](screenshots)** | All 9 screens in full size |

> **The source code is private and is not in this repo.** Everything here is for building your own version.

---

## The page in one scroll

<div align="center">

**The logo drives in** &nbsp;→&nbsp; **The white lifts, the logo flies to the navbar** &nbsp;→&nbsp; **Five coaches on a race track** &nbsp;→&nbsp; **Pick a route and a night** &nbsp;→&nbsp; **Step inside** &nbsp;→&nbsp; **Walk the aisle or lift the roof** &nbsp;→&nbsp; **Sit in your seat** &nbsp;→&nbsp; **Review and pay** &nbsp;→&nbsp; **The coach drives off, your e-ticket arrives**

<table>
<tr>
<td align="center" width="280"><h2>5</h2>coaches</td>
<td align="center" width="280"><h2>1</h2>real coach model behind all five</td>
<td align="center" width="280"><h2>5 × 7</h2>routes and nights to pick</td>
</tr>
<tr>
<td align="center"><h2>~1,100</h2>traced points in the logo</td>
<td align="center"><h2>1</h2>backflip into the navbar</td>
<td align="center"><h2>11 → 52</h2>fps on a laptop chip</td>
</tr>
</table>

</div>

---

## Take the tour

### Arrive, choose, step in

- **1 · The logo flies in.** Behind the white, the showroom warms up and picks the best quality this device can hold at 60 fps. Then the bus crouches, kicks the white away and backflips into the navbar over the live site.<br><sub>Build it: [prompt 3](prompts.md#3-the-drd-logo-drives-in-on-white), [4](prompts.md#4-warm-up-and-quality-check-behind-the-white), [5](prompts.md#5-the-logo-flies-into-the-navbar) · How it works: [pseudocode 2](pseudocode.md#2-the-logo-drives-in), [3](pseudocode.md#3-warm-up-before-the-first-frame), [4](pseudocode.md#4-calibrate-on-real-frames), [6](pseudocode.md#6-the-logo-flies-to-the-navbar), [7](pseudocode.md#7-handing-over-to-the-navbar)</sub>
- **2 · Five coaches on a race track.** Drag, swipe or scroll: the next coach glides in on turning wheels, its name rises out of the track in huge lacquered letters, and the site takes on its colours. One real coach model is behind all five.<br><sub>Build it: [prompt 8](prompts.md#8-one-real-coach-five-coaches), [10](prompts.md#10-showroom-swipe-between-coaches), [11](prompts.md#11-showroom-the-3d-name-letters), [12](prompts.md#12-showroom-the-coach-card) · How it works: [pseudocode 9](pseudocode.md#9-one-coach-model-five-coaches), [12](pseudocode.md#12-swipe-roll-out-roll-in), [13](pseudocode.md#13-letters-rise-and-sink), [14](pseudocode.md#14-keep-the-coach-in-the-free-strip)</sub>
- **3 · Pick a route and a night.** Five routes between Indian cities and the next seven nights. The same trip always shows the same booked seats.<br><sub>Build it: [prompt 1](prompts.md#1-fleet-routes-and-fares), [6](prompts.md#6-navbar-and-route-picker) · How it works: [pseudocode 1](pseudocode.md#1-seat-map-from-a-seed)</sub>
- **4 · Step inside.** The camera walks in through the coach's own door and up the steps into the aisle. Drag to look around.<br><sub>Build it: [prompt 9](prompts.md#9-cabins-seats-berths-and-suites), [13](prompts.md#13-step-inside) · How it works: [pseudocode 11](pseudocode.md#11-seat-colours-without-new-draws), [15](pseudocode.md#15-walk-in-through-the-door)</sub>

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/02-logo-flight.png" alt="The logo backflipping into the navbar over the live showroom" width="100%"><br><sub><b>1</b> · The logo flies in</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/03-showroom.png" alt="A coach parked on the track with its name in 3D letters and the coach card" width="100%"><br><sub><b>2</b> · Five coaches</sub></td>
</tr>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/04-route-picker.png" alt="The route picker with five routes and seven date chips" width="100%"><br><sub><b>3</b> · Route and night</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/05-cabin.png" alt="Inside a coach, looking down the aisle" width="100%"><br><sub><b>4</b> · Step inside</sub></td>
</tr>
</table>

<br>

### Sit down and book

- **5 · Lift the roof.** Top view slices the roof off down to the deck you choose. Every place becomes a tile: green free, red booked, amber yours.<br><sub>Build it: [prompt 14](prompts.md#14-inside-walk-top-view-and-decks) · How it works: [pseudocode 16](pseudocode.md#16-look-walk-and-cut-away-the-roof)</sub>
- **6 · Sit in your seat.** Click a seat and the camera walks the aisle and slips into it, never through a wall. A paper boarding pass slides in.<br><sub>Build it: [prompt 15](prompts.md#15-pick-a-seat-the-boarding-pass) · How it works: [pseudocode 17](pseudocode.md#17-into-the-seat-along-the-aisle)</sub>
- **7 · Review and pay.** Boarding and dropping points, passengers, add-ons, UPI, card or net banking, and a fare summary with GST. A demo: no real payment is taken.<br><sub>Build it: [prompt 16](prompts.md#16-checkout) · How it works: [pseudocode 18](pseudocode.md#18-fares-and-the-bill)</sub>
- **8 · Your e-ticket.** The coach drives off down the track, and your e-ticket arrives with a PNR, a QR code and a barcode.<br><sub>Build it: [prompt 17](prompts.md#17-payment-and-e-ticket) · How it works: [pseudocode 19](pseudocode.md#19-pay-drive-off-ticket)</sub>

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/06-seat-map.png" alt="Top view of the coach with the roof cut away and every seat a coloured tile" width="100%"><br><sub><b>5</b> · Lift the roof</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/07-seat-card.png" alt="A paper boarding pass over the view from the chosen berth" width="100%"><br><sub><b>6</b> · Sit in your seat</sub></td>
</tr>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/08-checkout.png" alt="The Review and pay sheet next to the coach" width="100%"><br><sub><b>7</b> · Review and pay</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/09-ticket.png" alt="The e-ticket with route, passengers, PNR and QR code" width="100%"><br><sub><b>8</b> · Your e-ticket</sub></td>
</tr>
</table>

<br>

### On a phone

- **9 · On a phone.** The cards become bottom sheets, and the camera lifts the coach so it always sits above them.<br><sub>Build it: [prompt 18](prompts.md#18-final-check) · How it works: [pseudocode 14](pseudocode.md#14-keep-the-coach-in-the-free-strip), [20](pseudocode.md#20-after-landing-only-step-down)</sub>

<div align="center">
<img src="screenshots/10-mobile.png" alt="The showroom on a phone, with the coach card as a bottom sheet" width="40%"><br>
<sub><b>9</b> · On a phone</sub>
</div>

---

## Smooth on a laptop chip too

Measured on a production build, on a laptop with Intel UHD graphics at 1440 × 900:

| | Before | After |
|---|:---:|:---:|
| Showroom frame rate | about 11 fps | **about 52 fps** |

Phone emulation held 55 to 60 fps, and a first visit is ready in about 13 seconds, logo intro included. What made the difference is in [how-we-made.md](how-we-made.md#6-making-it-fast).

---

## Build your own

1. **Collect your models, sky photo and textures.** The list is at the top of [prompts.md](prompts.md).
2. **Paste the master brief** into your AI coding agent. It sets the rules for the whole project.
3. **Go prompt by prompt,** in order. Give the agent the matching screenshot each time.
4. **Keep [pseudocode.md](pseudocode.md) in the project,** so the agent can look up the difficult parts.
5. **Check every step** on a laptop and on a phone before you paste the next prompt.

It does not have to be coaches. Trains, planes, cinemas or hotel rooms work the same way: one good model, a camera that moves like a person, and a seat you can sit in.

<div align="center">
<br>

**Start here → [prompts.md](prompts.md)**

</div>
