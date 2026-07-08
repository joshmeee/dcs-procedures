---
module: uh-1h
title: Governor Failure
status: paraphrased
last_reviewed: 2026-07-07
---

# Governor Failure

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and keep rotor RPM in the green; guard against overspeed or droop. | Chuck's Guide, Part 8 RPM Governor & Droop Compensator |
| 2 | Set the GOV (governor) switch to EMERGENCY. | Chuck's Guide (autorotation technique; GOV -> EMERGENCY) |
| 3 | In EMERGENCY governing, control rotor/engine RPM manually with the throttle; make small, smooth twist inputs. | Chuck's Guide, Part 8 RPM Governor & Droop Compensator |
| 4 | Coordinate throttle with collective: as you raise collective, add throttle; as you lower it, reduce throttle, to hold RPM. | Chuck's Guide, Part 8 |
| 5 | Reduce workload and land as soon as practical while manually managing RPM. | Chuck's Guide, Part 8 |

## Recognition Cues

- Rotor/engine RPM wandering, overspeeding, or drooping without a matching collective change.
- RPM not holding steady when it normally would under the automatic governor.
- Low/high rotor RPM audio or warning.

## Decision Points

- Restore governing via GOV EMERGENCY, or is manual throttle control needed for the rest of the flight?
- Continue to a prepared landing area versus land immediately if RPM control is marginal.
- If RPM cannot be maintained and power is effectively lost, transition to autorotation.

## DCS Notes

- The UH-1H GOV switch has an EMERGENCY position that hands rotor/engine RPM control to the pilot's throttle. Chuck's guide uses exactly this (GOV -> EMERGENCY) when practicing engine-out/autorotation.
- Manual throttle governing is twitchy: small inputs, and always cross-check RPM against collective movement.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS UH-1H Huey | Part 8 Powerplant -> "RPM Governor & Droop Compensator"; autorotation technique (set GOV switch to EMERGENCY) | Governor function, EMERGENCY position, and manual throttle governing. | paraphrased |

## Conflicts / Open Questions

- Exact nominal rotor-RPM band and any placard limits from the official manual text are not yet transcribed (image-based PDF); sim test recommended to confirm target RPM.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Governor failure | GOV switch to EMERGENCY; govern RPM manually with throttle; coordinate throttle with collective; land as soon as practical. | Chuck's Guide, Part 8 | paraphrased |
| RPM uncontrollable | If RPM cannot be held and power is lost, lower collective and autorotate. | See Engine Failure and Autorotation | paraphrased |

## Review Log

- 2026-07-07: Upgraded from starter template to `paraphrased`. GOV EMERGENCY and manual throttle governing grounded in Chuck's Guide (Part 8 RPM Governor & Droop Compensator; autorotation technique).
