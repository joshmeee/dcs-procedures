---
module: a-10c-ii
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: serious
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for a landing-gear extension malfunction (no three-down-and-locked) in the A-10C II.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Move the gear handle DOWN and check for three green (down-and-locked) indications. | A-10C II Flight Manual, landing gear |
| 2 | No three green: press the signal/indicator lights test to confirm the lamps are working. | A-10C II Flight Manual, landing gear |
| 3 | Check left hydraulic system pressure, which normally powers gear extension. | A-10C II Flight Manual, landing gear |
| 4 | If gear is still not down and locked, use the auxiliary/emergency gear extension (AUX LG EXT) to let the gear free-fall and lock. | A-10C II Flight Manual, landing gear |
| 5 | Keep speed at or below the gear-extension limit while working the problem. | Chuck's A-10C Guide, landing / limits |
| 6 | Confirm indications, then plan the landing; for a partial/unsafe gear, plan the softest touchdown and roll-out you can. | A-10C II Flight Manual, emergency landing |

## Recognition Cues

- Gear handle down without three green, a red gear-unsafe indication, or a handle warning light.
- A wheel that shows unsafe/in-transit while others show locked.
- Loss of left hydraulic pressure preventing normal extension.

## Decision Points

- Lamp/indicator fault vs an actual gear that failed to lock.
- Normal extension recoverable vs commit to AUX/emergency free-fall extension.
- All-up (gear-up/partial) landing vs divert to the best runway and emergency crews.

## DCS Notes

- The auxiliary extension is one-way: once you free-fall the gear you cannot retract it normally, so use it when committed to landing.
- Stay under the gear-extension speed limit or you can damage/blow the gear during emergency extension.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS A-10C II Tank Killer Flight Manual (ED) | Emergency procedures - landing gear malfunction | Signal-lights check, left-hydraulic check, and AUX/emergency extension. | paraphrased (PDF not fetch-verified; from vetted source lead) |
| Chuck's Guide - DCS A-10C | Landing / aircraft limits | Gear-extension speed limit and landing setup. | paraphrased |

## Conflicts / Open Questions

- Exact ED-manual page locators pending (PDF exceeds automated fetch size). Gear-limit speed needs confirmation against the installed module and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| No three green | Test signal lights; check left hydraulic pressure; recheck handle DOWN. | A-10C II Flight Manual | paraphrased |
| Still unsafe | Use AUX LG EXT to free-fall and lock the gear; stay below gear-limit speed. | A-10C II Flight Manual | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased gear-malfunction checklist grounded in the ED A-10C II manual and Chuck's A-10C Guide. | paraphrased |
