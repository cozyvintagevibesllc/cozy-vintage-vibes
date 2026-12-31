# Prompts: build KTM Bikeville section by section

These are working prompts for an AI coding agent (Claude Code or similar). Paste them in order, one at a time, into the same project. Check each step in a browser before you move on. Each prompt says **what to build and how it should feel**. The agent writes the code.

The finished result is in the `screenshots` folder. The mechanics behind the prompts are in `pseudocode.md`, and the story of the build is in `how-we-made.md`.

**Tips**
- Give the agent the matching screenshot together with each prompt.
- Put `pseudocode.md` in the project while you build, so the agent can read the part a prompt mentions.
- After every prompt, ask the agent to run the site and check it at 1440×900 and at 390×844 (phone).
- The numbers (times, sizes, speeds) are the ones the finished site uses. Change them to taste.
- Do not skip prompts 2 to 5. Every section after them uses those parts.

**What you need to bring**

| Asset | What it is |
|---|---|
| Logo film | A logo animation of about 2 seconds, without sound |
| Hero film | 300 still frames of a camera walk into the showroom, 1920×1080 |
| Engineering film | 300 still frames of a bike coming apart and going back together, 1920×1080 |
| Bike photos | One three-quarter photo per bike, facing right, background removed |
| Rider photos | Six action shots |
| Reels | Four vertical rider videos |
| Trade photos | Two wide photos: one for selling a bike, one for buying |

## Contents

| # | Prompt | Screenshot |
|---|---|---|
| 0 | Master brief | |
| 1 | Bike data | |
| 2 | Colours, type and page skeleton | |
| 3 | Smooth scroll and sleeping sections | |
| 4 | Moving text | |
| 5 | Buttons | |
| 6 | Preloader | |
| 7 | Header | `01-hero.png` |
| 8 | Hero film | `01-hero.png`, `02-showroom.png` |
| 9 | Bike cut-outs | |
| 10 | Showroom and line-up | `03-choose-your-bike.png` |
| 11 | Configurator | `04-configurator-350-exc-f.png` |
| 12 | Three lighting looks | `05-configurator-1390-super-duke-r.png` |
| 13 | Repainting the bikes | `05-configurator-1390-super-duke-r.png` |
| 14 | Riders: the corridor | `06-riders-gallery.png` |
| 15 | Riders: what hangs on the walls | `07-track-room.png` |
| 16 | Riders: the camera walk | `07-track-room.png` |
| 17 | Offers band | `08-types.png` |
| 18 | Types: five leaning doors | `08-types.png` |
| 19 | Engineering film | `09-engineering.png` |
| 20 | Rider blogs: the wheel | `10-rider-blogs.png` |
| 21 | Rider blogs: the viewer | `11-reel-viewer.png` |
| 22 | Trade | |
| 23 | Footer | `12-footer.png` |
| 24 | Cart | |
| 25 | Phones, tablets and odd screens | |
| 26 | Speed | |
| 27 | Final check | |

---

## 0. Master brief (paste this first)

```text
We are building "KTM Bikeville", a one-page, scroll-driven website for a KTM motorcycle showroom in
Bengaluru. The page should feel like walking into the showroom: you enter through a film, five bikes
ride in and park in front of you, you configure one, walk through a gallery, and leave past a bike
that does a wheelie.

Page order:
1. Preloader (logo film)
2. Header (floating pill)
3. Hero: a film that plays as you scroll, with four messages
4. Bikes: a 3D showroom with five bikes, which turns into a configurator
5. Riders: a 3D corridor you walk through by scrolling
6. Offers band lying across the seam
7. Types: five leaning garage doors
8. Engineering: a film of a bike coming apart
9. Rider blogs: a wheel of vertical reels, with a full-screen viewer
10. Trade: buy or sell, two photos cut by one leaning line
11. Footer: a bike rides in and uncovers the headline
Plus a cart panel.

Stack: Next.js (App Router), React, plain CSS files next to each component, GSAP with ScrollTrigger,
Lenis for smooth scroll, three.js written directly (no wrapper library) with hand-written shaders.
No CSS framework, no state library, no backend. The cart lives in the browser only.

Rules for the whole project:
- Every section fits ONE screen on every device. Nothing overflows sideways, ever.
- Nothing that moves may cost smoothness. Animate transform and opacity. Read the layout once and
  cache it, never on every scrolled frame.
- Anything off screen must stop: loops, videos, 3D scenes.
- Fingers are not mice. Every hover effect needs a touch version or must be off on touch.
- Respect "reduced motion": show the finished state, without the ride.
- Keyboard and screen readers must be able to use everything.
- Keep the text short, in plain words. No slogans beyond the ones I give you.

Look: near-black showroom, KTM orange, warm white. Heavy, very narrow uppercase type that leans and
stretches. Edges that lean a few degrees, as if the page were cornering. Strong ease-out motion:
cubic-bezier(0.16, 1, 0.3, 1).

Set up the project and an empty page now. Do not build any section yet.
```

