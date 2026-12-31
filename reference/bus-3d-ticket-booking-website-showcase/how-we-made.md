# How we made Dhamtari Roadways

Dhamtari Roadways is a one-page site for booking a seat on an overnight coach. The idea in one sentence: **pick your seat the way you would at the bus stand: look at the coach, step inside and sit down.** Five coaches stand on a race track at sunset. You swipe between them, walk in through the door, look down the aisle or lift the roof off, sit in a seat, and book it.

This document explains how it was put together. There is no source code here. The mechanics are in [pseudocode.md](pseudocode.md). To build it yourself with an AI coding agent, use [prompts.md](prompts.md).

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/03-showroom.png" alt="ORION parked on the race track at sunset, its name in tall 3D letters behind it and the booking card below" width="100%"><br><sub>The showroom</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/09-ticket.png" alt="The e-ticket with route, passengers, PNR and QR code" width="100%"><br><sub>The e-ticket at the end</sub></td>
</tr>
</table>

## Contents

1. [The stack](#1-the-stack)
2. [Five decisions that shaped everything](#2-five-decisions-that-shaped-everything)
3. [The design](#3-the-design)
4. [Section by section](#4-section-by-section)
5. [Preparing the models, pictures and video](#5-preparing-the-models-pictures-and-video)
6. [Making it fast](#6-making-it-fast)
7. [Phones and tablets](#7-phones-and-tablets)
8. [How it was tested](#8-how-it-was-tested)
9. [What we would tell someone starting today](#9-what-we-would-tell-someone-starting-today)

---

## 1. The stack

| Layer | Tool |
|---|---|
| Framework | Next.js 16 (App Router) and React 19, a single page |
| 3D | three.js through React Three Fiber, a few of our own shaders |
| Picture finish | The postprocessing library: N8AO ambient occlusion, bloom, SMAA, plus our own exposure, grade and sharpening passes |
| Motion | GSAP for every camera move, rolling coach and counting number; pure CSS for the logo |
| State | zustand: one small store that holds the current stage |
| Scroll | Lenis, only inside the checkout sheet |
| Styling | Plain CSS in two files: one for the app, one for the logo |
| Type | Anton, Geist, Geist Mono and Instrument Serif |
| Ticket | A small QR code library |

Left out on purpose: no backend, no database, no payment provider, no CSS framework, no physics engine. Every coach, route, price and booked seat is made up and lives in the browser. Nothing you type is sent anywhere.

---

## 2. Five decisions that shaped everything

### The camera is a passenger
The whole site is one chain of stages: loading, showroom, entering, cabin, seat, checkout, paying, ticket. Each stage owns one camera move, and the camera moves like a person. It walks to the door, climbs the steps, walks the aisle and slips into a seat from its open side. It never flies through a wall or the roof. Where a cut can't be avoided (leaving a coach, going to checkout), a short dip to black hides it: 0.4 seconds down, a moment of black, 0.7 seconds back up.

### One real coach for five coaches
All five coaches use the same free 3D model of a modern touring coach. Two coaches keep the model's own cabin and only get our seats. The three sleepers have their cabin removed and the body stretched above the windows, which lifts the roof by 30 cm so two decks of berths fit. The model is measured when it loads, and those numbers drive the seat map and every camera path. Paint, livery, interior and lighting make the five feel different.

### The logo is the loading screen
There is no progress bar. The DRD logo drives in on plain white, drawn in SVG and moved by CSS alone. While it plays, the site loads and builds all five coaches. Then it keeps the logo still while the heaviest work happens behind the white, so a hitch has nothing to show up on. Then the white lifts first, and the logo flies into the navbar over the live site. One strict rule: the logo never flies over a white page.

### Measure the device, don't guess it
Guessing from "phone or laptop" gets it wrong too often. The site times real frames of the real showroom behind the white, picks the best quality that holds 60 frames a second, and remembers the answer for the next visit. Nobody sees the picture change in use.

### Draw nothing nobody sees
The 3D loop draws nothing while the logo plays its intro on the white. The sun's shadow is redrawn only when something moves. The in-cabin video pauses when the tab is hidden. Phones never download the biggest sky picture.

---

## 3. The design

**Colours.**
- The logo on white uses its original artwork colours: a blue gradient from `#0b72ad` to `#0a2a60`, the name in `#11306b`, LEDs in `#2fc4ff`.
- In the navbar it switches to a night set: `#a8e3ff` to `#3b78ff`, the name in white. The switch is a 0.9-second blend, so you see it change as the white lifts.
- The page sits on a warm near-black, `#0b0806`, with warm white text, `#f7f4ef`.
- Each coach has its own theme of two background tones, a text tone and an accent. The livery on the body, the 3D letters, the cards and the buttons all take it, so one swipe recolours the whole site: ZEPHYR teal (`#0f9b8e`), VOLT blue (`#1474c4`), ORION navy with a gold accent (`#2a4fa6`, `#f2c46d`), ECLIPSE red (`#c21b32`), MONARCH walnut and champagne (`#8a6a3c`, `#f3d9a4`).
- Seats have the same three colours everywhere: free `#3cf08f`, booked `#ff4b5c`, your pick `#ffc64a`.
- The boarding pass and the ticket are paper, `#f6f2ea`, with dark ink, `#15130f`.

**Type.** Anton, a tall condensed face, for coach names, the 3D letters and the livery. Geist for text, Geist Mono for small labels. Instrument Serif sets each coach's tagline, its last sentence in italics and in the accent colour, and one warm italic word here and there: "Review *& pay*", "Not *satisfied?*".

**Shapes.** Controls are dark glass pills with a strong blur. Big cards carry a faint grain and a soft gradient made from the coach's colours, and a thin light runs once round their edge every 10 seconds. The pass and the ticket have punched notches, a dotted tear line, a thin rainbow foil strip and a highlight that follows the pointer.

**Motion.** One soft ease-out for nearly everything, and a springy one for pills and the navbar logo. Numbers roll to their new value. Main buttons lean a few pixels towards the pointer.

---

## 4. Section by section

### Loader: the logo drives in
A white screen with the logo, up to 420 px wide. The logo was traced from the original artwork at four times its size and simplified to polygons: about 1,100 points in all. It is drawn as three stacked SVG layers (the mark, DHAMTARI, ROADWAYS) that line up as one logo.

The timeline, in seconds after the page opens:
- **0.1:** the whole logo drives in fast from the left, leaning forward: the coach with its big D R D, and the name DHAMTARI ROADWAYS with it, on the same curve. A copy of each part with a strong sideways blur rides along while it is fast and is gone before it stops. A burst of speed lines trails behind.
- **About 0.7:** it brakes: it overshoots its spot a little, rolls back and stands still by 1.1 s. From 0.6 s the coach's nose dips on the suspension and settles, like a real coach braking.
- **0.6:** the headlight strip sweeps on, and from 0.9 s the lamps ignite with a flare, a small star and a light ring.

Then nothing moves at all: no light sweep, no shine, no breathing lamps. The logo stands completely still until it flies to the navbar. Even with everything cached, the showroom only starts behind the white after at least 1.7 seconds, and the logo flies as soon as the scene is ready. Meanwhile the models and textures load, then the five coaches are built, one small step per frame, so the logo never stutters. A screen reader hears the loading progress; the eye only sees the logo.

### Behind the white: warm-up and the quality check
Next the showroom starts behind the white. The speed lines and the glow under the coach fade out in 0.3 s, so the logo holds still. Then:

1. **Every shader is compiled at once, before the first frame.** The trick is to compile them for the same kind of picture the effects draw into (a half-float target). Compile them for the screen instead and the first real frame quietly compiles everything again, one by one, and the page freezes for seconds.
2. **Real frames are timed.** The budget is 17.5 ms a frame: 60 frames a second with a little room. The check waits until no frame has taken over 150 ms for 0.6 s, times 24 frames, drops the fastest and slowest 15% and averages the rest. If it is far over after 8 frames, it stops early.
3. **The quality ladder is walked down,** best first. Up to eight levels: full effects at the screen's own pixel density (at least 1.25 times, at most 2), then at 1 time, then lighter effects at up to 1.75 times, 1 time and 0.85, then the lightest at up to 1.25, 1 and 0.75. Sharpness goes before effects, because at a slightly lower resolution the picture still looks right. Levels that the pixel count already predicts to be too slow are skipped. At most five tries, within 14 seconds.
4. **The answer is saved** in the browser's local storage, under the graphics chip's name, the screen size, the pixel ratio and the device's top level, together with the ladder itself. Next time the check only confirms it. If storage is blocked, it is simply a first visit again.

Integrated Intel graphics skip straight to the first level with lighter effects, because the ambient occlusion pass alone is too heavy for them. If the 3D never gets ready at all (no WebGL, a lost context), a 25-second safety net still lets people in.

### The flight to the navbar
When the check is done, the white goes first, so the live showroom is already showing when the logo moves: the bus crouches on the road and kicks the white away.

Then the logo leaps over the live showroom: one backflip while it shrinks into the navbar lockup, about 0.7 s in the air, and it lands exactly on the navbar's own copy. The logo film is drawn on a canvas by a worker thread, so compiling and drawing the 3D behind it can never make it stutter.

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/02-logo-flight.png" alt="The logo backflipping into the navbar over the live showroom" width="100%"><br><sub>The logo backflips into the navbar</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/04-route-picker.png" alt="The route picker open over the showroom, with five routes and seven date chips" width="100%"><br><sub>The route picker</sub></td>
</tr>
</table>

When it lands, the navbar's own copy of the logo takes over in the same spot and the loader is removed. With reduced motion there is no flight: the white goes and the navbar logo is simply there.

In the navbar the logo sits in a dark glass pill, 38 px tall. Hover it and the coach revs: the D R D lean forward, the coach edges ahead, speed lines run, a flare and a light pass, and the name does a small wave.

### Top bar and route picker
The route button in the middle opens "Where to?" and "When?".

- **Five routes:** Bengaluru to Goa (560 km), Bengaluru to Hyderabad (575 km), Chennai to Bengaluru (345 km), Mumbai to Goa (590 km) and Chennai to Kochi (690 km). Each has three boarding and three dropping points, and a factor for fares and travel time.
- **Seven nights** from today, the first two named "Tonight" and "Tomorrow".
- A change updates the amber dot-matrix route board on every coach, the welcome screen inside, and which seats are booked. The booked seats come from a seeded random number made of route and date, so the same trip always shows the same map. Window places are a little more often taken.
- "My trips", help and account only show a short friendly note. This is a demo.

### The showroom
**The place.** A real race track at sunset, from one free HDR photo. A custom shader projects it onto a flat ground and a dome, so the coach really stands on the track, and the same photo lights the scene. A warm sun light sits at the photo's brightest point, and the whole fleet is turned so the sun is 13° right of centre, just behind the name letters. A light warm haze settles over the far ground. Close to the lens, fine asphalt and grass grain is mixed into the photo and fades out between 10 and 42 m away, so the ground stays sharp at your feet. On laptops, after the logo has landed, a 12,288-pixel-wide strip of the track and the horizon streams in for a sharper backdrop.

**The coaches.** Prices are from Bengaluru to Goa.

| Coach | What it is | Leaves, from |
|---|---|---|
| ZEPHYR | A/C semi-sleeper, 2+2 recliners | 20:15, ₹899 |
| VOLT | Electric semi-sleeper, 2+1 recliners | 21:00, ₹1,149 |
| ORION | Recliners below, berths above | 21:30, ₹1,099 |
| ECLIPSE | A/C sleeper, berths on both decks | 22:00, ₹1,599 |
| MONARCH | Private suites with sliding walnut doors | 22:30, ₹3,299 |

The site opens on ORION, the one with both seats and berths.

**Swiping.** Drag more than 60 px, scroll, use the arrow keys, the side arrows or a coach pill. The old coach speeds away 48 m in 1.05 s. The next one starts 46 m away, sets off 0.42 s later and glides in for 1.55 s, then tips a little and springs back on its suspension. The wheels turn by the distance travelled divided by their 0.52 m radius, so they never slide. While a coach is moving, new swipes are ignored, and scrolling can change the coach at most once every 1.3 s.

**The letters.** The coach's name in 3D letters 11 m tall and 2.2 m deep, 14 m behind the coach, turned most of the way to the camera. They are lacquered metal in the coach's colour, with a clear coat that flares where the low sun rakes across. Each letter starts below the track, tipped back, and rises one after another with a soft shadow growing under it. On a swipe the old name sinks in 0.7 s and the new one rises over 1.3 s. Names wider than 29 m shrink to fit.

**The card.** "03 / 05" with dots, the rating and number of reviews, the tagline with its last sentence in italics, amenities with "+2" for the rest, five coach pills, and "Step inside Orion". Below are six figures: coach, layout, departs and arrives (with "+1" after midnight), duration, seats left with a bar, and fare from. The fare counts up from 60% of its value.

**Keeping the coach in view.** The page measures the free strip between the top bar and the card. If the coach would not fit, the lens widens, up to 1.45 times. If its wheels would sit behind the card, the picture shifts up without moving the camera. Both are worked out from one outline that covers all five coaches, so the shot doesn't jump between them. The mouse moves the camera up to 0.55 m for a little depth, and on the first arrival it pushes in slowly over 2.8 s.

### Step inside
"Step inside" is a 6-second walk. The camera comes up to the door (1.6 s), the model's own door animation opens it, the step lights glow in the coach's accent colour, then the camera follows one smooth curve through the doorway, up the steps and into the aisle while the lens widens from 30° to 64°. The path is lifted to match the real coach's floor. The name letters sink into the track, and the door closes behind you.

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/05-cabin.png" alt="Inside a coach, looking down the aisle between the seats" width="100%"><br><sub>Inside, down the aisle</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/06-seat-map.png" alt="Top view with the roof cut away, every seat a coloured tile" width="100%"><br><sub>Top view, roof cut away</sub></td>
</tr>
</table>

### Inside the coach
**Walk inside.** Drag to look all the way round. The wheel, the arrow keys, W and S, or a slider in the tray move you along the aisle at eye height. Click a booked seat and a short note says so; click a green one and you sit in it.

**What is in there.** The recliners are real seats, one place cut from the model's own double seat. Berths have a real mattress, pillow and folded blanket, scaled to each berth, and a curtain gathered on a rail. MONARCH's suites have walnut walls and sliding doors. There are USB plates, air vents, bottle holders, seat-back screens and berth TVs, and every screen plays the same muted video, decoded once. Four warm downlights hang along the aisle. Inside, the sky light fades to 45% and the exposure opens up a little, the way your eyes adapt.

**Top view.** The roof is cut away by one clipping plane that every coach material shares, lowered to the deck you chose. The camera rises until the whole coach fits, between 11 and 16.5 m above the roof (up to 21 m on a tall phone). From above, every place becomes a flat tile in its seat colour, and the berth curtains are hidden. The tiles are kept just under the bloom threshold, so they stay crisp, while the seat lights at eye level glow.

The tray at the bottom has the legend (Available, Booked, Your pick), a seat map you can tap, seats left, your picks, the total and "Continue". You can book up to six seats at a time.

### Your seat and the boarding pass
The camera walks along the aisle, rises or crouches to the seat's eye height while still in the aisle, slips in through the open side and settles: at a recliner, seated and turned towards the window; in a berth, sitting up against the pillow and looking down the bed at its TV. The trip takes between 1.7 and 4.2 seconds, depending on the distance, and "Back to aisle" walks the same way out.

<table>
<tr>
<td width="50%" align="center" valign="top"><img src="screenshots/07-seat-card.png" alt="A boarding pass for one berth over the view from that berth" width="100%"><br><sub>The boarding pass</sub></td>
<td width="50%" align="center" valign="top"><img src="screenshots/08-checkout.png" alt="The Review and pay sheet with boarding points, passengers and payment" width="100%"><br><sub>Review and pay</sub></td>
</tr>
</table>

A paper boarding pass slides in: route codes and times, date, boarding point, window or aisle, fare, and the seat number on the stub with a seal and a barcode made from the seat. It tilts up to 8° with the pointer. Buttons: "Book 4A · ₹1,099", "Add & pick more", "Back to aisle", and "Not *satisfied?* See Eclipse", which dips to black and walks you into the next coach up.

### Checkout
The camera steps outside to a three-quarter view of the coach and the sheet "Review & pay" opens.

- Boarding point and dropping point, each with its time.
- Passengers: name, age and Male, Female or Other per seat.
- Contact for the e-ticket: mobile number and email.
- Add-ons: travel insurance (₹29 per passenger, on by default), free cancellation (₹99, until 6 hours before) and a dinner box (₹149 per passenger).
- Pay with UPI, card or net banking. The card number groups itself in fours, and the expiry gets its slash.
- Fare summary: base fare, add-ons, GST at 5%, a ₹49 convenience fee and the total.

Every field is optional, and only what you typed is checked. Under the payment options it says: demo checkout, no real payment is taken.

### Payment and ticket
"Confirming your journey" ticks off three steps at 0.7, 1.5 and 2.3 seconds: payment authorised, seats locked on the coach, issuing your e-ticket. Then the camera eases back and the coach speeds away down the track over 4.6 seconds. The ticket appears 2.6 seconds in, once the coach has pulled away.

The e-ticket has the coach, "Booking confirmed", route, boarding and dropping points, passengers, the amount paid, a ten-character PNR made only of letters and digits that can't be mixed up, a QR code and a barcode. "Show this at the door. Boarding closes 10 min before departure." "Download / print" prints only the ticket, "Add to calendar" makes a calendar file in the browser, and "Book another trip" rolls the coach back into the showroom.

---

## 5. Preparing the models, pictures and video

- **The coach.** A free model of a modern touring coach from Sketchfab, kept with its own part names, materials and door animation, and compressed with Draco to about 8 MB. Its wheels came as one mesh per axle group, so they are split into one piece per hub when the site loads, and each tyre gets a dull rubber look instead of the mirror-like original. Sharper wheels come from a separate truck wheel model: single on the front axle, doubles behind.
- **Cabin props.** Small Blender scripts cut one passenger place out of the coach's double seat, and scale the mattress, pillow and blanket to a 1-metre cube, so each berth can stretch them to its exact size. The berth curtain is made by a cloth simulation in Blender: a flat panel hung from hooks gathered onto a rail, with gravity and self-collision forming the folds.
- **Licences.** All models are free, under CC BY 4.0 or Sketchfab's free licence, and are credited to their makers.
- **Sky.** A free (CC0) HDR photo of a race track at sunset. A 2k version lights the scene and loads first. For laptops, a strip from 40° below to 12° above the horizon was cut from the 16k original into a 12,288-pixel JPEG of about 2.5 MB.
- **Textures.** Free scanned sets with colour, bumps and roughness: patterned fabric, velvet, jacquard, leather, walnut veneer, laminate floor, rubber tiles. The walnut is mapped by position in metres, so its grain runs along the coach on every face, even on stretched boxes.
- **3D type.** Anton was turned into a 3D typeface file with a short script.
- **Video.** Cut to 854 × 480 at 24 frames, no sound, a keyframe every 2 seconds, and trimmed so the browser's own loop can repeat it without any seeking. If a browser blocks autoplay, it starts at the first tap. If it stalls, it is nudged or reloaded at the same spot.

---

## 6. Making it fast

Measured on a production build, on a laptop with Intel UHD graphics at 1440 × 900:

| What we measured | Before | After |
|---|---|---|
| Showroom frame rate | about 11 fps | about 52 fps |

After the work, on the same build:
- **Phone emulation:** a steady 55 to 60 fps.
- **First visit, ready to use:** about 13 seconds, logo intro included.

What made the difference:

| Problem | Fix |
|---|---|
| The first frames froze for seconds while shaders compiled one by one | All shaders compiled at once behind the white, for the same picture target the effects use |
| A laptop chip could not hold the full look, and ambient occlusion cost it the most | Real frames timed on the real scene, then a ladder down: sharpness first, effects second |
| Checking again on every visit made the loader longer | The level is saved per device and only confirmed next time |
| The logo has to fly smoothly over a live 3D site | Each layer moves by transform only, so the compositor runs the flight even when the page is busy |
| Building five coaches could block the page | One step per frame, while the logo plays |
| Decoding the sky photo on the main thread made the intro logo stutter | It is decoded in a Web Worker, with the very same pixels, and falls back to the main thread if workers are missing |
| The fabric and wood pictures were decoded in the middle of their first draw | Each one is decoded off the main thread as soon as it has loaded |
| The first swipe to each coach stalled on shaders and texture uploads | Once the logo has landed, the coaches not on show are warmed in idle time (below) |
| The sun's shadow was redrawn every frame | Only when something moves, plus a slow heartbeat; half rate on lower levels |
| A huge sky picture could land in the middle of the intro | It streams only after the logo has landed, only on laptops |
| Quality jumping up and down in use looks like a glitch | Once the logo has landed it can only step down, one level, after a long slowdown |
| The seat tooltip laid out the page every frame | It moves by transform, and only while it is visible |

**Warming the other coaches.** Only one coach is on show, so the other four would be compiled and uploaded at the moment you first swipe to them. Instead, once the logo has landed, the browser's idle time is used in short slices: the coaches one swipe away first, their materials compiled with the scene's real lights, the shader programs finished off, then their textures uploaded. It stands aside while you touch, drag or scroll, and stops once every coach is ready.

---

## 7. Phones and tablets

- **Starting level.** Touch screens and small screens start with lighter effects, and weak phones with the lightest. The quality check then confirms or lowers it, as on a laptop.
- **Showroom.** Under 640 px wide the card becomes a bottom sheet. The route picker moves to its own row under the logo, the figures drop to four (departs, duration, seats left, fare), the coach pills scroll sideways and centre the chosen one, and "Step inside" becomes a full-width button.
- **Camera.** On screens narrower than 3:2 the lens widens part of the way, and on an upright phone the picture shifts up by 15% of the screen, so the coach sits above the sheet.
- **Inside.** The tray becomes a bottom sheet with a smaller seat map. In the top view the coach turns to run up the screen, and you drag up and down to slide along it.
- **Phones held sideways.** The card shrinks to one row of controls, because the coach needs the height.
- **Touch.** Buttons are at least 44 px. The pass tilt and the leaning buttons only work with a mouse. Notches and home bars are kept clear.
- **Reduced motion.** The logo appears finished, there is no flight, numbers jump to their value and the decorative motion stops.
- **Data.** Phones skip the big sky strip and the larger sky photo.

---

## 8. How it was tested

- The site has small debug hooks for the store, the camera, the fleet and the quality level. A script can jump to any stage and take the same screenshot every time, and frame times can be recorded through the loader and the flight.
- The numbers above come from a production build, not the development server, on a laptop with integrated Intel graphics and in phone emulation.
- And by eye, again and again: a script can tell that a coach is on screen, but not that it looks parked.

---

## 9. What we would tell someone starting today

1. **Decide how the camera moves before you build the scene.** A camera that walks like a person makes a 3D site feel real. One that flies through walls makes it feel like a demo.
2. **Get one coach right, then reuse it.** One good model, measured properly, beats five average ones.
3. **Measure the device on the real scene.** Device guesses are wrong too often. Time real frames, and save the answer.
4. **Let the loader do the heavy work, and keep it still while it does.** A still logo can't stutter.
5. **Make the finished state the default.** Animate from "before", and reduced motion works for free.
6. **Design the phone layout at the same time.** Bottom sheets change where the 3D has to sit.
7. **Measure before you fix, and again afterwards.** Otherwise you are guessing.
