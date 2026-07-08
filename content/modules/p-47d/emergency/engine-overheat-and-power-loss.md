---
module: p-47d
title: Engine Overheat and Power Loss
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - P-47D Emergency | https://flightchecklist.app/dcs/p-47d-thunderbolt/emergency - "Engine Overheating (CHT / Oil High)" and "Engine Failure - In Flight" cards | Cooling actions, best-glide speed, restart sequence. | paraphrased |
| Chuck's Guide - P-47D | https://chucksguides.com/aircraft/dcs/p-47d/ - Engine & Fuel Management (Engine Limits & Parameters) | Radial engine limits and cowl-flap/turbo context. | secondary |
| Shared - Warbird Engine Overheat | [../../../shared/warbird-engine-overheat.md](../../../shared/warbird-engine-overheat.md) | Warbird overheat family flow. | cross-check |

## Recognition Cues

- Cylinder head temperature (CHT) or oil temperature climbing beyond the normal band.
- Power loss, roughness, or reduced manifold pressure/RPM response.
- Rising temps that do not respond to power changes suggest committing to a landing.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the airplane and preserve airspeed/energy. | Shared warbird flow | paraphrased |
| 2 | Reduce power to lower engine stress if CHT/oil is high. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 3 | Open the cowl flaps to increase cooling airflow. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 4 | Enrich the mixture and increase airspeed to help cool the engine. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 5 | Discontinue any climb and level or descend. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 6 | If power is failing, set best glide (about 160-180 MPH) and attempt a restart: alternate tank, boost pump on, mixture full rich, mags both, throttle advanced gently. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 7 | If temps/power do not stabilize, pick a field and commit to a landing. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |

## Decision Points

- Temperature stabilizes with cowl flaps open and reduced power: continue at reduced stress.
- Temperature keeps rising or power keeps falling: land as soon as practical.
- Engine no longer reliable: fly the forced-landing profile rather than troubleshooting too long ([engine failure forced landing](./engine-failure-forced-landing.md)).

## DCS Notes

- The R-2800 is air-cooled: cowl flaps and airspeed are the primary cooling tools, and cowl flaps open adds drag.
- Sustained high-power/low-speed climbs are the usual overheat trigger in the DCS P-47D.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| CHT / oil high | Reduce power; cowl flaps open; mixture rich; speed up; stop climbing; monitor. | FLIGHT Checklist, Engine Overheating | paraphrased |
| Power failing | Best glide ~160-180 MPH; alternate tank; boost on; mixture rich; mags both; gentle throttle; field if no restart. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact DCS CHT/oil limit numbers not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist P-47D emergency page; Chuck's Guide for radial-engine limits context. | paraphrased |
