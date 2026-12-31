# How we made KTM Bikeville

KTM Bikeville is a one-page site for a motorcycle showroom. The idea in one sentence: **scrolling is walking in.** You enter through a film, five bikes ride in and park in front of you, you set one up the way you like it, stroll through a gallery, and leave past a bike that lifts its front wheel.

This document explains how it was put together. There is no source code here. The mechanics are in `pseudocode.md`. To build it yourself with an AI coding agent, use `prompts.md`.

![The first screen: the showroom at night with the headline Ready to Race](screenshots/01-hero.png)

## Contents

1. The stack
2. Four decisions that shaped everything
3. The design
4. Section by section
5. Preparing the pictures
6. Making it fast
7. Phones and tablets
8. How it was tested
9. What we would tell someone starting today

---

## 1. The stack

| Layer | Tool |
|---|---|
| Framework | Next.js (App Router) and React |
| Styling | Plain CSS, one file next to each component |
| Motion | GSAP with ScrollTrigger, plus CSS and browser animations for small moves |
| Scroll | Lenis on laptops, the phone's own scrolling on touch |
| 3D | three.js, used directly, with our own shaders |
| Type | Saira, one family, with its width axis |
| State | A tiny store of our own for the cart |
| Testing | Playwright in Chromium and WebKit |

There is no CSS framework, no 3D wrapper, no state library and no backend. The cart lives in the browser.

---

## 2. Four decisions that shaped everything

### One section, one screen
Every section fits exactly one screen, on every device. Long stories (the two films, the bikes, the gallery) keep one screen pinned and let the scroll drive what happens on it. So nothing is ever cut off, and it is always clear what you are looking at.

### Photos instead of 3D models
All five bikes are **photos**, not models. Each has a second picture that stores the direction and depth of its surface. With that, the photo can be lit, can cast a shadow and can be looked at slightly from the side. A photo has the real scratches, bolts and stickers that a light web model never has, and all five bikes together, extra pictures included, weigh about 1 MB.

### Three ways to move, kept apart
- **Scroll moves:** films and the walk through the gallery. You can stop and go back at any point.
- **Timed moves:** the bikes riding in, headlines, doors. They start at a scroll position and then run on their own, so you can never freeze a bike half way through braking.
- **Cursor moves:** letters, buttons and light. Extra fun on a laptop, never needed to use the site.

### Nothing works when nobody is looking
3D scenes, videos and even the small glowing edges stop when their section leaves the screen. It keeps the graphics chip free for the one thing you are looking at.

---

## 3. The design

**Colours.** Ink `#0b0b0c`, bone `#e8e4dd`, warm white `#f7f5f2` and KTM orange `#ff6600`. Orange is also the colour of movement: text arrives orange and cools down, and letters heat up under the cursor.

**Type.** Saira has a width axis that runs from very narrow to very wide, and that is the one idea the whole typography is built on. Headlines are heavy and compressed. The last word of each runs from narrow to wide, as if it were pulling away. When the cursor passes, the letters under it open up and the rest of the word squeezes by the same amount, so the word never changes size and nothing around it jumps.

**Lean.** Things tilt like a bike in a corner: the doors, the offers band, the caption plates, the cut between the two trade photos.

**Motion.** One curve for the whole site: a fast start and a long, soft stop. Heavy things such as bikes brake, dip and settle.

---

## 4. Section by section

### Preloader
A logo film of 1.9 seconds at its normal speed. It never holds the page back: if the film does not start in time it is skipped, and after 3.2 seconds it is gone whatever happens. While it plays, the sections below are laid out one by one behind it.

### Header
A floating pill with a thin light running round its edge. A dark pill marks the section you are in and slides from link to link. The header hides on the way down and comes back on the way up. "Bikes" opens a panel with all five bikes, and each one goes straight to its configurator.

### Hero
300 pictures of a walk from the street into the showroom, played by the scroll. Four short messages come and go on the way.

![Inside the showroom, with the message Join the Orange Army](screenshots/02-showroom.png)

