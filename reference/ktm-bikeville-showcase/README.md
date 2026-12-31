<div align="center">

<img src="screenshots/01-hero.png" alt="The first screen of KTM Bikeville: a showroom at night with the headline Ready to Race" width="100%">

# KTM BIKEVILLE

### Scrolling is walking in.

A one-page 3D motorcycle showroom. You walk in through a film, five bikes ride in and park in front of you, you set one up, stroll through a gallery, and leave past a bike that lifts its front wheel.

**[Prompts](prompts.md)** &nbsp;·&nbsp; **[Pseudocode](pseudocode.md)** &nbsp;·&nbsp; **[How we made it](how-we-made.md)** &nbsp;·&nbsp; **[Screenshots](screenshots)**

`Next.js` &nbsp; `React` &nbsp; `three.js` &nbsp; `GSAP` &nbsp; `Lenis` &nbsp; `Plain CSS`

</div>

---

## What is in here

| File | What you get |
|---|---|
| 🧩 **[prompts.md](prompts.md)** | 28 prompts for an AI coding agent, one for each section, in the order to paste them |
| ⚙️ **[pseudocode.md](pseudocode.md)** | The logic behind 25 moving parts, in plain steps |
| 📖 **[how-we-made.md](how-we-made.md)** | The whole story: decisions, design, pictures, speed, phones, testing |
| 🖼️ **[screenshots](screenshots)** | All 12 screens in full size |

> **The source code is private and is not in this repo.** Everything here is for building your own version.

---

## The page in one scroll

<div align="center">

**Logo film** &nbsp;→&nbsp; **Walk into the showroom** &nbsp;→&nbsp; **Five bikes ride in** &nbsp;→&nbsp; **Configure one** &nbsp;→&nbsp; **Riders gallery** &nbsp;→&nbsp; **Five leaning doors** &nbsp;→&nbsp; **A bike comes apart** &nbsp;→&nbsp; **Rider reels** &nbsp;→&nbsp; **Buy or sell** &nbsp;→&nbsp; **The last ride**

<table>
<tr>
<td align="center" width="280"><h2>5</h2>bikes</td>
<td align="center" width="280"><h2>4</h2>finishes for each</td>
<td align="center" width="280"><h2>3</h2>lighting looks</td>
</tr>
<tr>
<td align="center"><h2>80 m</h2>of gallery to walk</td>
<td align="center"><h2>600</h2>film pictures</td>
<td align="center"><h2>21</h2>screen sizes checked</td>
</tr>
</table>

</div>

---

## Take the tour

### 1. Walk in

<img src="screenshots/02-showroom.png" alt="Inside the showroom, with the message Join the Orange Army" width="100%">

300 pictures of a walk from the street to the showroom floor, played by your scroll. They load coarse to fine, so the film works almost at once and gets smoother while you watch.

