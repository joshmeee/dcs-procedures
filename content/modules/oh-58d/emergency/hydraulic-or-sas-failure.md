---
module: oh-58d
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
| FLIGHT Checklist - OH-58D Kiowa Emergency | https://flightchecklist.app/dcs/oh-58d-kiowa/emergency - "Hydraulic Failure - SCAS / Boost Loss" card | Control-force management and land-as-soon-as-practical sequence. | paraphrased |

## Recognition Cues

- Heavier or stiffer cyclic/collective forces than normal.
- Hydraulic caption or SCAS/boost failure indication.
- Degraded stability augmentation or higher pilot workload holding attitude.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce airspeed to lower control loads and workload. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |
| 2 | Anticipate higher control forces and fly smoothly. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |
| 3 | Check and cycle the SCAS/boost per the module's controls. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |
| 4 | Avoid abrupt or large control inputs. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |
| 5 | Land as soon as practical at a suitable site. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |

## Decision Points

- A running landing may be safer than a hover if control precision is degraded.
- Land as soon as practical (not necessarily immediately) unless control is deteriorating.
- If controllability is lost, treat as a control-failure emergency.

## DCS Notes

- Expect noticeably heavier stick forces in the DCS model once boost/SCAS is lost; plan a shallow, stabilized approach.
- Practice the SCAS cycle keybind before relying on it under stress.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic / SCAS loss | Slow down; expect heavy controls; cycle SCAS; no abrupt inputs; land soon. | FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact DCS control-force increase not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist OH-58D emergency page. | paraphrased |
