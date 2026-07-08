---
module: mig-15bis
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

![Generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)

## Purpose

Engine fire or engine failure (flameout / power loss) on the single-engine MiG-15bis. Secure a fire, or preserve gliding energy and attempt a relight, then land or eject.

## Recognition Cues

- Fire: fire warning, smoke/flame, rising or abnormal engine temperatures.
- Failure: RPM/EGT rollback, loss of thrust, no response to throttle.
- Airframe cues: yaw/sink as thrust decays.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fire: throttle to IDLE, then OFF. | FLIGHT Checklist, MiG-15bis Engine Fire | paraphrased |
| 2 | Fire: close both fuel cocks. | FLIGHT Checklist, MiG-15bis Engine Fire | paraphrased |
| 3 | Failure: hold best glide, about 340-380 km/h. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 4 | Declare a MAYDAY (guard frequency) with position. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |
| 5 | Jettison drop tanks if fitted. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |
| 6 | Failure: attempt a relight (see [Air Restart](./air-restart.md)); Fire: do not relight. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 7 | Identify a landing area; if fire is out or a relight succeeds, fly a forced landing. | FLIGHT Checklist, MiG-15bis Forced Landing | paraphrased |
| 8 | Eject if the fire continues, or if no relight, while above about 500 m AGL. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |

## Decision Points

- Fire vs. simple flameout: a fire means secure the engine and do NOT relight; a flameout may be relit.
- Relight succeeds vs. fails: failed relight below the safe ejection floor forces an immediate eject decision.
- Fire extinguished vs. persists: a persistent fire is an eject situation above ~500 m AGL.

## DCS Notes

- Best-glide 340-380 km/h and the ~500 m AGL ejection floor are community sim-use values from FLIGHT Checklist; not DCS-version tested here.
- The MiG-15bis is single-engine; there is no "good engine" to fly away on. Energy management is everything.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | "Engine Fire", "Engine Failure", "Forced Landing" cards | Primary paraphrase source for the sequences and values. | paraphrased |
| Chuck's Guide - DCS MiG-15bis | Engine Fire Detection & Extinguisher; Engine Fire Emergency Procedure | Secondary cross-check for fire-system switchology. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm exact fuel-cock/fire-extinguisher switchology and the modeled ejection floor against the ED manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Throttle IDLE then OFF; both fuel cocks CLOSED; MAYDAY; jettison tanks; land if out, eject if it persists (>500 m). | FLIGHT Checklist, MiG-15bis Engine Fire | paraphrased |
| Flameout | Glide 340-380 km/h; MAYDAY; jettison tanks; attempt relight; land or eject above ~500 m. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequences; cross-checked Chuck's Guide. | paraphrased |
