---
module: mig-15bis
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

![Generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)

## Purpose

Relight the MiG-15bis engine in flight after a flameout (not a fire). Establish gliding energy, meet relight conditions, and be ready to commit to a forced landing or ejection if the relight fails.

## Recognition Cues

- Engine RPM/EGT decaying to windmill values with no fire indication.
- Loss of thrust with the throttle still advanced.
- Fuel available and no fire warning (a fire means secure the engine, do not relight).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Establish best glide, about 340-380 km/h. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 2 | Confirm no fire before attempting a relight. | FLIGHT Checklist, MiG-15bis Engine Fire (fire = do not relight) | paraphrased |
| 3 | Throttle to IDLE, then attempt the relight. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 4 | Declare a MAYDAY with position. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 5 | Jettison drop tanks if fitted. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 6 | Identify a landing area while the relight is attempted. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 7 | If no relight above about 500 m AGL, eject; otherwise fly a forced landing. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |

## Decision Points

- Relight envelope: too slow or too high can prevent a successful airstart; hold the glide speed.
- Relight succeeds vs. fails: a failed relight approaching the ejection floor forces an eject decision.
- Altitude budget: every relight attempt costs altitude; do not sacrifice the ejection floor chasing one.

## DCS Notes

- Chuck's Guide documents a dedicated "Engine Relight (Air Start) Procedure" for the DCS module; use it for exact switch positions once read offline.
- Best-glide 340-380 km/h and the ~500 m AGL floor are community sim-use values; not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | "Engine Failure" card (relight/glide/eject logic) | Primary paraphrase source for the sequence and values. | paraphrased |
| Chuck's Guide - DCS MiG-15bis | Engine Relight (Air Start) Procedure | Secondary cross-check for the airstart switch flow. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm the exact relight airspeed/altitude envelope and ignition switchology against Chuck's airstart section and the ED manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout relight | Glide 340-380 km/h; confirm no fire; throttle IDLE then relight; MAYDAY; jettison tanks; land or eject above ~500 m. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's airstart section. | paraphrased |
