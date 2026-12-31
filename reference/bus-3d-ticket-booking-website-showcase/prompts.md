# Prompts: build your own Dhamtari Roadways

Short prompts for an AI coding agent, one for each part of the site, in the order to paste them.
They say what to build and the one or two ideas that make it work. The exact numbers are yours to
choose, so your site will not be a copy.

**Tips**

- Paste the master brief first, then one prompt at a time, and check the result before the next.
- Give the agent the matching screenshot from the table below.
- Look at every step on a laptop and on a phone.
- For the hard parts, give the agent the matching part of [pseudocode.md](pseudocode.md).

## What you need to bring

| What | Details |
|---|---|
| Coach model | One real 3D coach with a cabin and a door that opens. A free model, prepared in Blender (prompt 8). |
| Cabin props | A passenger seat, a mattress, a pillow, a folded blanket and a set of truck wheels. Free models, credited to their makers. |
| Sky photo | One HDR panorama of an open place at sunset. A race track works well. Free (CC0). |
| Textures | A few free scanned materials: fabric, velvet, leather, walnut veneer, a floor. |
| Your logo | The artwork as a clean picture, to trace into shapes (prompt 3). |
| Typefaces | One tall condensed display face (Dhamtari Roadways uses Anton), a plain sans, a mono, a serif italic. |
| A short video | Optional: a muted clip for the screens inside the coaches. |

## Contents