The pictures load coarse to fine: first every 16th, then every 8th, and so on. The film can be scrubbed almost at once and gets smoother while you watch. Only about twenty pictures are unpacked at any time, so a phone never has to hold the whole film in memory.

### Choose your bike
The film ends and the page rolls into a dark 3D hall with five empty, painted parking slots. Then the bikes ride in one after another with their headlights on, brake, dip their noses and park. Point at one and it rolls forward while the others dim.

![Five parked bikes under the heading Choose your KTM](screenshots/03-choose-your-bike.png)

### Configurator
Click a bike and the same scene turns into a configurator. The camera moves in, and a giant 3D number rises out of the floor behind the bike. There are four finishes and three lighting looks.

![The 350 EXC-F in the configurator, in front of a huge orange 350](screenshots/04-configurator-350-exc-f.png)

- **Finishes** repaint the photo. The shader finds the orange paint, keeps its light and shadow, and puts the new colour under it. Two of the bikes were photographed in white and blue, so they also have a mask that says what is panel and what is trim.
- **Lighting** is not a filter. Studio, Sunset and Night are three complete set-ups with their own lamps, wall, floor and shadows. At night the number glows from behind like a shop sign, and the bike's own headlight lights up the dust.
- **Dragging** moves the camera, and you see the depth in the photo.

![The 1390 Super Duke R in Studio light](screenshots/05-configurator-1390-super-duke-r.png)

### Riders gallery
A bright corridor, 80 metres long, that you walk through by scrolling. It has four rooms: Dirt, Track, Street and Trust. Each has its own mural along the walls, framed photos, and bikes on plinths that turn to face you as you pass.

![The start of the gallery, with Ridden by Passion in 3D letters on a curved wall](screenshots/06-riders-gallery.png)

The hard part was the camera. The first rule is that it must never shake. So the whole walk is worked out once before it starts: where you stand and what you look at, for every ten centimetres. Those values are smoothed and then only looked up. The distance follows the scroll like a person on a soft spring, with a top speed, so a rough mouse wheel still gives a steady stroll.

![The Track room with a framed photo and the 1390 on its plinth](screenshots/07-track-room.png)

The look is painted on purpose. The walls are not lit by lamps; the light is already in the colours. That keeps white walls clean and costs almost nothing to draw.

### Offers band and Types
A tilted orange band with the current offers lies across the seam. It strolls by itself and takes off when you scroll.

Below it are five leaning garage doors: Adventure, Naked, Enduro, Street and Touring. A closed door shows a two-colour print of a bike. Open it, and the name stretches until it fills the door while the print turns into the full-colour bike.

![Five leaning doors, with Enduro open](screenshots/08-types.png)

### Engineering
A second film of 300 pictures: a bike comes apart, its parts are named, and it goes back together. Phones are too narrow for that picture, so there the view travels along the loose parts, from the rear wheel to the front wheel, instead of cutting them off.

![A bike taken apart in mid-air with its parts labelled](screenshots/09-engineering.png)

### Rider blogs
Vertical videos on a wheel that bends away at both ends. It drifts slowly, and you can drag it, swipe it or use the arrows. Only the middle card and its neighbours play.

![The wheel of rider videos](screenshots/10-rider-blogs.png)

Tap a card and it grows into a viewer that works the way people already know from their phones: tap the sides to skip, hold to pause, pull down to close. Every video shows the bike in it, and one click opens that bike in the configurator.

![The video viewer with the bike card at the bottom](screenshots/11-reel-viewer.png)

### Trade
Two photos cut by one leaning line: sell your bike, or find one. The side you point at gets wider.

### Footer
The RC 390 rides in and uncovers the headline exactly where its back wheel passes. Then it brakes, dips and puts its side stand down. Point at "Book a test ride" and the road starts running while the bike lifts its front wheel.

![The orange footer plate with the parked RC 390](screenshots/12-footer.png)

### Cart
A side panel that any part of the page can open. One entry is a bike in one finish. The total rolls like the number drums on an old fuel pump.

---

## 5. Preparing the pictures

