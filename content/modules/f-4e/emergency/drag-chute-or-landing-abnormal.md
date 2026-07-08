---
module: f-4e
title: Drag Chute / Landing Abnormal
category: Emergency
status: paraphrased
severity: warning
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Drag Chute / Landing Abnormal

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for an abnormal F-4E landing: single-engine approach, drag-chute use/failure, and gear/brake fallbacks.

## Recognition Cues

- Single-engine, hydraulic, or gear/brake problem changing the safe approach speed and rollout plan.
- Drag chute failed to deploy or streamed abnormally.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly a stabilized 2-3 degree approach; hold the minimum maneuvering speed for your config (about 230 kt flaps up, 200 kt slats/flaps out, 250 kt single-engine). | Heatblur F-4E, Landing, emergency pattern | paraphrased |
| 2 | Single-engine landing: reduce gross weight to minimum practical, confirm the good engine inlet ramp fully retracted, turn off non-essential electrical loads, and fly a fully configured 17-unit AoA approach. | Heatblur F-4E, Landing, "Single-Engine Landing" | paraphrased |
| 3 | Extend the air-refuel switch before landing as directed. | Heatblur F-4E, Landing | paraphrased |
| 4 | Deploy the drag chute only at or below 200 KIAS by rotating the front-cockpit handle. | Heatblur F-4E, Gear & Ground Handling, drag chute | paraphrased |
| 5 | If the chute fails, plan on brakes alone - the reserve accumulator gives roughly 10 brake applications, so brake deliberately and consider the departure-end arresting gear if available. | Heatblur F-4E, Gear & Ground Handling, drag chute/brakes | paraphrased |
| 6 | If Utility hydraulics are lost, extend the gear with the compressed-air emergency system before the approach. | Heatblur F-4E, Gear & Ground Handling, emergency extension | paraphrased |

## Decision Points

- Chute available -> deploy at/below 200 KIAS to shorten rollout.
- Chute failed -> ration ~10 brake applications; favor a long runway or arresting gear.
- Single-engine and heavy -> keep speed up until configured; avoid abrupt turns and large power changes.

## DCS Notes

- The drag chute draws hydraulic pressure from a reserve accumulator; overspeed deployment above 200 KIAS risks losing it.
- Emergency gear extension is a compressed-air blow-down usable from either cockpit (front gear handle aft, or rear EMERG LDG GEAR handle).

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-4E Manual | Emergency Procedures > Landing: "Single-Engine Landing", emergency pattern speeds (230/200/250 kt, 17-unit AoA) | Approach speeds and single-engine configuration. | paraphrased |
| Heatblur F-4E Manual | Systems > Gear & Ground Handling: drag chute (200 KIAS max, ~10 brake apps, reserve accumulator), compressed-air emergency gear | Drag-chute limits, braking budget, and gear fallback. | paraphrased |

## Conflicts / Open Questions

- Blown-tire and barrier/arresting-gear engagement specifics are not fully covered by the sourced pages and remain a gap. Needs a DCS sim-test.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single-engine landing | Min weight; good-engine ramp retracted; non-essential elec OFF; probe EXTEND; fully configured 17-unit AoA, ~250 kt until slowing. | Heatblur F-4E, Landing | paraphrased |
| Drag chute | Deploy at/<=200 KIAS via front handle; if it fails, ~10 accumulator brake apps only - brake deliberately. | Heatblur F-4E, Gear & Ground Handling | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-4E manual (Landing, Gear & Ground Handling). Status paraphrased; DCS sim-test pending.