## 1. Bike data

```text
Create the data for five bikes. Each has: id, name, the numeral shown behind it, one line, price in
rupees with Indian digit grouping, power, torque, weight, and six spec rows (engine, power, torque,
weight, fuel capacity, seat height).

1290 Super Adventure S   ₹21,50,000   160 HP   138 Nm   229 kg    "Ready to ride. Ready to explore."
1390 Super Duke R        ₹24,00,000   190 HP   145 Nm   197 kg    "Ready to race. Ready to win."
350 EXC-F                ₹12,50,000    43 HP    44 Nm   111 kg    "Ready to climb. Ready to conquer."
390 Enduro R             ₹4,50,000     44 HP    39 Nm   128 kg    "Ready to ride. Ready to dominate."
RC 390                   ₹3,30,000     43 HP    37 Nm   172 kg    "Ready to race. Ready to dominate."

Also store, for each bike photo, as shares of the photo's width and height (0 to 1): where the rear
tyre touches the ground, where the front tyre touches the ground, and where the headlight sits. The
3D scenes, the doors and the footer all use these three points to stand the bike on a floor.

Add four finishes: Factory orange, Stealth black, Podium white, Factory blue. Add three lighting
looks: Studio, Sunset, Night. Note for each bike which finish its photo already wears.

Keep the menu links in one list, in page order, and use that list for the header, the phone menu and
the footer: Home, Bikes, Riders, Types, Engineering, Blogs, Trade, Contact.
```

## 2. Colours, type and page skeleton

```text
Design tokens:
- ink #0b0b0c, coal #151517, steel #8f9297, bone #e8e4dd, white #f7f5f2, orange #ff6600, deep orange
  #d94e00. One more token, "hot", is the colour text heats up to while it moves. It is orange, and
  white wherever the ground itself is orange.
- Side gutter: 4% of the width, never under 20px or over 72px.
- One ease for the whole site: cubic-bezier(0.16, 1, 0.3, 1).

Type: one family only, Saira, loaded with its WIDTH axis (50% to 125%). Headlines are weight 900,
width 62%, uppercase, line height 0.84, letter spacing slightly tight. Body is 17px, line height 1.5.
The width axis is the one recurring idea in the typography: headlines are compressed at rest and
stretch when something passes them.

Page skeleton: the sections in order, each with an id from the menu list. The menu, the phone menu and
the footer all link to those ids.

Define a "bar" length: the largest viewport height minus the smallest. A phone's address bar covers
that much of a pinned section, so anything standing on the bottom edge must clear it.
```

## 3. Smooth scroll and sleeping sections

```text
Add Lenis with a lerp of 0.11. Drive it from the GSAP ticker, so scroll and animation share one
clock, and turn GSAP's lag smoothing off. Update ScrollTrigger on every Lenis scroll event. On touch,
leave the phone's own scrolling alone. With reduced motion, do not start Lenis at all.

Write one helper that scrolls to a section or a pixel position and that every link and button uses.

Watch all sections with one observer and put an "asleep" mark on those more than a little out of
view. Every decorative loop on the page (halos, shines, blinking arrows) pauses while its section is
asleep. A running animation costs style work on every frame even when nobody can see it.
```

