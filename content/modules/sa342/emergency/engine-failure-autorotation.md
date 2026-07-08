---
module: sa342
title: Engine Failure Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure Autorotation

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - SA342 Gazelle Emergency | https://flightchecklist.app/dcs/sa342-gazelle/emergency - "Engine Failure / Autorotation" card | Immediate-action sequence, approach speed, flare/collective heights. | paraphrased |
| Chuck's Guide - SA-342 Gazelle | https://chucksguides.com/aircraft/dcs/sa-342/ - Part 10 Autorotation | Autorotation technique and rotor-management context. | secondary |

## Recognition Cues

- Loss of engine power/torque with rotor RPM (NR) beginning to droop.
- Engine-out warning and yaw change as anti-torque demand falls.
- Rotor RPM leaving the normal band if collective is not lowered immediately.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower the collective immediately to maintain NR and enter autorotation. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |
| 2 | Establish a stable autorotative descent. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |
| 3 | Declare MAYDAY with position. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |
| 4 | Choose a landing area into wind and hold roughly 100-120 km/h. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |
| 5 | Begin the flare around 30-50 m AGL. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |
| 6 | Raise collective near 2 m AGL to cushion the touchdown. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |

## Decision Points

- Protect NR first; do not chase a restart before the autorotation is stable.
- If altitude is very low, prioritize attitude and flare over reaching a chosen site.
- Into-wind, obstacle-free ground beats a marginally better but distant field.

## DCS Notes

- The Gazelle is light with a fenestron tail; NR management on collective-down is quick but unforgiving if delayed.
- Values are metric (km/h, metres) to match the DCS Gazelle cockpit and the source card.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine failure in flight | Collective down; stabilize auto; MAYDAY; ~100-120 km/h into wind; flare 30-50 m; cushion at 2 m. | FLIGHT Checklist, Engine Failure / Autorotation | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact flare and cushion heights are approximate pending a DCS sim-test pass.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist SA342 emergency page; corroborated by Chuck's Guide Part 10. | paraphrased |
