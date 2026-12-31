# How we made the lake palace invitation

Aarav & Meera's invitation is a wedding invitation website for a wedding at a white marble palace on a lake in Udaipur. The idea in one sentence: **the invitation is one day at the palace, walked from sunrise to fireworks.** The guest crosses the lake by boat at dawn, walks in through the gate, through the women's quarters and a hall of mirrors, up to the roof in the afternoon, and leaves over the lake at night. Every chapter on the way is a real place in the same palace, and in every one the guest does something with their hands.

The couple, the photos and the date are a demo. This document explains how it was put together. There is no source code here. The mechanics are in `pseudocode.md`. To build it yourself with an AI coding agent, use `prompts.md`.

![The opening: sunrise over the lake, the names Aarav & Meera in 3D gold over the water](screenshots/01-opening.jpg)

## Contents

1. Five decisions that shaped everything
2. The design
3. Chapter by chapter
4. Preparing the models, photos and sound
5. Making it run on phones
6. Phones and laptops
7. How it was built and tested
8. What we would tell someone starting today

---

## 1. Five decisions that shaped everything

### The opening is the scene
There is no loading bar and no cover page. The first thing that draws is the sunrise itself: the sky, the mist, the kites, the petals and the names in gold, from two font files. The heavy palace loads behind the morning haze. After at least 4.6 seconds of sunrise, and once the palace is ready, the haze lifts and "Begin the celebration" appears. If anything stalls, the journey starts anyway after 30 seconds.

### One journey, no fades
An earlier version cut between chapters with a short veil. The final one never does. After the gate, the camera walks through real spaces from one chapter to the next: a corridor, a passage, a stair of 31 risers, the roof terraces. At the end it rises off the parapet and swings out over the lake. Every join is walked at the same pace, so a flick of the wheel covers the same ground everywhere.

### The day passes with the scroll
The scroll gives an hour. The opening is at 6:28 in the morning and the end at 9 at night. The sun moves on a real arc, and the sky, the light, the fog, the water and the lamps all follow its height. The clock runs fastest where the sky cannot be seen, inside the corridors and the stair, so the light never jumps in front of the guest.

### Every chapter has something to do
Tap the toran, trace the henna, move the candle, light five diyas, turn a card, turn the palace, serve the thali, hold to tie a thread, shower petals, release a lamp. Each one also happens by itself further down the scroll, so nobody is ever stuck.

### Phones first, and never a worse picture
Most guests open a wedding link in WhatsApp on a phone. So phones get exactly the same models and textures as laptops. Only the number of petals and the effects after the picture may drop. Everything was made light enough for that instead.

---

## 2. The design

**Colours.** Dawn lake blue `#16224a`, marble ivory `#efe3cc`, jasmine `#f7f1e3`, three golds (`#d6aa57`, a soft `#e9cf8f`, a deep `#9c7432`), marigold `#ff9d0a`, turmeric `#e7a817` and a deep maroon. Each celebration has a colour of its own: turmeric for the Haldi, rani pink for the Sangeet, saffron for the Baraat, sindoor red for the Pheras, royal blue for the Reception.

**Type.** Cormorant Garamond for every line, italic for the big ones. Cinzel in small capitals for labels, chapter numbers and buttons. The 3D names are cut from the same Cormorant italic, with a Great Vibes ampersand.

**Text over 3D.** The first version put a dark, blurred pool behind every line, and the user asked for it to go. Now text sits straight on the scene with a tight outline only, and cards that need a backing are real paper: ivory for the reply, parchment for the venue.

**Places.** Each chapter is a real space with its own measurements in metres, set into one palace: the zenana corridor, the mehendi chamber, the Sheesh Mahal, the roof terraces, the banquet hall, the balcony.

**Motion.** Heavy things are heavy. The gate doors lag behind the scroll, the boat heaves on the swell, and the walk sets off and stops like a person.

---

## 3. Chapter by chapter