## 4. Moving text

```text
Build four small text components. Together they are the voice of the site.

1. Headline. Every letter is its own element inside a word that is masked at the bottom only. On
   entrance the letters climb from behind that edge, leaning -26 degrees and straightening up, 26ms
   apart, 0.95s each. At rest the LAST word goes from narrow to wide letter by letter, as if it were
   pulling away. When the cursor comes near, the letters under it widen (up to 125%), heat up to the
   hot colour and lean a little, and the other letters of that word squeeze by exactly as much. The
   word never changes size, so nothing around it moves. A "pass" can also run through the headline on
   its own in 1.15s, as if someone rode by.
   Widening letters costs a layout, so wait until the page has been still for 120ms before it starts.
2. Paragraph. The words arrive one after the other, 24ms apart, orange and leaning, and cool down to
   the normal text colour.
3. Rolling label, for links and buttons. On hover each letter rolls up and an identical one rolls in
   from below, 12ms apart.
4. Odometer, for every number on the site. Each digit is a drum of 0 to 9 that spins to its value.

Write one shared rule for when entrances play: once, when the text first comes into view. Inside a
parent that switches on and off (a hero message, a caption, a panel) it plays each time the parent
switches on. Nothing plays behind the preloader. Without JavaScript the text is simply there.

On touch: whole words rise, with no per-letter work and no cursor effect. Paragraphs rise as one.
See pseudocode.md, "Headline letters" and "When things make their entrance".
```

## 5. Buttons

```text
Build one Button for the whole site: a pill with a round disc at its end, like a wheel, holding an
arrow. Three kinds: orange, outline on dark, and dark.

- Entrance: the wheel rolls in and the pill opens out of it.
- Hover: the wheel floods the whole pill with its colour from where it stands, the label rolls over
  letter by letter, and one arrow leaves as the next comes in.
- Magnet: the button leans towards the cursor by 22% of the distance, never more than 9px, and the
  arrow a little further, so it seems to float.
- Click: a ripple from the exact spot, and one shock ring around the pill.
- Optional halo: a light that runs round the edge. Only for the one main action in a view.

Build a round IconButton that fills from the side the cursor entered. Its icon makes a move that fits
its job: left, right, or a turn for close.

On touch there is no magnet and no hover flood; pressing gives a clear pressed state instead.
```

## 6. Preloader

```text
Full-screen black, with my logo film (about 2 seconds, muted) playing once in the middle at its
normal speed.

The page must never wait for it:
- When the film ends, fade the preloader out in 0.6s.
- If it is not running after 1.4s (slow line, autoplay refused), skip it.
- Whatever happens, it is gone after 3.2s.

Use the time behind it: lay out the sections below the hero one at a time, each in an idle moment, so
the first paint is fast and the page is still ready when the film ends. Then refresh ScrollTrigger.
Scrolling is locked and no entrance plays until the preloader leaves.
```

## 7. Header

Screenshot: `screenshots/01-hero.png`

```text
A floating pill at the top with: the logo (an orange leaning "KTM" block and "BIKEVILLE"), the eight
menu links, cart, account, and an orange "Test ride" button. A thin light travels round its edge.

- It gets smaller after 24px of scroll. After 320px it hides on the way down and returns on the way
  up. While a menu click is scrolling the page, it stays.
- A thin orange line along its lower edge shows how far down the page you are.
- The link of the section you are in wears a dark pill. When the section changes the pill slides to
  the new link. A lighter pill follows the cursor. A section counts as current once its top passes
  45% of the screen height.
- "Bikes" opens a panel with the five bikes, their names and prices. It closes 160ms after the cursor
  leaves, so you can cross the gap. Clicking a bike opens it in the configurator.
- The cart icon has a badge that pops when the number changes.
- On narrow screens the links move into a full-screen sheet with big numbered names and a "Book a test
  ride" button. Lock the page behind it.

The pill is warm white and slightly see-through, with a blur behind it, over every section. On touch
and narrow screens make it solid instead: blurring a moving film on every frame is too expensive there.

Measure the section positions only when the page changes size, never while scrolling.
```

