---
title: "Regularity rally: what it is, how it works and how to get started (step by step)"
summary: "Set average speeds, secret time controls, the tripmaster and tenths of a second. A guide to understanding regularity rallies and running your first event, told from inside our Pajero."
seoTitle: "What is a regularity rally and how to get started"
seoDescription: "What a regularity rally is: set average speeds, secret time controls, the tripmaster, penalties and what you need to run your first event."
date: 2026-12-19
image: "/media/selva-frontal.jpg"
imageAlt: "ACM Motorsport's 1989 Mitsubishi Pajero on a gravel regularity stage"
category: rally-raid
kind: guide
translationOf: que-es-un-rally-de-regularidad
tags: [regularity, tripmaster, co-driver, roadbook, guide]
faq:
  - q: "Does the fastest crew win a regularity rally?"
    a: "No. The winner is the crew that gets closest to the ideal time set by the imposed average speed. Going faster than you should is penalised just like going slower."
  - q: "What happens if I reach a secret control early?"
    a: "You're penalised for every second or tenth you're early, exactly as if you were late. The exact scoring is set by each event's regulations."
  - q: "What is a tripmaster?"
    a: "A precision odometer that measures the distance covered on the stage. With that distance and the set average, the co-driver knows whether you're early or late."
  - q: "Can I use my phone's GPS for regularity?"
    a: "For training and learning, yes. For competing it falls short: in our case the screen read 0.0 and we still got penalised tenths. That's why we built our own tripmaster."
  - q: "Do I need a race car to get started?"
    a: "No. We race a 1989 Mitsubishi Pajero. What each event requires in safety, insurance and licence is in its regulations, and that's the first thing to read."
  - q: "What does the co-driver do in regularity?"
    a: "Reads the roadbook, tracks distance and time and tells the driver whether they're ahead of or behind the average. In regularity the co-driver is half the result."
---

In a regularity rally **the first one to the finish doesn't win**. The winner is whoever can drive at exactly the average speed the organisers set for each stage, no faster and no slower. Sounds easy until there's a hairpin, a gravel climb and a village in the middle of the stage.

It's the discipline we started our 2026 season with in Objetivo Dakar ("Objective Dakar"), the project to take a 1989 Pajero to the Dakar, and in this guide I explain it step by step: the concepts, the maths, how a stage is driven and the mistakes that cost the most.

## What a regularity rally is, in one sentence

A race where the organisers tell you **what average speed to drive at** and time you at points you don't know about to check you did. Every difference from the ideal time, early or late, adds penalty points. Fewest points wins.

## The concepts you need to know

- **Set average (imposed average):** the average speed you must hold on a stage, for example 50 km/h. A stage can have several.
- **Average change:** the point on the route where the average switches to a new one. It's marked in the roadbook, usually with a distance or a landmark.
- **Secret control:** a timing point hidden on the stage. You don't know where it is, so you have to be on time all the way.
- **Roadbook:** the route book. Boxes with cumulative distance, a drawing of the junction and the direction to take. We explain it in detail in [how to read a rally roadbook](/en/news/how-to-read-a-rally-roadbook-dakar).
- **Tripmaster:** the precision odometer that measures distance covered. It's the co-driver's key tool.
- **Calibration:** adjusting the tripmaster so it measures the same as the organisers. Many events provide a stretch of known length to do it.

## How it's calculated: an example with numbers

It all comes from one simple formula: **ideal time = distance ÷ average speed**.

| Item | Value |
|---|---|
| Stage distance | 5.00 km |
| Set average | 50 km/h |
| Ideal time | 6:00.0 |
| Your actual time | 5:58.4 |
| Difference | 1.6 s early |

Those 1.6 s early are penalised the same as arriving 1.6 s late. Here, going faster means losing.

![The maths of a regularity stage: 5 km at 50 km/h, ideal time 6:00.0](/media/regularidad-cuentas-tramo.jpg)

*Any stage: at 1.6 seconds early you're already picking up penalties.*

A trick to keep the average in your head: **50 km/h is 13.89 metres per second**. If 60 seconds after the start the tripmaster reads 900 m instead of 833 m, you're about 4.8 seconds early and it's time to lift off.

## Step by step: how to drive a stage

### 1. Before the start: calibrate and prepare

