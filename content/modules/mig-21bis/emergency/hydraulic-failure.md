---
module: mig-21bis
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for a hydraulic system failure in the MiG-21bis. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Check hydraulic pressure on both systems and identify which has failed. | FLIGHT Checklist, MiG-21bis Emergency (Hydraulic Failure) |
| 2 | Expect reduced control response if a single system is lost. | FLIGHT Checklist, MiG-21bis Emergency (Hydraulic Failure) |
| 3 | If control boost is lost, fly carefully on the remaining/manual reversion path. | FLIGHT Checklist, MiG-21bis Emergency (Hydraulic Failure) |
| 4 | Reduce airspeed; hold roughly 500 km/h maximum. | FLIGHT Checklist, MiG-21bis Emergency (Hydraulic Failure) |
| 5 | Land immediately with a straight-in approach. | FLIGHT Checklist, MiG-21bis Emergency (Hydraulic Failure) |

## Recognition Cues

- Hydraulic pressure warning or gauge decay on one or both systems.
- Heavier, sluggish, or degraded control response.

## Decision Points

- Single-system failure (degraded but flyable) vs. dual failure (control critical).
- Continue to a suitable field for a straight-in vs. prepare for ejection if control degrades further.

## DCS Notes

- Keep speed at or below ~500 km/h to preserve controllability with degraded hydraulics.
- Plan a long, stable straight-in; avoid abrupt inputs and high-G that overload the remaining system.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-21bis Emergency | https://flightchecklist.app/dcs/mig-21bis/emergency - Hydraulic Failure card | Sim-use hydraulic-failure sequence with speed limit. | paraphrased |

## Conflicts / Open Questions

- Modeled behavior of single vs. dual hydraulic loss and the exact manual-reversion authority need primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic failure | Check both systems; expect reduced control; fly carefully; hold <=500 km/h; land immediately straight-in. | FLIGHT Checklist, MiG-21bis Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