## 8. Hero film

Screenshots: `screenshots/01-hero.png`, `screenshots/02-showroom.png`

```text
A section four screens tall with one pinned screen inside. A canvas fills it and shows my 300-frame
film of a walk into the showroom. Scrolling plays it forwards and backwards.

Write the frame player as its own class, because the engineering section uses it too:
- Load coarse to fine: every 16th frame, then every 8th, 4th, 2nd, then all. It can be scrubbed
  almost at once and only gets smoother. Four downloads at a time.
- Keep the files compressed. Decode only about 20 frames around the current one, off the main thread,
  three at a time, more ahead of the scroll direction than behind it.
- Always draw the nearest frame that is ready. Never wait, never flash.
- On touch, let the film glide to the finger's position instead of jumping.
- When the film is more than a screen away, give its pictures back and stop loading.
- Cover the canvas like a background image, at a pixel ratio of at most 1.5.
Give phones 150 smaller frames, and upright phones their own tall crop. Tablets take every second
full frame. Put the first frame in the HTML as a picture, so it is there before any script runs.

Four messages appear one at a time by scroll progress:
0 to 14%      centre  "KTM Bikeville" / "Ready to Race" / "Scroll to begin the ride."
18% to 42%    left    "Engineered in Austria" / "Every KTM begins with obsessive engineering:
                      race-proven parts, built to outlast the road."
46% to 70%    right   "Built for Every Terrain" / "From city streets to backcountry trails, there's a
                      KTM designed for how you ride."
74% to end    left    "Join the Orange Army" / "Millions of riders worldwide trust KTM to deliver on
                      the promise: Ready to Race."
The last one stays and scrolls away with the film.

Along the bottom, three odometers with small icons: 25+ years racing, 500+ bikes delivered, 50+
cities served. Two blinking arrows invite the first scroll and leave with the first message.
```

## 9. Bike cut-outs

```text
Prepare each bike photo for a 3D scene. I give you a photo with a transparent background, about 1000px
wide. For each one we need:
1. The photo itself as WebP with transparency.
2. A "map" picture of the same size: the surface direction (normal) in red and green, and the depth in
   blue. Generate both from the photo. The depth should be smooth inside the body and fall off at the
   silhouette, and the normals should follow the tank, the fairing and the wheels.
3. Only for bikes that are not orange in the photo: a paint mask, with the body panels in red, their
   shading in green, and the trim in blue.

Then measure the two tyre contact points and the headlight and put them in the bike data.

Show me each map next to its photo before we use it.
```

## 10. Showroom and line-up

Screenshot: `screenshots/03-choose-your-bike.png`

```text
Build the bikes section: one pinned screen with a three.js canvas, 1.9 screens of scroll in all. Load
three.js only in the browser, after the hero is usable.

The room: near-black, with fog. A back wall of vertical slats washed in orange light, a dark glossy
concrete floor that reflects the wall more strongly at shallow angles, four light rails on the
ceiling, 260 slow dust points, and a painted parking slot for every bike.

The bikes are my flat photos, but they must not look flat:
- Each is a finely divided plane, scaled so that every bike has the same wheelbase.
- Push each point towards or away from the resting camera along its line of sight, by the depth map.
  From the resting position the photo is perfect; as soon as the camera moves you get real parallax.
- Light the photo in the shader with the normal map: a key light, ambient fill, a rim light on the
  silhouette, and a strip light that wipes over the bodywork.
- Mirror it in the floor, with a ripple and a blur that grow with the distance from the tyres.

Arrival: when the section is a third of a screen from being pinned, the bikes ride in from the left one
after another. They come at full speed with motion blur and headlights on, brake for 1.1s, dip their
nose, rock back and stand. The next one stops at least 0.2s later. This runs on time, not on scroll,
so nobody can freeze a bike half way. When all are parked the names and prices appear.

Heading top left: "Choose your KTM", and below it "Select a bike to configure it."
Hover: the bike rolls forward a little, its headlight comes on, its name turns orange and a leaning
line runs out under the price. The others dim to half.
The names are real buttons placed over the bikes, so they work with a keyboard.

Upright screens: tip the view down and park the bikes in two staggered columns. Step the camera back
until every bike AND its name fits between the heading and the bottom edge.
```

