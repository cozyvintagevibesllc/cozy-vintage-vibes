# Prompts: build your own lake palace invitation

Short prompts for an AI coding agent, one for each part of the invitation, in the order to paste them.
They say what to build and how it should feel. The details are yours to decide, so your invitation
will not be a copy.

**Tips**

- Paste the master brief first, then one prompt at a time, and check the result before the next.
- Give the agent the matching screenshot from the table below.
- Look at every step on a laptop and on a phone. Most guests will open the link in WhatsApp.
- For the hard parts, give the agent the matching part of [pseudocode.md](pseudocode.md).

## What you need to bring

| What | Details |
|---|---|
| The palace | A carved water facade and a gatehouse with a courtyard, modelled with real stone textures. |
| Real models | A boat, hands, a candle holder, lanterns, trees, houses and birds: free CC0 or CC BY models, credited. |
| Photos | Five photos of one couple for the mirrors, ten for the celebration cards. Free ones stand in for the real couple's. |
| Typefaces | Cormorant Garamond, Cinzel and Great Vibes. |

## Contents

| # | Prompt | Screenshot |
|---|---|---|
| 0 | [Master brief](#0-master-brief-paste-this-first) | [01-opening.jpg](screenshots/01-opening.jpg) |
| 1 | [Words, colours and one day](#1-words-colours-and-one-day) | · |
| 2 | [One canvas and the scroll rail](#2-one-canvas-and-the-scroll-rail) | · |
| 3 | [Models and textures that phones can hold](#3-models-and-textures-that-phones-can-hold) | · |
| 4 | [Lights and sharpness](#4-lights-and-sharpness) | · |
| 5 | [The opening: sunrise and gold names](#5-the-opening-sunrise-and-gold-names) | [01-opening.jpg](screenshots/01-opening.jpg) |
| 6 | [The arrival: across the lake](#6-the-arrival-across-the-lake) | [02-arrival.jpg](screenshots/02-arrival.jpg) |
| 7 | [The palace gate](#7-the-palace-gate) | [03-gate.jpg](screenshots/03-gate.jpg) |
| 8 | [One walk through the palace](#8-one-walk-through-the-palace) | · |
| 9 | [Mehendi](#9-mehendi) | [04-mehendi.jpg](screenshots/04-mehendi.jpg) |
| 10 | [Our story: the Sheesh Mahal](#10-our-story-the-sheesh-mahal) | [05-our-story.jpg](screenshots/05-our-story.jpg) |
| 11 | [The date](#11-the-date) | [06-the-date.jpg](screenshots/06-the-date.jpg) |
| 12 | [The celebrations](#12-the-celebrations) | [07-celebrations.jpg](screenshots/07-celebrations.jpg) |
| 13 | [The venue](#13-the-venue) | [08-venue.jpg](screenshots/08-venue.jpg) |
| 14 | [The feast](#14-the-feast) | [09-feast.jpg](screenshots/09-feast.jpg) |
| 15 | [Your reply](#15-your-reply) | [10-your-reply.jpg](screenshots/10-your-reply.jpg) |
| 16 | [Blessings](#16-blessings) | [11-blessings.jpg](screenshots/11-blessings.jpg) |
| 17 | [The night](#17-the-night) | [12-the-night.jpg](screenshots/12-the-night.jpg) |
| 18 | [Final check](#18-final-check) | · |

---

## 0. Master brief (paste this first)

```text
Build a wedding invitation as ONE continuous real-time 3D journey through a white marble palace on a lake.
Order: sunrise opening, boat ride, gate, mehendi, Sheesh Mahal, date, celebrations, venue, feast, reply,
blessings, fireworks at night. The day passes with the scroll, from dawn to night, with no fades.
Phones come first.
Every chapter has one big 3D moment and one thing the guest does: tap, trace, drag, hold.
Set up the project with empty chapters and the names, date and city in one file, then wait.
```

---

## 1. Words, colours and one day

```text
Keep every word in one content file: the couple, the date, the city, the five celebrations, the venue.
A personal link (?to=Name) puts the guest's name on the gate and in the reply form.
Colours: dawn lake blue, marble ivory, three golds, marigold, maroon. Cormorant Garamond for lines,
Cinzel for small capitals. Text sits on the 3D world with crisp, tight shadows only: no dark haze.
One clock for the whole site: the scroll gives an hour, and the hour places the sun on a real arc and
picks the sky, light, fog and water colours (pseudocode 5).
```

---

## 2. One canvas and the scroll rail

```text
One 3D canvas fixed behind the page; each chapter is a tall section with a pinned screen inside.
Turn the scroll into one number, the rail: the opening is −1 to 0, then one unit per chapter.
Every 3D part reads the rail, so scroll, camera and text always agree (pseudocode 1).
Mount each chapter a little before the camera reaches it and free it after it is passed, so a phone
never holds the whole palace at once (pseudocode 2). The wheel scroll is smoothed.
A small wick of beads on the right edge shows the chapter you are in.
```

---

## 3. Models and textures that phones can hold

```text
Every texture and model is GPU-compressed, so textures stay compressed in the graphics memory.
Plain image textures crashed iPhones: the tab ran out of memory. Never use one in 3D.
Never give phones lower model detail than laptops. Only the number of petals and the effects may drop.
Before a chapter is seen, compile its shaders in small slices and upload its textures a few per frame
(pseudocode 2). After upload, let go of each texture's decoded copy in normal memory.
Credit every model and photo with its author and licence in one credits file.
```

---

## 4. Lights and sharpness

```text
Chapters declare their own lamps, but the renderer sees one fixed pool of lights: each frame the
lamps that matter most for the view are copied into it. The light count never changes, so the
shaders never recompile in the middle of a scroll (pseudocode 3).
Watch the typical frame time, and step the resolution and effects down when frames come late, and
back up when they are fast again. Phones never go below 1.5 pixels per CSS pixel (pseudocode 4).
```

---

## 5. The opening: sunrise and gold names

```text
No loading screen: the opening IS the scene. A deep blue sky turns gold over a misty lake, kites
fly and marigold petals drift, and the names "Aarav & Meera" stand in real 3D gold over the water.
The names write themselves in from left to right and a band of sunlight runs across them (pseudocode 6).
Above: "The wedding of"; below: the line, the date, then "Begin the celebration" once the palace is
ready behind the haze. Only two font files are needed to start. Never show the names in the lake.
```

---

## 6. The arrival: across the lake

```text
"The Arrival": the camera sits low in a wooden boat that crosses the lake to the palace's water gate.
The lake is a true mirror broken by waves, with a sun path on the water and the boat's wake drawn in
the shader from the boat's position (pseudocode 7). Boat and camera share one pose, so the guest feels
every swell. Egrets lift off the water as the boat comes near; mist lifts as the morning goes on.
Tilt the phone or move the mouse to look around. Kites, petals and birds all move on the GPU (pseudocode 8).
```

---

## 7. The palace gate

```text
"The Palace Gate": a carved gatehouse with studded teak doors and a marigold toran across the lintel.
The toran's strands are real chains that sway in the wind (pseudocode 9). Tap it: the strands swing,
hundreds of petals burst off and stay on the steps, bells ring and the heavy doors swing open.
Scrolling opens them too, so nobody is stuck. Light and dust pour out through the opening gap.
Inside: a sunlit courtyard with a fountain whose water overflows its bowls. The line "Padharo mhare des."
```

---

## 8. One walk through the palace

```text
After the gate there are no cuts: the guest walks through real spaces from one chapter to the next,
a corridor, a passage, a long stair up to the roof, along the roof terraces, and finally up off the
parapet over the lake. Each join is a smooth path at eye height, walked at a steady pace that sets
off and stops gently, the head looking a few metres ahead (pseudocode 10).
The hour moves on where the sky cannot be seen. Build the corridors and stair from the palace's own
materials, and cut real doorways where a chapter needs a way out.
```

---

## 9. Mehendi

```text
"Mehendi": a chamber with light through jali screens and the bride's hands palms up on a cushion.
The henna design is drawn once in code into a picture that the hand shader reads. The scroll draws it
in order, and a finger or the cone under the mouse traces it at once (pseudocode 11).
The ink spreads into the skin, sits dark and glossy, then dries to orange-brown. The initials A and M
hide in the palm mandalas and glint when the guest traces over them: "Can you find them?"
Bangles and silk sleeves cover the wrists.
```

---

## 10. Our story: the Sheesh Mahal

```text
"Our Story": a dark hall of a thousand mirrors lit only by the guest's own candle, held at the right.
The mosaic is drawn by the shader: each mirror piece has its own tilt, so the candle lights a new
scatter of them as it moves (pseudocode 12). On a laptop the candle follows the pointer.
Five framed mirrors hold five photos of the couple, seen as in old silvered glass. The camera visits
each one with its caption; a tap opens the photo full screen with Previous and Next.
Keep the hall dimly readable everywhere: a black screen looks broken.
```

---

## 11. The date

```text
"The Date": a white roof terrace at sunset with five great brass diyas on pedestals, rows of small
diyas and marigold garlands along the parapet. "Light the five diyas to reveal the day."
Each tap lights one; the scroll lights the rest so nobody is stuck. Each lit flame sends its embers
up in a curl to write its fifth of "20 · 02 · 2027" in fire over the lake (pseudocode 13), and the
words Saturday, 20, February, 2027, Udaipur appear one by one, then "Save the date".
```

---

## 12. The celebrations

```text
"The Celebrations": a marble pavilion with five arches on the roof, and five cards that stand in them:
Haldi, Sangeet, Baraat, Pheras, Reception, each with a photo, a meaning, the day and time.
A card turns over to its venue, dress code and colour swatches. The chosen celebration lights its
arch and washes the whole space in its colour, turmeric to royal blue.
On wide screens each card stands in its arch on screen (pseudocode 14). On phones, a row to swipe,
where the card in the middle is the chosen one.
```

---

## 13. The venue

```text
"The Venue": the real palace as a 1:50 model on a carved stone pedestal, in a round basin of water.
It is the same palace models, not a stand-in, with a mirrored copy under the water as its reflection.
Scroll turns it slowly; drag turns it freely and a flick keeps it spinning (pseudocode 15).
Two buttons turn it by 30 degrees. A paper card: "Where we wed", the name, the address, the day,
the time, and Map, Travel and Stay. Vertical swipes on the model must still scroll the page.
```

---

## 14. The feast

```text
"The Feast": a dining hall at golden hour, the guest seated at a low table before a silver thali.
"Serve the first dish" adds six dishes of Rajasthan one by one, each with its name and one line:
dal baati churma to ghewar. A tap anywhere serves too. Each dish drops in, gravies fill to the brim,
and steam rises (pseudocode 16). Then "The thali is full" and "Clear the thali".
The food is built in code with colours from noise, no textures to download.
Give the hall its own warm reflections, so the silver does not mirror the sky.
```

---

## 15. Your reply

```text
"Your Reply": a marble balcony over the lake at golden hour. An ivory card: name, "Joyfully accept" or
"Regretfully decline", the number of guests, the celebrations, the meal and a note.
To send it, "Hold to tie": a red-and-gold kalava thread winds round the pillar while the button is
held, and when it is knotted the reply is sent (pseudocode 17). Let go early and it unwinds.
Then "Thank you", and the guest's lamp glides out to the lake. Keyboard users tie it with Enter.
Store replies on the server, and allow "Change my reply".
```

---

## 16. Blessings

```text
"Blessings": a roof terrace at sunset with two domed kiosks, a brass urli of floating marigolds,
and rose petals drifting in the evening wind.
Every tap showers rose petals from that point and adds one to a counter shared by all guests,
sent to the server in small batches (pseudocode 18). A written blessing lights a diya on the
parapet and joins a small wall of recent blessings.
```

---

## 17. The night

```text
"The Finale": the camera rises off the parapet and swings out over the lake as night falls,
looking back at the lit palace. Fireworks burst over it and in the lake's mirror.
Floating lamps drift out on the water: the family's, one for every guest who said yes, and the
guest's own after "Release your lamp" (pseudocode 19).
"Every lamp on the water is a guest who said yes." End with the names and the date.
```

---

## 18. Final check

```text
Walk the whole journey on a laptop, a small phone, a large phone, a phone on its side and a tablet.
Every line of text must be readable and no card cut off. No black frames, no pops, no stutters.
Look for the walk passing through a wall, lamps that pop in, and light that jumps between chapters.
Test with a production build on a real graphics card, never on the development server.
Give every tap a way that works with the scroll alone and with the keyboard (pseudocode 20).
```
