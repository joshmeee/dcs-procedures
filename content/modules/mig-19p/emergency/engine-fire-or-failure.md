---
module: mig-19p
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

Engine fire or engine failure on the twin-engine MiG-19P. Isolate a single-engine fire and recover on the good engine; handle dual failure as a poor-glide-ratio deadstick with a restart attempt or ejection.

## Recognition Cues

- Single-engine fire: fire warning, smoke/flame, abnormal temperatures on one engine.
- Failure: RPM/EGT rollback on one or both engines; asymmetric yaw with one engine out.
- Dual failure: total loss of thrust, rapid energy bleed (the MiG-19 glides poorly).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Single-engine fire: move the affected throttle to OFF. | FLIGHT Checklist, MiG-19P Engine Fire - Single Engine | paraphrased |
| 2 | Single-engine fire: activate the fire extinguisher. | FLIGHT Checklist, MiG-19P Engine Fire - Single Engine | paraphrased |
| 3 | Single-engine: hold single-engine airspeed at or above ~350 km/h. | FLIGHT Checklist, MiG-19P Engine Fire - Single Engine | paraphrased |
| 4 | Single-engine: land as soon as possible on the remaining engine; eject if the fire persists. | FLIGHT Checklist, MiG-19P Engine Fire - Single Engine | paraphrased |
| 5 | Dual failure: hold best glide, about 400 km/h. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 6 | Dual failure: throttles OFF then IDLE, attempt restart one engine at a time (see [Air Restart](./air-restart.md)). | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |
| 7 | Dual failure: MAYDAY, squawk 7700; if no relight below ~2,000 m, EJECT. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |

## Decision Points

- Single-engine fire vs. dual failure: one engine means fly away and land; both out means restart-or-eject on a tight altitude budget.
- Fire persists after extinguisher vs. out: a persistent fire is an eject situation.
- Restart altitude: the MiG-19's poor glide ratio makes the ~2,000 m relight/eject floor decisive.

## DCS Notes

- The MiG-19P has two Tumansky RD-9B engines; treat single-engine handling and dual failure as distinct cases.
- ~350 km/h single-engine speed, ~400 km/h glide, and the ~2,000 m floor are community sim-use values; not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-19P Emergency | "Engine Fire - Single Engine", "Dual Engine Failure" cards | Primary paraphrase source for the sequences and values. | paraphrased |
| Chuck's Guide - DCS MiG-19P | Engine & Fuel Management; In-Air Engine Restart | Secondary cross-check for engine handling. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm fire-extinguisher switchology, single-engine speed, and the relight/eject floor against the official manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single-engine fire | Affected throttle OFF; extinguisher; hold ~350 km/h; land soon; eject if fire persists. | FLIGHT Checklist, MiG-19P Engine Fire | paraphrased |
| Dual engine failure | Glide ~400 km/h; throttles OFF then IDLE; restart one at a time; MAYDAY 7700; eject if no relight below ~2,000 m. | FLIGHT Checklist, MiG-19P Dual Engine Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequences; cross-checked Chuck's Guide. | paraphrased |