## 11. Configurator

Screenshot: `screenshots/04-configurator-350-exc-f.png`

```text
Clicking a bike turns the line-up into a configurator, in the same scene with the same bikes. The
camera moves in over 1.2s, the chosen bike rolls to the middle, the others slide out sideways and
fade. Behind it a giant 3D numeral (1290, 1390, 350, 390, RC) rises out of the floor, cut off cleanly
at floor level, with its reflection coming the other way. Page scroll stops while it is open.

A panel slides in from the right with:
- "Back to all bikes", whose arrow leaves to the left as the next one follows
- name, and price as an odometer
- Finish: four swatches; the chosen one is wider, and its name stands next to the label
- Lighting: Studio, Sunset, Night
- the six spec rows
- an orange "Add to cart", which becomes "View cart" once this bike in this finish is in it
- "Drag the bike to look around it."

Dragging moves the camera sideways, and the depth of the photo shows. Escape and the back button close
it in 1s and put the keyboard focus back where it was.

A bike can also be opened from anywhere else on the page (header menu, gallery, doors, reels, cart).
Cover that jump with five orange slats that sweep across, jump behind them, and sweep away.

The panel must never scroll. On low laptops set the specs in two rows of three. On phones the panel
sits under the bike, and the back button floats over it.
```

## 12. Three lighting looks

Screenshot: `screenshots/05-configurator-1390-super-duke-r.png`

```text
The three looks are complete lighting set-ups, not colour filters over the same room. Each look lists
the same values, and the scene glides from one list to the other in about half a second:
key light colour, direction, strength and softness; fill colour; light bouncing off the floor; rim
colour and side; headlight; headlight beam; a wall "sky" of three colours from the floor up plus one
soft spot; which side of the slats catches light; ceiling rails; the pool of light on the floor; how
wet the floor looks; where the bike's shadow falls; how the numeral is lit; and a glow behind it.

Studio: white softbox overhead, neutral grey wall, true colours, a short soft shadow.
Sunset: ceiling lights off, low sun from the right, gold on the lit side, violet in the shade, a long
        shadow across the floor.
Night:  blue tubes overhead, the numeral glowing from behind like a shop sign, and the bike's own
        headlight throwing a beam through the dust and a patch of light on the floor.

The floor must ask for the wall's colour along its reflected ray, so every look lights the ground the
same way it lights the wall. Opening a bike always starts in Studio.
```

## 13. Repainting the bikes

```text
The four finishes repaint the photo inside the shader.

For bikes photographed in orange: find the orange by hue and saturation, keep its brightness as the
shading, and lay the new colour under it. Highlights stay white, tyres and metal stay untouched.
For bikes photographed in white or blue: use the paint mask for body panels and trim, so each finish
can set three colours: the orange parts, the panels and the trim.

Fade from one finish to the next in about half a second. The reflection in the floor changes with it.
While a bike wears its own photo finish, none of this may cost anything.

Check all twenty combinations (five bikes, four finishes) and show me a sheet of them.
```

## 14. Riders: the corridor

Screenshot: `screenshots/06-riders-gallery.png`

```text
A section 860vh tall with one pinned screen: a bright gallery corridor that you walk through by
scrolling. Build it only when the visitor is within two screens of it, one piece per frame, so the
page above never stutters.

The corridor follows one winding centre line, about 80 metres long: gentle S-bends, then straight for
the last 12 metres. Walls are 4 metres from the line on both sides, with a ledge of light at 2.95m and
the ceiling at 3.75m. Everything that hangs or stands in it is placed by "metres along the line" and
"left or right".

Style: painted, not realistic. Flat warm-white walls, a glowing ledge and ceiling, a dark road with
lane marks winding down the middle, and a glossy floor that mirrors everything. Put the light into the
colours instead of calculating it; that keeps white walls clean and costs almost nothing. For the
mirror, draw the room once upside down at half size.

Four rooms, each with its own mural running along both walls:
Dirt    "Enduro and motocross"         layers of orange mountains with contour lines in the sky
Track   "Race-bred, flat out"          sweeping racing stripes in orange and ink
Street  "Stunts, corners, commutes"    a city skyline at sunset with lit windows
Trust   "What you get from us"         solid orange

On the outside of the first bend stand the words "RIDDEN BY PASSION" in solid 3D letters, each letter
following the curve of the wall. The walk ends square in front of an orange wall with "POWERED BY
TRUST" in white 3D letters.
```