### The opening
A deep blue sky turns gold over the lake. Mist lies on the water, patang kites fly, marigold petals drift. The names write themselves in gold from left to right, and when the sun clears the horizon a band of light runs across them. Above them: "The wedding of". Below: "A day that begins with the sun on the lake", "Saturday · 20 February 2027 · Udaipur" and "Begin the celebration".

The interesting part: the names hang over a lake that mirrors everything, but they are kept out of its mirror. A reversed "Meera" in the water was one of the first glitches found on phones.

### I. The Arrival
The camera rides low in a wooden boat across the lake to the palace's water gate. "Every love story needs a journey. Ours crosses the water to a palace of white marble." Tilt the phone or move the mouse to look around.

![The white palace seen from the boat across the lake in the morning light](screenshots/02-arrival.jpg)

The lake is a true mirror: the scene is drawn a second time from below the water, every frame, at a lower resolution, then broken up by the waves. The boat's wake is not simulated. The shader works out the V of the wake and its cross waves from the boat's position alone. White egrets rest on the water and lift off when the boat comes within about 26 metres.

### II. The Palace Gate
A carved gatehouse with studded teak doors and a marigold toran across the lintel. "In Mewar, every door opens to a blessing." Tap the toran: its strands swing, hundreds of petals burst off and stay on the steps, two bells ring and the doors swing open. Light and dust pour out of the gap. Then "Padharo mhare des. Welcome to our home." With a personal link it says the guest's name instead.

![The carved palace gate with its marigold toran across the studded doors](screenshots/03-gate.jpg)

Each hanging strand is a chain of points with gravity, wind and fixed gaps between them, so it sways and settles like real flowers. Inside, the courtyard fountain overflows its two bowls in thin sheets of water that tear into strands. That is all done on the graphics chip too.

### III. Mehendi
A chamber with late-morning light through jali screens, and the bride's hands palms up on a cushion. "The henna is mixed with rose water and a little lemon." Trace her palms with a finger, or move the henna cone with the mouse.