- **Bikes.** Each photo is cut out and saved with transparency. From the photo we generate one more picture of the same size that holds the surface direction and the depth. Then three points are measured: both tyre contacts and the headlight. Those three points put every bike at the same scale, flat on the floor, with its light in the right place, in the showroom, the gallery, the doors and the footer.
- **Films.** 300 pictures each at 1920×1080 for laptops. Tablets use every second one. Phones get their own set of 150 smaller pictures, and an upright phone gets a tall crop of the hero, because it would only ever show the middle anyway. A small script makes these sets.
- **Videos.** Every reel exists twice: a small silent loop for the wheel and the full film with sound for the viewer.

---

## 6. Making it fast

An earlier version of the page was too heavy for phones. These are the numbers from a slowed-down phone profile, before and after the work:

| What we measured | Before | After |
|---|---|---|
| First picture on screen | 1.11 s | 0.56 s |
| Preloader gone, page usable | 4.9 s | 3.9 s |
| Data for a full visit | 39.4 MB | 13.1 MB |
| Longest freeze | 391 ms | 146 ms |
| Frames that came late | 1.3 to 1.6% | 0.4 to 0.5% |

What made the difference:

| Problem | Fix |
|---|---|
| The browser laid out the whole long page before showing anything | Sections below the hero are laid out later, one at a time, behind the preloader |
| Phones downloaded laptop films | Separate smaller sets, with the first picture already in the HTML |
| Unpacking pictures blocked the scroll | Unpacking happens off the main thread, and the nearest ready picture is drawn meanwhile |
| Building a 3D scene froze the page above it | One piece per frame, with shaders and textures sent to the graphics chip before they are needed |
| The first click on a bike would stutter | The configurator is drawn once, hidden, while the page loads |
| Hidden loops kept running | Every section falls asleep when it leaves the screen |
| Reading positions while scrolling forced new layouts | Positions are measured only when the page changes size |
| Letter effects made phones work too hard | On touch, whole words move instead of letters |
| Some devices are simply slower | The 3D scenes lower their sharpness by a step when frames come late, and take it back if it did not help |

That last point matters. A phone in low-power mode draws 30 frames a second whatever you do. If fewer pixels do not help, the sharp picture comes back and stays.

---

## 7. Phones and tablets

Shrinking a laptop page does not work, so each section has its own phone version:

- **Bikes** park in two staggered columns. The camera steps back until every bike and every name fits.
- **Configurator:** bike on top, panel below, nothing to scroll.
- **Gallery:** the camera turns further and earlier, because you see the corridor through a tall slot.
- **Doors** stack. One open door and four strips always add up to one screen.
- **Films** use a tall crop or follow the bike.
- **Phones on their side** get a layout of their own, with the words left and the picture right.

Layouts are chosen by the **shape** of the screen, not only by its width. A short phone gets smaller type instead of a longer section. Everything on the bottom edge stays clear of the phone's address bar.

Every hover effect has a touch version or is switched off there, and visitors who ask for reduced motion get the finished picture without the ride.

---

## 8. How it was tested

- 21 screen sizes, from very small phones to large laptops, upright and on their side. A script checks that every section fits the screen and that nothing sticks out sideways.
- 47 checks on phones and tablets and 44 on laptops, each one something a visitor would do: open a bike, change the light, walk to a room, swipe a reel, add to the cart. All passed on the final build, with no errors in the console.
- Both Chromium and WebKit, the engine in Safari on iPhones.
- And then by eye, again and again. A script can tell that a bike is on the screen, but not that it looks parked.

---

## 9. What we would tell someone starting today

1. **Build the text, the buttons and the scroll first.** Every section uses them. If they feel right, the page feels right early.
2. **Get one bike perfect before adding four.** Scale, floor contact and shadow are what make a flat photo look real.
3. **Decide what scroll controls and what time controls.** A bike that brakes because you scroll feels like a toy. A bike that brakes by itself feels heavy.
4. **Work out the camera in advance.** Calculating where to look on every frame is how a camera starts to shake.
5. **Design for the smallest phone at the same time,** not at the end.
6. **Measure before you fix,** and measure again afterwards. Otherwise you are guessing.
7. **Take things away on phones.** Fewer effects, same idea.