## 15. Riders: what hangs on the walls

Screenshot: `screenshots/07-track-room.png`

```text
Fill the corridor:
- Six framed photos with a soft shadow and a leaning caption plate at the lower left corner:
  "Superman: hands off, feet off, nothing but sky", "Flat out: through the smoke, still on the gas",
  "Pine run: loose dirt and no line to follow", "Full tuck: the view most riders get",
  "Wheelie: power the moment you ask for it", "Stoppie: all the weight on one wheel".
- Three room cards like race posters: two leaning stripes and the room name as large as it fits.
- Four promises painted straight onto the walls of the last room: "Only genuine KTM parts",
  "Certified technicians", "Delivery across India", "Easy EMI options".
- All five bikes on round white plinths with an orange light ring. They turn slowly to face you as you
  pass. Each has a name plate that says "Configure". Hover lifts it a little; a click opens it in the
  configurator.

In the last room, at the end of the walk, show: "From your first test ride to years of after-sales
service, Bikeville stands behind every KTM we sell, with a dealership network you can rely on." and an
odometer: 4.8★ customer rating.

At the bottom of the screen are four small plates: Dirt, Track, Street, Trust. The current one is lit.
Clicking one walks you there; further rooms take longer, so it never turns into a sprint.

Repeat all the words from the walls in text that only screen readers see.
```

## 16. Riders: the camera walk

```text
The walk must feel like a person strolling, not like a camera on a rail that shakes.

Work the whole route out once, before the walk starts. For every 10cm of the line, decide where the
eye stands and where it looks: ahead along the path, pulled towards whatever is worth a glance a few
metres in front, and stepping away from the wall it is looking at. Then smooth those lists strongly
(a Gaussian blur over a couple of metres). While walking, only look the values up. The view depends on
the distance walked and on nothing else, so it cannot shake.

Distance follows the scroll through a critically damped spring with a top speed of 15 metres a second.
It never overshoots, and the notches of a mouse wheel melt into one steady pace.

90% of the scroll is walking. The last 10% is standing in front of the end wall. The walk already
starts while the section is still rising into view.

On upright phones the corridor is seen through a tall slot. There the camera turns further and
earlier, and to fewer things.

See pseudocode.md, "The gallery walk".
```

## 17. Offers band

Screenshot: `screenshots/08-types.png` (the top edge)

```text
An orange band of large headline text lies across the seam between Riders and Types, tilted -1.5
degrees (-2 on phones), half on each section, with leaning bars between the offers:
"Free delivery on orders over ₹50,000", "Easy EMI from ₹4,999 a month", "100% genuine KTM parts",
"New: 1390 Super Duke R now available", "Free 3 services on every new bike".

It moves at a walking pace by itself (70px a second) and takes off with the scroll: its speed, its
direction and its lean all follow how fast the page is moving, up to 16 degrees. It takes no room of
its own in the page.
```

## 18. Types: five leaning doors

Screenshot: `screenshots/08-types.png`

