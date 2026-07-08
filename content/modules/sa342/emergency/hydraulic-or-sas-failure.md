---
module: sa342
title: Hydraulic / SAS Failure
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic / SAS Failure

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - SA342 Gazelle Emergency | https://flightchecklist.app/dcs/sa342-gazelle/emergency - "Hydraulic Failure" card | Control-force management, target speed, running-landing preference. | paraphrased |

## Recognition Cues

- Increased control forces on cyclic and collective.
- Hydraulic caption/warning.
- Reduced control smoothness or stability augmentation.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Expect and prepare for increased control forces. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 2 | Avoid abrupt control inputs. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | Reduce speed to roughly 100 km/h for controllable handling. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | Land at the nearest suitable area. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 5 | Prefer a running landing over a hover. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Decision Points

- A gentle running landing is safer than a precise hover with heavy controls.
- Land at the nearest suitable site rather than continuing the mission.
- If control degrades further, treat as a control-failure emergency.

## DCS Notes

- Expect a noticeable jump in stick forces in the DCS Gazelle once hydraulics are lost; fly smoothly and plan a shallow approach.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic failure | Expect heavy controls; no abrupt inputs; ~100 km/h; nearest site; run it on. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact DCS control-force increase not yet sim-tested.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist SA342 emergency page. | paraphrased |
