# Pseudocode: the general logic of Premier

The rough order of things, in plain words. It is **simplified** on purpose: the exact methods are
not in here, and this is not the source code.

`→` means "then".

## Contents

1. [From logo to page](#1-from-logo-to-page)
2. [One place for every choice](#2-one-place-for-every-choice)
3. [Day to night](#3-day-to-night)
4. [Choosing a floor](#4-choosing-a-floor)
5. [Opening a floor](#5-opening-a-floor)
6. [Into a room](#6-into-a-room)
7. [Looking round](#7-looking-round)
8. [Keeping it smooth](#8-keeping-it-smooth)

---

## 1. From logo to page

```text
show the logo while the site loads
WHEN everything is ready → the white page becomes the nav bar
```

---

## 2. One place for every choice

```text
remember what the visitor chose: view, home, room, time of day
building, camera and panels all follow that choice
```

---

## 3. Day to night

```text
WHEN the slider moves → sky, sun and lamps glide to the new hour
```

---

## 4. Choosing a floor

```text
WHEN you point at a floor → light it up and show its flag
WHEN you click it, or press it in the lift → open it
```

---

## 5. Opening a floor

```text
lift the floors above → open the front → show the furniture
WHEN you leave → do the same in reverse
```

---

## 6. Into a room

```text
move the camera into the room → look round
```

---

## 7. Looking round

```text
WHILE you drag → turn the view with the finger
WHEN you let go → glide on a little, then stop
```

---

## 8. Keeping it smooth

```text
the first screen comes first, the rest follows
```