```text
One screen with five garage doors side by side, all leaning 6 degrees. One is open, the others are
narrow strips of about 11% of the width. They roll down out of the offers band when the section
appears.

Adventure  "Leave the road whenever it suits you."                   390 Enduro R, 1290 Super Adventure S
Naked      "No fairing. Nothing between you and the torque."         1390 Super Duke R
Enduro     "Rocks, roots and mud, and light enough to enjoy them."   350 EXC-F, 390 Enduro R
Street     "Weekday commute, weekend corners."                       RC 390
Touring    "Big tank, tall screen, all day in the saddle."           1290 Super Adventure S

A closed door shows its name in narrow type and the bike's front as a two-ink print, ink and orange.
When it opens, the door widens, the name stretches letter by letter until it fills the door edge to
edge (give each name its own width so they all end up equally wide), and the print turns into the full
colour bike, standing on its shadow. Below it are the line, the models with their prices, and a
"Configure" button. With two models, clicking one swaps the bike, and a leaning orange marker shows
which is on.

With a mouse, doors open on hover after 90ms, so sweeping across does not open them all. On touch they
open on tap. On upright screens the doors stack. One open door and four strips always add up to
exactly one screen.
```

## 19. Engineering film

Screenshot: `screenshots/09-engineering.png`

```text
A section four screens tall, with the same frame player as the hero. It shows my 300-frame film of a
bike coming apart, its parts being labelled, and going back together. Start loading it 2.5 screens
before it comes into view.

Three captions, changing at 0%, 34% and 67%:
"Built for the Dirt" / "Every KTM is tested where it matters most, off the tarmac."
"Engineered to Push Limits" / "Precision suspension and race-bred power, ready for any terrain."
"Ready When You Are" / "From the showroom to the trail, in one ride."

On screens narrower than the film, do not just crop it. Draw the film up to 2.6 screens wide and pan:
the whole bike first, then along the loose parts from the rear wheel to the front wheel, then the
whole bike again. If there is room left above or below, carry the picture's first and last line of
pixels on to the edge and darken them, so the room has no visible end.
```

## 20. Rider blogs: the wheel

Screenshot: `screenshots/10-rider-blogs.png`

```text
A warm white section with the headline "Rider blogs", the line "Wheelies, burnouts and long empty
roads, from KTM riders. Tap a reel to watch it with the sound on." and three round buttons: previous,
pause, next.

Below is a row of tall video cards that bends away at both ends, like the outside of a wheel: each card
further from the middle sits deeper and turns up to 45 degrees. Repeat the four reels three times so
the ring is always wider than the screen.

- It drifts by itself, about one card every eight seconds. It stops under the cursor and rests 2.5s
  after every move you make.
- Drag or swipe it. It settles on a whole card, and a quick flick carries further. Sideways wheel
  scrolling works too. The click that ends a drag must not open a reel.
- A ring around the pause button fills up until the next card rolls in.
- Only the middle card and its two neighbours play (on phones only the middle one), without sound and
  from small files. All others show a still picture.
- Every card shows its tag, length, title and place. The middle one also has a play button and a thin
  progress bar.
```

## 21. Rider blogs: the viewer

Screenshot: `screenshots/11-reel-viewer.png`

```text
Clicking a card opens a full-screen viewer. The video grows out of the exact card you clicked, over a
blurred glow of its own picture.

- Progress bars along the top, one for each reel. When a reel ends the next one starts.
- Tap the left or right third to skip. Tap the middle to pause. Hold for 220ms to pause while holding.
  Swipe sideways to skip. Pull down more than 110px to close; the card follows the finger.
- Keys: arrows to skip, space to pause, M for sound, Escape to close.
- Sound is on. If the browser refuses, play without sound and show the button as muted.
- Use the same video element for all reels, so a phone that allowed sound once keeps allowing it.
- On wide screens the previous and next reel stand small on either side.
- Over the lower part: title, two-line story, and a card with the bike: "Filmed on" (or "Closest match"
  if it is not the same model), name, price, and a "See it" button that closes the viewer and opens
  that bike in the configurator.

Use a real dialog element, stop page scroll behind it, and give the focus back when it closes.
```

## 22. Trade

```text
One frame with two photos cut by a single leaning line: "Want to sell your bike?" (dark button "Sell
now", line "Get an instant valuation and trade in towards your next KTM.") and "Looking for a bike?"
(orange button "Find a bike", line "Browse our full KTM range and find the one that fits your ride.").

The side you point at gets wider: the line swings towards the other side, and the text stays clear of
it. Both photos drift slowly sideways against each other as the page scrolls. On touch let the
stylesheet do that drift, without a script on every frame.

Upright phones: one above the other, both on one screen.
```

