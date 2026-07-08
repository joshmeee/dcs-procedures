---
module: f-4e
title: Electrical Failure
category: Emergency
status: paraphrased
severity: warning
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Electrical Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for a generator/bus failure in the F-4E. Two engine-driven AC generators normally share load through a bus tie; the battery bus keeps a few critical items alive with no generators.

## Recognition Cues

- BUS TIE OPEN indication means one generator has dropped and the remaining generator is carrying the whole aircraft (Heatblur F-4E, Electrics, "Single Generator Failure").
- Important trap: if both generators fail, no GEN OUT light illuminates - diagnose from lost systems, not a single caption.
- Specific equipment goes dead depending on which generator (left or right) failed.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; confirm the failure from BUS TIE OPEN and from which systems have dropped. | Heatblur F-4E, Electrics | paraphrased |
| 2 | Single-generator failure: expect the remaining generator to power the jet through the bus tie; continue with the affected side's equipment lost. | Heatblur F-4E, Electrics, "Single Generator Failure" | paraphrased |
| 3 | Both generators failed (no GEN OUT light): recognize you are on the battery bus with only critical items powered; plan an immediate recovery. | Heatblur F-4E, Electrics, "Complete Generator Failure" | paraphrased |
| 4 | Preserve battery power: shed non-essential electrical loads and get the aircraft configured for landing early. | Heatblur F-4E, Electrics (battery bus scope) | paraphrased |
| 5 | Recover as soon as practical; expect degraded instruments/avionics on battery power. | Heatblur F-4E, Electrics | paraphrased |

## Decision Points

- Single generator -> mission may continue with degraded systems, but plan conservatively.
- Both generators -> battery endurance is limited; treat it as a land-immediately case.
- Confirm which critical systems (e.g., ejection light stays powered off the battery bus) remain before committing.

## DCS Notes

- The manual does not model a ram-air-turbine/emergency generator for dual-generator failure; battery bus is the last electrical reserve.
- The nickel-cadmium battery (~11 Ah) keeps the battery bus alive with engines off.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-4E Manual | Systems > Electrics: generators, bus architecture, "Single Generator Failure" (BUS TIE OPEN), "Complete Generator Failure" (no GEN OUT light), battery bus | Failure recognition and load-management framing. | paraphrased |

## Conflicts / Open Questions

- The manual lists per-generator lost-system tables but no formal step-by-step load-shed procedure; exact drill order is inferred and flagged. Needs a DCS sim-test before promotion.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single generator | BUS TIE OPEN; remaining generator carries the jet; note lost side equipment; continue conservatively. | Heatblur F-4E, Electrics | paraphrased |
| Dual generator | No GEN OUT light; you're on battery bus (critical items only); shed loads; land immediately. | Heatblur F-4E, Electrics | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-4E manual (Systems > Electrics). No dedicated electrical *procedure* page exists; systems page used. Status paraphrased; DCS sim-test pending.
