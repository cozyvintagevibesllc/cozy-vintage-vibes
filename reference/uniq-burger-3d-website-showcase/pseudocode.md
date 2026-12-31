# Pseudocode: the general logic of Uniq Burger

The rough order of things, in plain words. It is **simplified** on purpose: the exact methods are
not in here, and this is not the source code.

`→` means "then".

## Contents

1. [From logo to page](#1-from-logo-to-page)
2. [One order for the whole site](#2-one-order-for-the-whole-site)
3. [One section at a time](#3-one-section-at-a-time)
4. [Stacking the burger](#4-stacking-the-burger)
5. [Turning the menu](#5-turning-the-menu)
6. [Filling the scale](#6-filling-the-scale)
7. [Changing the offer](#7-changing-the-offer)
8. [Packing the order](#8-packing-the-order)
9. [Keeping it smooth](#9-keeping-it-smooth)

---

## 1. From logo to page

```text
show the logo while the first screen gets ready
WHEN it is ready → the logo moves into the nav bar and the page opens
```

---

## 2. One order for the whole site

```text
every section adds to the same order
the nav bar always shows its weight, the order section its price
```

---

## 3. One section at a time

```text
WHEN the scrolling stops between two sections → glide on to a whole one
```

---

## 4. Stacking the burger

```text
WHILE you scroll → the next layer lands → the weight goes up
```

---

## 5. Turning the menu

```text
WHILE you scroll → turn the page
WHEN you tap a dish → add it and stamp it
```

---

## 6. Filling the scale

```text
WHEN you tap a food → it drops on the pan → weight and price follow
WHEN the pile is a combo → use the lower price
```

---

## 7. Changing the offer

```text
show an offer for a moment → tear it off → show the next
WHEN you swipe → do it at once
```

---

## 8. Packing the order

```text
WHEN the order is placed → box the pizza → fill the bag → close and seal it
```

---

## 9. Keeping it smooth

```text
the first screen comes first, the rest follows
```
