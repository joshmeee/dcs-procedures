---
module: f-4e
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

Compact simulator checklist for a hydraulic problem in the F-4E. The jet has three ~3,000 psi circuits: PC-1 and PC-2 (primary flight controls) and the Utility system (secondary actuators plus gear, brakes, and services).

## Recognition Cues

- CHK HYD GAGES telelight illuminates when a system drops below about 1,500 psi or a pump fails; it extinguishes above about 1,750 psi (Heatblur F-4E, Hydraulics).
- Degraded roll/pitch response, or gear/brakes not operating normally.
- Note: a right-side Utility failure may show no gauge pressure loss, making it harder to diagnose.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and slow to a controllable speed; plan a gentle pattern with no abrupt maneuvers or large power changes. | Heatblur F-4E, Landing (emergency pattern) | paraphrased |
| 2 | Identify the affected system from CHK HYD GAGES and control response: PC-1, PC-2, or Utility. | Heatblur F-4E, Hydraulics | paraphrased |
| 3 | Expect the stabilator auxiliary power path to assist longitudinal control if PC-1 falls below about 1,000 psi (equipped jets). | Heatblur F-4E, Hydraulics, stabilator aux | paraphrased |
| 4 | If the Utility system is lost, lower the gear with the compressed-air emergency extension (pull the gear handle aft; the rear cockpit EMERG LDG GEAR handle does the same). | Heatblur F-4E, Gear & Ground Handling, emergency extension | paraphrased |
| 5 | Plan for reduced braking; the drag chute uses a reserve accumulator giving roughly 10 brake applications, and must not be deployed above 200 KIAS. | Heatblur F-4E, Gear & Ground Handling, drag chute | paraphrased |
| 6 | Land as soon as practical with a stabilized, shallow (2-3 degree) approach. | Heatblur F-4E, Landing | paraphrased |

## Decision Points

- Single PC system lost -> flight controls degrade but remain flyable; keep inputs smooth.
- Utility lost -> commit to emergency gear extension and budget limited braking.
- Control authority marginal near approach speed -> keep speed up until configured and avoid abrupt inputs.

## DCS Notes

- Utility supplies secondary actuators on all surfaces except the stabilator; the stabilator is driven by both PC systems plus the auxiliary unit.
- Right-side Utility loss without a gauge indication is a modeled diagnostic trap; cross-check control feel.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-4E Manual | Systems > Hydraulics: PC-1/PC-2/Utility, CHK HYD GAGES thresholds, stabilator aux below 1,000 psi | System identification and control-effect expectations. | paraphrased |
| Heatblur F-4E Manual | Systems > Gear & Ground Handling: compressed-air emergency extension, drag chute limits | Emergency gear and braking fallbacks. | paraphrased |
| Heatblur F-4E Manual | Emergency Procedures > Landing: emergency pattern guidance | Gentle-approach handling with a hydraulic failure. | paraphrased |

## Conflicts / Open Questions

- None found. DCS sim-test still required to confirm gauge behavior and stabilator-aux engagement in the current version.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic loss | Slow down; ID PC-1/PC-2/Utility via CHK HYD GAGES; smooth inputs; compressed-air gear if Utility lost; drag chute <=200 KIAS (~10 brake apps); shallow stabilized land. | Heatblur F-4E, Hydraulics + Gear & Ground Handling | paraphrased |
| Utility lost | Emergency gear extension via gear handle aft (or rear EMERG LDG GEAR handle). | Heatblur F-4E, Gear & Ground Handling | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-4E manual (Hydraulics, Gear & Ground Handling, Landing). Status paraphrased; DCS sim-test pending.
