---
module: mig-19p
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

Relight a flamed-out engine on the MiG-19P in flight. With the aircraft's poor glide ratio, manage altitude carefully and restart one engine at a time.

## Recognition Cues

- One or both engines rolled back to windmill RPM with no fire indication.
- Loss of thrust with throttles advanced; fuel available.
- No fire warning (a fire means secure that engine, do not relight it).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Establish best glide, about 400 km/h. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 2 | Move the affected throttle(s) OFF, then to IDLE to set up the restart. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 3 | Attempt the restart one engine at a time. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 4 | Declare a MAYDAY and squawk 7700. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 5 | If no relight below about 2,000 m AGL, EJECT. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |

## Decision Points

- One engine still running vs. both out: with one running, restart the other while flying the aircraft; with both out, the altitude budget is critical.
- Relight succeeds vs. fails: a failed relight nearing ~2,000 m forces the eject decision.
- Glide ratio: the MiG-19 sinks fast; do not spend the ejection floor on repeated relight attempts.

## DCS Notes

- Chuck's Guide documents an "In-Air Engine Restart Procedure" for the module; use it for exact switch positions once read offline.
- ~400 km/h glide and the ~2,000 m floor are community sim-use values; not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-19P Emergency | "Dual Engine Failure" card (restart-one-at-a-time logic) | Primary paraphrase source for the sequence and values. | paraphrased |
| Chuck's Guide - DCS MiG-19P | In-Air Engine Restart Procedure (Part 8) | Secondary cross-check for the airstart switch flow. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm the relight airspeed/altitude envelope and ignition switchology against Chuck's restart section and the official manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| In-air restart | Glide ~400 km/h; throttle OFF then IDLE; restart one at a time; MAYDAY 7700; eject if no relight below ~2,000 m. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's restart section. | paraphrased |