![The bride's hands with the henna design half drawn, in a room with jali windows](screenshots/04-mehendi.jpg)

The design is not an image file. It is painted in code when the page loads: fingertips, vines, paisleys and a mandala in each palm. The ink grows from a hairline, sits dark and glossy like wet paste, and dries in about three seconds to an orange-brown stain. The initials A and M are hidden in the mandalas. Trace over them and they glint: "Found them: A & M, hidden in the mandalas".

### IV. Our Story
The Sheesh Mahal, a hall of mirror work lit only by the guest's own candle. "In the hall of a thousand mirrors, one small flame becomes a sky of stars." Five framed mirrors hold five memories, from "College days" in Jaipur, 2015, to "The yes" in Udaipur, 2026. Tap one to open the photo full screen.

![The Sheesh Mahal: a framed mirror with a photo of the couple, the walls covered in tiny mirrors](screenshots/05-our-story.jpg)

There are thousands of mirror pieces, but none of them reflects anything. The shader lays them out on the plain walls and gives each piece its own small tilt. The candle is a real light, so it catches a different scatter of pieces from every point of view. That is what reads as sparkle. The photos are seen as in old mirrors, with the silver gone dark toward the edges. This chapter is the longest: 820% of the screen height of scroll.

### V. The Date
Up the stair to a white roof terrace in the late afternoon. "Light the five diyas to reveal the day." Each diya lit sends its embers up in a curl to write a fifth of "20 · 02 · 2027" in fire over the lake, while Saturday, 20, February, 2027 and Udaipur appear one by one. Then "Save the date".

![Five brass diyas lit on the roof terrace and the date written in embers over the lake](screenshots/06-the-date.jpg)

The embers know where to go because the date is first drawn as text on a hidden canvas, and points are sampled inside its letters. The diyas also light themselves at set points of the scroll, one after another.

### VI. The Celebrations
A marble pavilion with five arches on the roof. "Five celebrations, five colours. Choose one and the palace takes its colour." Haldi on Friday morning, Sangeet on Friday night, the Baraat and the Pheras on Saturday, the Reception on Sunday. Each card has a photo on both sides and turns over to its venue, dress code and colour swatches.

![Five celebration cards standing in the five arches, one turned to show its venue and dress code](screenshots/07-celebrations.jpg)

On a laptop each card stands in its own arch. To do that, the 3D pavilion writes where its arches are on the screen every frame, and the page moves the cards there. On a phone the cards are a row to swipe, and the one in the middle is the chosen one. The chosen arch lights up and the whole space takes its colour.

### VII. The Venue
The palace itself, as a 1:50 model on a carved stone pedestal 6.2 metres wide, in a round basin of water. "Where we wed": The Lake Palace, Udaipur, Lake Pichola, the day and 7:30 PM, with Map, Travel and Stay.

![The palace as a turning model on a stone pedestal, with the venue card beside it](screenshots/08-venue.jpg)

It is the real palace models, not a stand-in, so the model and the palace the guest just walked through match. Its reflection is a mirrored copy under the water, so it needs no extra mirror pass. Drag to turn it, flick it to spin it, or use the two buttons that turn it by 30 degrees.

### VIII. The Feast
A dining hall at golden hour, the guest seated at a low table before a silver thali. "In Mewar a guest is a god. Sit, and let the palace serve you." Six dishes of Rajasthan, served one by one: dal baati churma, gatte ki sabzi, ker sangri, laal maas, bajre ki roti and ghewar. Then "The thali is full. Padharo, and eat well."

![A silver thali full with six Rajasthani dishes on a low table in the dining hall](screenshots/09-feast.jpg)

None of the food has a texture. Each dish is built in code, and its crust, char, oil and specks are colours from noise. The silver reflects a small warm room made just for it: three bright windows and lamp glints. Without it, the thali mirrored the blue sky outside.

### IX. Your Reply
A marble balcony over the lake at golden hour. "Stand with us on the balcony above the lake, and tell us you will come." The ivory card asks for a name, "Joyfully accept" or "Regretfully decline", the number of guests up to six, the celebrations, the meal and a note.

![The reply card on the balcony with a name typed in, the lake behind](screenshots/10-your-reply.jpg)

There is no send button. You hold "Hold to tie" for about two seconds, and a red-and-gold kalava thread winds four and a quarter turns round the pillar and knots. Only then is the reply sent. Let go early and the thread slips back. Afterwards: "Thank you", and the guest's lamp glides out to the lake.

### X. Blessings
A roof terrace at sunset with two domed kiosks and an urli of floating marigolds. Tap anywhere to shower rose petals. Each tap adds one to "blessings showered", a counter shared by every guest. A written blessing of up to 140 characters lights a diya on the parapet.

![Rose petals showering over the blessings terrace at sunset, with the shared counter](screenshots/11-blessings.jpg)

Each tap throws about forty petals, and their whole flight is worked out on the graphics chip from a start point, a speed and a birth time. Taps are counted on screen at once but sent to the server in small batches, so a guest who taps fast does not send a request per tap.

### XI. The Night
The camera rises off the parapet and swings out over the lake as night falls, still looking back at the lit palace. Fireworks burst over it and in the water. "Every lamp on the water is a guest who said yes." Floating lamps drift out on the lake: the family's, one for every guest who has replied, and the guest's own after "Release your lamp".

![Fireworks over the lit palace at night, reflected in the lake, floating lamps on the water](screenshots/12-the-night.jpg)

A new burst goes up every 0.6 to 1.4 seconds. The palace is floodlit at night by a warm light from the foot of its walls, which comes on as the day's clock passes sunset.

---

## 4. Preparing the models, photos and sound

- **The palace.** The water facade, the gatehouse and courtyard, the Sheesh Mahal, the celebrations pavilion and the banquet hall were modelled for this site, with baked shading. The gatehouse uses real scanned stone textures. The wings either side of the facade are copies of its own carved wing, so the front reads as one facade from tower to tower and costs no extra download.
- **Real models.** The boat, the hands, the candle holder, the lanterns, the date palms, mango and acacia trees, the houses of the old city on the far shore, the egrets and a puja thali are free models under CC0 or CC BY. Each one was cleaned, cut down where needed, put in metres and recompressed. Every one is credited with its author and licence.
- **Textures.** Marble, plaster and brass from free CC0 libraries, all GPU-compressed. The fresco borders, glass mosaics and woven cloth are drawn in code.
- **Photos.** Five photos of one couple for the mirrors and ten for the cards, from Wikimedia Commons under open licences, cropped and warm graded with a thin gold vignette. They stand in for the real couple's photos and are credited in the viewer.
- **Sound.** None of it is recorded. The bell is a set of inharmonic partials through a stone-hall echo, and the drone is plucked tanpura strings, all made in the browser.

---

## 5. Making it run on phones

The whole palace is far too much for a phone to hold at once. These were the problems and what fixed them:

| Problem | Fix |
|---|---|
| Plain image textures filled the graphics memory and iPhones closed the tab | Every texture stays compressed on the graphics chip |
| Each texture was also kept in normal memory after upload | Once a second, the decoded copies of uploaded textures are dropped |
| A chapter froze the screen the first time it came into view | It is mounted early, its shaders compile in slices and each mesh is drawn once off screen first |
| Chapters left behind stayed in memory | They are unmounted and what they built is freed, sooner on phones |
| Every lamp that came or went recompiled every shader | One fixed pool of lights that never changes size |
| Some devices are simply slower | Four quality levels, chosen from the typical frame time, that go back up when the heavy part is over |
| A phone's screen went soft at the low level | Phones never go below 1.5 render pixels per CSS pixel |

The lake's mirror pass is skipped inside the palace, where the water cannot be seen, and the hidden rooms are not drawn.

---

## 6. Phones and laptops

- Every chapter has two sets of camera positions: one for wide screens and one for upright phones, where the subject must fit a narrow window.
- On wide screens, captions sit beside the subject. On phones they sit above or below it.
- Every hover has a tap. Tilting the phone looks around, as the mouse does on a laptop. In the hall of mirrors, the candle follows the tilt.
- Vertical swipes always scroll the page, even over the venue model, which turns with horizontal drags only.
- The reply card scrolls inside itself on short screens, and the "Hold to tie" card rests at the bottom so the thread stays in view above it.

---

## 7. How it was built and tested

The invitation was built in one long day, from noon to late at night, by several AI coding agents working side by side, each owning its own files: one for the lake and the engine, one for the palace and its models, one for real-world models and visual quality, one for the reply and blessings, and one for the walk that joins the chapters. Shared documents were the contract between them: where each room stands, which files each one owns, and what is ready. It started from the engine of an earlier wedding site of ours, which was already proven smooth on phones. Only the engine was kept.

Testing:

- A script walks the journey in a real Chrome with the graphics card on, and takes pictures at set points on a phone (390 × 844), a small phone (320 × 640), a phone on its side, a laptop (1280 × 720) and a large screen (1920 × 1080).
- Everything a guest would notice went into a glitch log: more than 50 entries, from a reversed name in the lake to black frames in the hall of mirrors. Each one has a picture, an owner and a status, and was checked again after the fix.
- Speed was only judged on a production build, never on the development server.
- And by eye, again and again. A script can find a black frame, but not a corridor that feels too long.

---

## 8. What we would tell someone starting today

1. **Start with the clock and the rail.** One number for the scroll and one for the hour. Every chapter reads them, so the whole site stays in step.
2. **Plan the places before the chapters.** Measure each room in metres, and decide where it stands in the building before anyone builds it. Joining rooms later means cutting doorways.
3. **Make phones hold it first.** Compressed textures from day one. Retrofitting them is much harder.
4. **Never trust a development server's speed.** Build, serve, then measure.
5. **Give every interaction a way out.** A guest who does not tap must still see everything.
6. **Remove fades and haze rather than add them.** A real path between two places, and crisp text, look better than any transition.
7. **Keep a glitch log with pictures.** Fix the ones a guest would notice first.