| # | Prompt | Screenshot |
|---|---|---|
| 0 | [Master brief](#0-master-brief-paste-this-first) | · |
| 1 | [Fleet, routes and fares](#1-fleet-routes-and-fares) | · |
| 2 | [Design: glass and coach colours](#2-design-glass-and-coach-colours) | · |
| 3 | [The DRD logo drives in on white](#3-the-drd-logo-drives-in-on-white) | — |
| 4 | [Warm-up and quality check behind the white](#4-warm-up-and-quality-check-behind-the-white) | · |
| 5 | [The logo flies into the navbar](#5-the-logo-flies-into-the-navbar) | [02-logo-flight.png](screenshots/02-logo-flight.png) |
| 6 | [Navbar and route picker](#6-navbar-and-route-picker) | [04-route-picker.png](screenshots/04-route-picker.png) |
| 7 | [Sunset race track, light and finish](#7-sunset-race-track-light-and-finish) | · |
| 8 | [One real coach, five coaches](#8-one-real-coach-five-coaches) | · |
| 9 | [Cabins: seats, berths and suites](#9-cabins-seats-berths-and-suites) | [05-cabin.png](screenshots/05-cabin.png) |
| 10 | [Showroom: swipe between coaches](#10-showroom-swipe-between-coaches) | [03-showroom.png](screenshots/03-showroom.png) |
| 11 | [Showroom: the 3D name letters](#11-showroom-the-3d-name-letters) | [03-showroom.png](screenshots/03-showroom.png) |
| 12 | [Showroom: the coach card](#12-showroom-the-coach-card) | [03-showroom.png](screenshots/03-showroom.png) |
| 13 | [Step inside](#13-step-inside) | · |
| 14 | [Inside: walk, top view and decks](#14-inside-walk-top-view-and-decks) | [06-seat-map.png](screenshots/06-seat-map.png) |
| 15 | [Pick a seat: the boarding pass](#15-pick-a-seat-the-boarding-pass) | [07-seat-card.png](screenshots/07-seat-card.png) |
| 16 | [Checkout](#16-checkout) | [08-checkout.png](screenshots/08-checkout.png) |
| 17 | [Payment and e-ticket](#17-payment-and-e-ticket) | [09-ticket.png](screenshots/09-ticket.png) |
| 18 | [Final check](#18-final-check) | [10-mobile.png](screenshots/10-mobile.png) |

---

## 0. Master brief (paste this first)

```text
Build a one-page site to book an overnight coach in 3D, for the operator Dhamtari Roadways (DRD).
Flow: logo loader, showroom of five coaches, walk in, walk the aisle or look from above, sit in a
seat, boarding pass, checkout, payment, e-ticket. Front end only, made-up data, nothing is sent.
Stack: Next.js, React, three.js with React Three Fiber, GSAP, zustand, plain CSS. One 3D canvas.
One small store holds a single "stage", and every camera move and panel follows it.
Set up the project and an empty page with these stages, then wait for the next prompt.
```

---

## 1. Fleet, routes and fares

```text
One data file for five made-up coaches: name, type, layout, tagline, times, prices, amenities,
and a small colour theme each (two background tones, a text tone, a soft accent) for the whole UI.
Five routes between Indian cities, with distance, a fare factor and three boarding and drop points.
Build each coach's seat map from its size: recliners, berths on two decks, or private suites.
Which seats are booked comes from a seeded random number made from route and date, so the same
trip always shows the same map (pseudocode 1). Fares end in 9. Offer the next seven nights.
```

---

## 2. Design: glass and coach colours

```text
Dark glass over the 3D: pills, round icon buttons and big rounded cards with a faint grain.
Cards and buttons take the current coach's theme through a few colour variables, and blend
smoothly to the next coach's colours on a swipe. A thin light runs slowly round the main cards.
Type: Anton for big names, a clean sans for text, a mono for small labels, a serif for taglines
and one italic accent word, like "Review & pay". Seats everywhere: green free, red booked, amber yours.
```

---

## 3. The DRD logo drives in on white

```text
Trace the logo artwork (a coach with a big D R D in front, the name below) into SVG shapes.
Animate it in pure CSS on plain white: the coach and its name drive in together, fast from the
left under a strong sideways motion blur, brake hard, overshoot a touch, and the nose dips.
Then the headlight strip sweeps on and the lamps ignite. After that nothing moves at all until
it flies to the navbar: no shine, no breathing lights. The base style is the finished logo (pseudocode 2).
Draw it as three stacked layers in one space: the mark, the first word, the second word.
```

---

## 4. Warm-up and quality check behind the white

```text
While the logo plays, load models and textures and build all five coaches in small steps, so the
logo never stutters. Then start the showroom behind the white and compile every shader for the
same kind of target the effects draw into, before the first frame (pseudocode 3).
Time real frames and walk down a ladder of quality levels, best first, resolution before effects,
until a frame fits 60 fps (pseudocode 4). Save the level per device (pseudocode 5).
Hold the logo still meanwhile, and keep a time limit so people always get in.
```

---

## 5. The logo flies into the navbar

```text
When the showroom is ready, lift the white first, so the live site is already showing, then fly
the logo into the navbar over it: the mark and the two words travel as three separate layers on
an arc, so the one-line name splits into two stacked lines on the way (pseudocode 6, 7).
Move them with transforms only, so the compositor keeps them smooth while the 3D keeps drawing.
The logo blends to its navbar colours as it goes, then the navbar's own copy takes over.
Never fly over a white page. With reduced motion there is no flight: the navbar logo just appears.
```

---

## 6. Navbar and route picker

```text
A slim top bar over the 3D: the DRD logo in a dark glass pill, a route button in the middle
("Bengaluru ⇄ Goa · Tonight · date"), and "My trips", help and account on the right as small
buttons that only show a friendly note. The route button opens "Where to?" with five routes and
"When?" with seven date chips. A change updates the coach's LED route board and the booked seats.
Inside a coach, show "All coaches" and the coach's name instead.
Hovering the navbar logo revs the coach: the letters lean, speed lines run, a light passes.
```

---

## 7. Sunset race track, light and finish

```text
Park the coaches on an open race track at sunset: project one HDR photo onto a flat ground and a
dome, and light the scene with the same photo. Put a warm sun light where the photo's sun is,
and turn the whole fleet so the low sun sits just right of the view, behind the name letters.
Finish the picture: soft ambient occlusion, bloom, a filmic tone curve, a gentle grade, smoothing,
light sharpening, vignette, very fine grain. Redraw the sun's shadow only when something moves
(pseudocode 8). On big screens, stream a sharper strip of the photo once the page is ready.
```

---

## 8. One real coach, five coaches

```text
Use one real coach model for all five. Turn it so the nose and the door face fixed ways, measure
its floor, door, wheels and length, and write those into each coach's data, so the cabin and the
camera paths fit the real shell (pseudocode 9). For sleepers, remove the stock cabin and stretch
the body above the windows so two decks of berths fit. Paint each livery in the shader from fixed
coach positions: a rising sweep, a pinstripe and "DHAMTARI ROADWAYS" with the name (pseudocode 10).
Keep the model's own door animation, make each wheel spin, add an amber LED route board.
```

---

## 9. Cabins: seats, berths and suites

```text
Fill each cabin from its seat map: real recliner seats, berths with a mattress, pillow, blanket and
a gathered curtain, suites with walnut walls and sliding doors. Add small real things: USB plates,
air vents, bottle holders, screens. Use one instanced mesh per part, and show each place's status
by instance colour: a light strip on the seat, darker fabric when booked (pseudocode 11).
Every screen in every coach plays the same muted video, decoded once. Warm downlights inside.
```

---

## 10. Showroom: swipe between coaches

```text
The first screen: one coach parked on the track in a three-quarter view, the camera drifting a
little with the mouse. Drag, swipe, scroll, arrow keys or the side arrows change coach: the old
one pulls away, the next glides in with its wheels turning by the distance it travels, and it
settles on its springs (pseudocode 12). Ignore new swipes until the move is done.
Show a small "Drag · scroll · swipe" hint. Start on ORION, the coach with both seats and berths.
Prepare the other coaches in idle time after load, so the first swipe never stutters (pseudocode 3).
```

---

## 11. Showroom: the 3D name letters

```text
Behind the coach, its name in huge 3D letters standing on the track, turned most of the way to
the camera, in lacquered metal of the coach's colour that catches the low sun.
The letters rise out of the ground one after another and tip upright, a soft shadow growing under
each. On a swipe the old name sinks in the swipe's direction as the new one rises (pseudocode 13).
Long names shrink to fit. The name sinks into the ground when you step inside.
```

---

## 12. Showroom: the coach card

```text
A wide glass card at the bottom: "03 / 05" with dots, the rating, the tagline with its last
sentence in italics, one line of amenities with "+2", five coach pills and "Step inside Orion".
Below, the figures: coach, layout, departs and arrives (with "+1"), duration, seats left with a bar,
and fare from. Numbers roll to their new value when the coach or the trip changes.
Keep the coach inside the free strip between the top bar and the card, by widening the lens a
little or shifting the picture up (pseudocode 14).
```

---

## 13. Step inside

```text
"Step inside" walks the camera to the door the way a person would: it comes close, the coach's
own door opens, the step lights glow in its accent colour, then it climbs the steps and turns into
the aisle along one smooth curve while the lens widens (pseudocode 15).
Fit the path to each coach's measured floor and door. The door closes behind you.
Inside, switch to drag-to-look starting from exactly where the camera stopped, so nothing jumps.
```

---

## 14. Inside: walk, top view and decks

```text
"Walk inside": drag to look round, and wheel, arrow keys or a slider move you along the aisle.
"Top view": one clipping plane shared by every coach material slices the roof off down to the
chosen deck, and the camera rises until the whole coach fits (pseudocode 16).
From above, every place shows as a flat coloured tile. A bottom tray holds a seat map you can tap,
your picks, the total and "Continue". Hovering a seat shows its number, type and price.
```

---

## 15. Pick a seat: the boarding pass

```text
Click a green seat: the camera walks the aisle and slips in through the seat's open side, never
through a wall, and ends at a passenger's view: turned to the window, or sitting up in a berth
facing its screen (pseudocode 17). A paper boarding pass slides in: route, times, date, fare, the
seat on the stub, a barcode. It tilts with the pointer. Buttons: "Book 4A · ₹1,099",
"Add & pick more", "Back to aisle", and "Not satisfied? See Eclipse" for the next coach up.
```

---

## 16. Checkout

```text
"Review & pay" as a side sheet (a bottom sheet on phones), over an outside view of the coach.
Trip summary, then numbered steps: boarding point, dropping point, passengers, contact, add-ons
(insurance, free cancellation, dinner box), and pay with UPI, card or net banking.
Every field is optional: check only what was typed. A fare summary adds base, add-ons, 5% GST
and a fee (pseudocode 18). "Pay securely" ends it. Say clearly: demo, no real payment.
```

---

## 17. Payment and e-ticket

```text
"Confirming your journey": three steps tick off one by one, then the camera steps back and the
coach drives away down the track. The e-ticket follows: paper with a notched stub, "Booking
confirmed", route, boarding and dropping points, passengers, a PNR, a QR code and a barcode
(pseudocode 19). Buttons: "Book another trip" (the coach rolls back in), "Download / print",
which prints only the ticket, and "Add to calendar", which makes a calendar file in the browser.
```

---

## 18. Final check

```text
Try every stage on a laptop, a weak laptop chip, a phone upright and sideways, and a tablet.
On phones the cards become bottom sheets, the camera lifts the coach above them, and the top view
turns the coach to run up the screen. After the loader, quality may only step down, never up
(pseudocode 20). Check reduced motion, the keyboard, touch, and a clean console.
Then make a production build and measure frame times. Keep the heavy sky strip off phones.
```