## 23. Footer

Screenshot: `screenshots/12-footer.png`

```text
A bone-coloured section with one big orange metal plate, held by two hex bolts. Big headline: "Ride the
thrill. Own the road." The last word is chrome: light runs through it like a passing headlight.

Arrival: the RC 390 rides in from the left in 2 seconds along a painted road. The headline is hidden
and gets uncovered exactly where the back wheel passes. Then the bike brakes, dips 3 degrees over its
front wheel and settles with a small bounce. Its side stand folds away while it moves.

Next to it: "Come down to the showroom on MG Road and take one out." and the button "Book a test ride".
Hover that button and the road starts running under the bike while it lifts its front wheel 14 degrees.
Let go and it drops with a bounce.

Below: the menu links, the showroom address, opening hours (Mon to Fri 9am to 8pm, Sat and Sun 10am to
6pm), an email address, social buttons, the copyright line, and "Back to top".

On touch run the same ride as one browser animation without a script on every frame, and let the
headline rise on its own.
```

## 24. Cart

```text
A panel from the right, in a real dialog element. Each entry is a bike in one finish, with its photo,
finish and price, and the actions "Edit" (opens that bike in the configurator) and "Remove". The total
is an odometer that rolls to the new sum. When empty it says "Nothing here yet. Pick a bike, choose its
finish and add it." with a button to the bikes.

The same bike in the same finish can only be added once. Keep the state in a tiny shared store that the
header badge, the configurator and this panel all read. No library, no checkout.
```

## 25. Phones, tablets and odd screens

```text
Now go through every section on these screens and make each one fit ONE screen, with nothing cut off,
nothing overlapping and no sideways scroll: 320×568, 360×640, 375×667, 390×844, 430×932, 768×1024,
820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080, and phones on their side (667×375,
844×390, 932×430).

Rules:
- Choose a layout by SHAPE (upright, wide, low), not only by width.
- Sizes come from both width and height, so a short phone gets smaller type, not a longer section.
- Pinned sections must clear the phone's address bar.
- A phone on its side gets its own layout: text left, picture right.
- Anything you tap is easy to hit with a thumb. Body text never goes under 14px.
- Hover-only information must be visible on touch.

Write a script that opens each size, measures every section and reports any that is taller than the
screen or wider than the page. Fix until the list is empty. Then look at the screenshots yourself.
```

## 26. Speed

```text
Make it fast and smooth. Measure first, on a slowed-down phone profile, and write the numbers down.

Loading:
- The first frame of the film is a normal picture in the HTML.
- Sections below the hero are laid out later, one at a time, behind the preloader.
- The 3D scenes and the second film load only when the visitor gets close.
- Phones get their own smaller frames, small looping videos, and cards without video until needed.

Running:
- One clock for everything. No layout reads while scrolling.
- Build heavy things one piece per frame. Compile shaders and upload textures before they are needed,
  including the configurator view that nobody has opened yet.
- Every 3D scene stops when it is off screen.
- Add an adaptive pixel ratio: if 45 frames come late, draw 20% fewer pixels. If that did not help, put
  the sharp picture back and leave it alone, because then pixels were not the problem.
- On touch: no blur behind moving things, no animated shadows, no per-letter text.

Measure again and show me before and after: first paint, when the intro is gone, data for a full visit,
the longest freeze, and the share of late frames.
```

## 27. Final check

```text
Test the production build like a visitor, on a laptop, a tablet and a phone, in Chromium and in WebKit:
- every link in the header, the phone menu and the footer lands on its section
- hover every bike, open every bike, try every finish and every lighting look, go back
- all four room plates, every bike in the corridor
- every door and every model
- drag, swipe, previous, next and pause on the reel wheel; open a reel, skip, pause, mute, close
- add to cart, edit, remove, empty cart
- keyboard only, then reduced motion, then a phone turned on its side half way down the page

Report every step with pass or fail, plus any console error. Fix what fails and run the whole list
again, not just the part you fixed.
```
