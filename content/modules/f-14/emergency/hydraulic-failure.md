---
module: f-14
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for a hydraulic problem in the F-14. The Tomcat uses a Flight hydraulic system and a Combined hydraulic system; loss of pressure affects flight controls, gear, brakes, and the arresting hook, each of which has a backup path.

## Recognition Cues

- Hydraulic pressure indications low/zero, degraded or sluggish control response, or gear/flap/hook that will not operate normally.
- Loss tends to follow engine failure/damage, since the pumps are engine-driven (Heatblur, Gear & Ground Handling).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and reduce to a controllable speed; plan a gentle, low-workload approach without abrupt maneuvers. | Heatblur, Gear & Ground Handling | paraphrased |
| 2 | Identify which system is lost (Flight vs Combined) and expect the associated controls/services to degrade. | Heatblur, Gear & Ground Handling | paraphrased |
| 3 | For gear, use the emergency extension: the nitrogen bottle provides a one-shot blow-down of the landing gear. | Heatblur, Gear & Ground Handling, emergency extension | paraphrased |
| 4 | Expect braking from the backup accumulators: roughly 13-14 wheel-brake applications, or about 3 parking-brake applications, are available. | Heatblur, Gear & Ground Handling, brakes | paraphrased |
| 5 | If arresting-hook hydraulics/electrics are lost, drop the hook mechanically (pull the handle out and rotate it 90 degrees counter-clockwise). | Heatblur, Gear & Ground Handling, arresting hook | paraphrased |
| 6 | Land as soon as practical and minimize configuration changes late in the approach. | Heatblur, Gear & Ground Handling | paraphrased |

## Decision Points

- Single system lost -> continue with the affected services degraded; plan the recovery around what still works.
- Emergency gear extension is one-shot -> confirm the gear is actually needed down-and-locked before committing.
- Braking is limited to accumulator applications -> budget brake use; consider the arresting hook/cable if available.

## DCS Notes

- The combined system powers gear extension/retraction; loss forces the nitrogen one-shot emergency extension.
- On applicable jets a stabilator auxiliary power path exists; treat late-approach control margin conservatively in the sim.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-14 Manual | Systems > Gear & Ground Handling: emergency extension, backup accumulators, arresting-hook mechanical backup | Backup gear/brake/hook paths and control-margin cautions. | paraphrased |

## Conflicts / Open Questions

- Exact per-system control-surface loss table not fully captured here; needs a dedicated pass against the Heatblur flight-controls/hydraulics systems pages plus a DCS sim-test before promotion.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic loss | Slow down; fly a gentle pattern; ID lost system; nitrogen one-shot gear; ~13-14 accumulator brake apps; mechanical hook if needed; land ASAP. | Heatblur, Gear & Ground Handling | paraphrased |
| Gear won't extend | Use nitrogen blow-down (one-shot) via the gear handle emergency path. | Heatblur, Gear & Ground Handling | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-14 manual (Gear & Ground Handling). Status paraphrased; per-system loss detail and DCS sim-test still pending.
