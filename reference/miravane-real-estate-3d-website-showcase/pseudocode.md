# Pseudocode: the general logic of Miravane

The rough order of things, in plain words. It is **simplified** on purpose: the exact methods are
not in here, and this is not the source code.

`→` means "then".

## Contents

1. [From logo to bay](#1-from-logo-to-bay)
2. [One place for every choice](#2-one-place-for-every-choice)
3. [The sea](#3-the-sea)
4. [Afternoon to night](#4-afternoon-to-night)
5. [Opening a villa](#5-opening-a-villa)
6. [Into a room](#6-into-a-room)
7. [The map](#7-the-map)
8. [Booking](#8-booking)
9. [Keeping it smooth](#9-keeping-it-smooth)

---

## 1. From logo to bay

```text
show the logo while the site loads
WHEN everything is ready → the page runs off and the bay appears
```

---

## 2. One place for every choice

```text
remember what the visitor chose: place, villa, floor, room, time of day
the view, the map and the panels all follow that choice
```

---

## 3. The sea

```text
the waves run in, climb the sand and run back, again and again
```

---

## 4. Afternoon to night

```text
WHEN the slider moves → sky, sea and lamps glide to the new hour
```

---

## 5. Opening a villa

```text
fly to the villa → lift the roof → show the furnished floor
WHEN you leave → do the same in reverse
```

---

## 6. Into a room

```text
move the view into the room → look round
WHEN you pick another room → walk on to it
```

---

## 7. The map

```text
show where the visitor is and which way they look
WHEN you click a place on the map → go there
```

---

## 8. Booking

```text
villa + days + guests → add up the price → show what the request will look like
```

---

## 9. Keeping it smooth

```text
the first screen comes first, the rest follows
```