Calibrate the tripmaster on the calibration stretch the organisers provide. It's the most underrated step: **a 1% error on a 5 km stage is 50 metres, which at 50 km/h is 3.6 seconds** of penalty just for measuring wrong.

Then go through the roadbook with your co-driver: where the average changes are, the tricky junctions and the slow zones (villages, tight bends, water crossings).

### 2. At the start: on the exact minute

You leave at your time, with the tripmaster at zero and the stopwatch running. One second late at the start is a second you drag along the whole stage.

### 3. During the stage: the co-driver calls, the driver adjusts

The co-driver compares real and ideal distance and keeps calling: "two seconds early", "one late", "on time". The driver corrects **smoothly**. Braking hard every time you're early kills your rhythm and leaves you late in the next section.

Slow zones have to be anticipated: if you know there's a village where you can't do 50, it pays to arrive a little early to make up for it.

### 4. At average changes

When the roadbook marks a change, the new average applies from that exact point. This is where most crews lose points: you need the change ready before you get there, not start doing sums once you've passed it.

### 5. Secret controls

You won't see them coming, or you'll see them when it's too late to correct. That's why the rule is to be on average all the time, not only when you suspect a control.

![Pajero arriving at a control with a marshal](/media/selva-control.jpg)

*Arriving at a control at the Raid La Selva.*

## The co-driver is half the rally

In regularity the co-driver isn't a passenger: they run the roadbook, track distance and time, anticipate average changes and decide when to push or lift. A crew that understands each other and talks clearly wins more tenths than any gadget.

## The tripmaster: measuring right is everything

You can start training with a phone app, but in competition it shows. It happened to us: **with the phone GPS the screen read 0.0 and we still got hit with 4 and 7 tenths**. So for the Pajero we didn't buy one: we built it in the workshop.

- A **Raspberry Pi 5** as the brain.
- An **RTK GPS, u-blox ZED-F9P**, with centimetre-level corrections.
- A **Hall-effect sensor on the wheel** to measure distance without relying on GPS alone.
- A **7" touchscreen** for the co-driver.

![Parts of the tripmaster built in the ACM Motorsport workshop](/media/regularidad-tripmaster-taller.jpg)

*The Pajero's tripmaster, built in the workshop.*

![The Pajero's cockpit with the navigation equipment](/media/pajero-cabina-navegacion.jpg)

*The Pajero's cockpit, where regularity is won or lost.*

## Rookie mistakes that cost the most

1. **Not calibrating**, or calibrating in a rush. The error builds up over the whole stage.
2. **Braking hard** when early instead of correcting little by little.
3. **Getting lost in the roadbook.** A wrong turn is hundreds of metres and the whole stage gone.
4. **Not anticipating average changes** or slow zones.
5. **Relying only on your phone** to compete.
6. **Leaving the start line late.**

## What you need for your first event

- A road-legal car and whatever the event requires for safety. We race a **1989 Mitsubishi Pajero**.
- A **co-driver**, even if they're starting out with you.
- A **tripmaster** or, to begin with, a regularity app, plus a solid mount for the co-driver.
- A **stopwatch** and a way to talk without shouting (intercom or headsets).
- The **event regulations**, read in full: licence, insurance, timings and scoring change from one event to the next.

## We lived it in Objetivo Dakar

In episode 6 we drove 770 km to Salou to train regularity and roadbook (video in Spanish). Spoiler: the weekend gets complicated.

{{video:xJ8g1Qms29E}}

![Andrés Cubero with number 21](/media/andres-dorsal-21-retrato.jpg)

*Number 21 at the Off-Road Classic Cup.*

## Why start here

Regularity forces you to know your car inside out and to work as a team under pressure. It's the best school before jumping to rally raid, where navigation is everything. That's why the Objetivo Dakar roadmap starts here: **2026 Offroad Classic Cup, 2027 CERTT (Spanish cross-country championship) and Rallye du Maroc, 2028 Dakar**. The whole plan is in [our roadmap to 2028](/en/news/road-to-dakar-2028-roadmap).

If you like the project, [the team T-shirt](/en/shop) is the best way to come along for the ride. For cold mornings in the parc fermé, have a look at the [hoodies](/en/shop/hoodies) or the rest of our [4x4 T-shirts](/en/shop/4x4-t-shirts).

{{product:camiseta-racing-culture-acm}}