<sub>Build it: [prompt 8](prompts.md#8-hero-film) · How it works: [pseudocode 7](pseudocode.md#7-film-that-plays-with-the-scroll)</sub>

<br>

### 2. Choose your bike

<img src="screenshots/03-choose-your-bike.png" alt="Five parked bikes under the heading Choose your KTM" width="100%">

Five bikes ride in with their headlights on, brake, dip their noses and park on painted slots. Point at one: it rolls forward and the others dim.

**They are photos, not 3D models.** Each one has a second picture that stores the depth and direction of its surface, so it can be lit, cast a shadow and show its depth when the camera moves. All five together weigh about 1 MB.

<sub>Build it: [prompt 9](prompts.md#9-bike-cut-outs), [10](prompts.md#10-showroom-and-line-up) · How it works: [pseudocode 9](pseudocode.md#9-bikes-a-flat-photo-with-depth), [10](pseudocode.md#10-bikes-how-they-ride-in)</sub>

<br>

### 3. Make it yours

<img src="screenshots/04-configurator-350-exc-f.png" alt="The 350 EXC-F in front of a huge orange 350" width="100%">

<img src="screenshots/05-configurator-1390-super-duke-r.png" alt="The 1390 Super Duke R in Studio light" width="100%">

The same scene turns into a configurator, and a giant number rises out of the floor behind the bike.

- **Finish:** the paint is changed inside the photo. Light, shadow and scratches stay.
- **Lighting:** Studio, Sunset and Night are three complete set-ups with their own lamps, wall and shadows. At night the bike's headlight lights up the dust.
- **Drag** to look around the bike.

<sub>Build it: [prompt 11](prompts.md#11-configurator), [12](prompts.md#12-three-lighting-looks), [13](prompts.md#13-repainting-the-bikes) · How it works: [pseudocode 13](pseudocode.md#13-lighting-looks), [14](pseudocode.md#14-repainting-a-photo)</sub>

<br>

### 4. Walk the gallery

<img src="screenshots/06-riders-gallery.png" alt="The start of the gallery, with Ridden by Passion in 3D letters on a curved wall" width="100%">

<img src="screenshots/07-track-room.png" alt="The Track room with a framed photo and the 1390 on its plinth" width="100%">

A winding corridor with four rooms: Dirt, Track, Street and Trust. Each has its own mural, framed photos, and bikes that turn to face you as you pass.

The camera never shakes, because the whole walk is worked out before it starts: where you stand and what you look at, for every ten centimetres.

<sub>Build it: [prompt 14](prompts.md#14-riders-the-corridor), [15](prompts.md#15-riders-what-hangs-on-the-walls), [16](prompts.md#16-riders-the-camera-walk) · How it works: [pseudocode 16](pseudocode.md#16-the-gallery-corridor), [17](pseudocode.md#17-the-gallery-walk)</sub>

<br>

### 5. Open a door

<img src="screenshots/08-types.png" alt="Five leaning doors, with Enduro open" width="100%">

Five garage doors, leaning like a bike in a corner. Open one, and its name stretches until it fills the door while the two-colour print turns into the real bike.

<sub>Build it: [prompt 17](prompts.md#17-offers-band), [18](prompts.md#18-types-five-leaning-doors) · How it works: [pseudocode 18](pseudocode.md#18-offers-band), [19](pseudocode.md#19-leaning-doors)</sub>

<br>

### 6. Take it apart

<img src="screenshots/09-engineering.png" alt="A bike taken apart in mid-air with its parts labelled" width="100%">

Scroll, and the bike comes apart, its parts are named, and it goes back together. On a phone the view travels along the loose parts instead of cutting them off.

<sub>Build it: [prompt 19](prompts.md#19-engineering-film) · How it works: [pseudocode 8](pseudocode.md#8-panning-a-film-on-narrow-screens)</sub>

<br>

### 7. Watch the riders

<img src="screenshots/10-rider-blogs.png" alt="The wheel of rider videos" width="100%">

<img src="screenshots/11-reel-viewer.png" alt="The video viewer with the bike card at the bottom" width="100%">

Vertical videos on a wheel you can drag, swipe or leave drifting. Tap one and it grows into a viewer that works like the apps on your phone: tap the sides to skip, hold to pause, pull down to close.

<sub>Build it: [prompt 20](prompts.md#20-rider-blogs-the-wheel), [21](prompts.md#21-rider-blogs-the-viewer) · How it works: [pseudocode 20](pseudocode.md#20-reel-wheel), [21](pseudocode.md#21-reel-viewer-gestures)</sub>

<br>

### 8. The last ride

<img src="screenshots/12-footer.png" alt="The orange footer plate with the parked RC 390" width="100%">

The RC 390 rides in and uncovers the headline exactly where its back wheel passes. Point at the button: the road starts running and the front wheel comes up.

<sub>Build it: [prompt 23](prompts.md#23-footer) · How it works: [pseudocode 22](pseudocode.md#22-footer-ride-in)</sub>

---

## Fast on phones too

Measured on a slowed-down phone profile, before and after the speed work:

| | Before | After |
|---|:---:|:---:|
| First picture on screen | 1.11 s | **0.56 s** |
| Data for a full visit | 39.4 MB | **13.1 MB** |
| Longest freeze | 391 ms | **146 ms** |
| Frames that came late | 1.3 to 1.6% | **0.4 to 0.5%** |

Every section fits exactly one screen, on phones, tablets and laptops, upright or on their side. What made the difference is in [how-we-made.md](how-we-made.md#6-making-it-fast).

---

## Build your own

1. **Collect your pictures.** The list is at the top of [prompts.md](prompts.md).
2. **Paste the master brief** into your AI coding agent. It sets the rules for the whole project.
3. **Go prompt by prompt,** in order. Give the agent the matching screenshot each time.
4. **Keep [pseudocode.md](pseudocode.md) in the project,** so the agent can look up the difficult parts.
5. **Check every step** on a laptop and on a phone before you paste the next prompt.

It does not have to be bikes. Cars, watches, shoes or guitars work the same way: one film, good cut-out photos, and a room to show them in.

<div align="center">
<br>

**Start here → [prompts.md](prompts.md)**

</div>
