---
title: "Starlink Mini on 12V: which charger works and how long it runs on a battery"
summary: "Real power draw (16-21 W measured in our car), which USB-C chargers work and which don't, a fused 12V line and battery run-times. With numbers."
seoTitle: "Starlink Mini 12V: charger, power draw and battery life"
seoDescription: "How to power Starlink Mini from 12V in a car: real power draw (16-21 W), 12V socket adapter, fusing and how many hours it runs on a battery."
date: 2026-11-13
updated: 2026-12-12
image: "/media/taller-lampara-itv.jpg"
imageAlt: "Andrés working in the Pajero's engine bay in the workshop"
category: overland
kind: guide
translationOf: como-alimentar-starlink-mini-12v-coche
tags: [starlink, starlink mini, 12v, power draw, batteries, overland, guide]
faq:
  - q: "How much power does Starlink Mini use?"
    a: "Starlink quotes an average of 25 to 40 W. We measured 16 W with the dish still on the car and 21 W in the field. For battery maths, 30 W average is a good reference."
  - q: "Does it work with any USB-C car charger?"
    a: "No. It needs 100 W USB-C Power Delivery (20 V / 5 A) to run properly, and below 65 W it won't work. Most cheap 12 V socket chargers fall short."
  - q: "Can it be wired directly to 12V?"
    a: "Yes. It accepts 12 to 48 V DC input. The right way is a dedicated line from the battery with a fuse and a switch."
  - q: "How long does it run on a battery?"
    a: "At 30 W average, 8 hours is about 240 Wh, roughly 20 Ah at 12 V. A 500 Wh power station covers a long day with margin."
  - q: "Can it drain the car battery?"
    a: "Yes, if you leave it on for hours with the engine off. Fit a switch and, if you'll use it a lot while parked, a leisure battery."
---

The dish is the flashy part, but what causes the most trouble with a Starlink Mini in a car is **power**. Chargers that can't cope, cables that get hot, flat starter batteries in the morning… Here are the numbers and three ways to power it properly.

## What Starlink Mini needs

| Spec | Value |
|---|---|
| DC input | 12 to 48 V, 60 W |
| USB-C Power Delivery | 100 W (20 V / 5 A) recommended |
| Minimum USB-C that works | 65 W (below that it won't start) |
| Average draw | 25 to 40 W |
| Idle draw | about 15 W |

From Starlink's specifications and official support. For our maths we use **30 W average**.

**What we measured** in the Starlink app: **16 W** with the dish on the Pajero's roof and the car parked, and **21 W** in the field right after connecting it. Less than the spec sheet, but for battery sizing we still use 30 W.

From the 12 V socket we use **Starlink's official socket to USB-C adapter**. It costs more than a generic one, but it delivers the power the dish needs and protects it from spikes.

## Option 1: direct 12V line (best for a permanent install)

1. **Fuse close to the battery.** 60 W at 12 V is 5 A; a 7.5 to 10 A fuse protects the cable without blowing for nothing.
2. **Cable of the right gauge.** For a few metres, 1.5 mm² is plenty at 5 A. On longer runs, go thicker to avoid voltage drop.
3. **Switch or relay.** To turn it off without unplugging anything and avoid draining the battery with the engine off.
4. **A proper connector** to the dish cable, and everything well secured: on a trail, anything hanging ends up rubbing.

## Option 2: 100 W USB-C (the quick one)

A 12 V socket charger or power bank with **100 W USB-C PD** and the official **USB-C to power connector** cable. Easy and removable, but:

- A 30 or 45 W charger **won't do**. Check the wattage before buying.
- The USB-C cable matters too: it has to be rated 100 W (5 A).
- Many old 12 V sockets get hot under sustained load: if yours does, move to option 1.

## Option 3: battery or power station (for camp)

To use it while parked without touching the car's battery. The maths at 30 W average:

| Use | Energy | At 12 V |
|---|---|---|
| 1 hour | 30 Wh | 2.5 Ah |
| 8 hours | 240 Wh | 20 Ah |
| 24 hours | 720 Wh | 60 Ah |

Add 10-20% for conversion losses. A power station of around 500 Wh covers a long day with margin; for several days without starting the engine, a leisure battery and, if you can, a solar panel.

![The Pajero in the mountains](/media/pajero-montana.jpg)

## Common mistakes

- **Low-power USB-C charger**: the dish reboots or doesn't start at all.
- **No dedicated fuse**: one chafed cable and you have a serious problem.
- **Thin cable on a long run**: voltage drop and heat.
- **Leaving it on all night** on the starter battery.

Next in the series: [how to install Starlink Mini in a car](/en/news/how-to-install-starlink-mini-in-a-car).

{{affiliate:starlink}}
