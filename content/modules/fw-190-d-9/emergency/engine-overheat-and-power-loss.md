---
module: fw-190-d-9
title: Engine Overheat and Power Loss
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a Jumo 213 overheat or power problem on the Fw 190 D-9, including safe use of MW-50 and the MGB emergency mode.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- Coolant temperature above 120 deg C or oil temperature above 130 deg C.
- Rising temperatures during climb or sustained high power; power settings held too long above their permissible time.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the airplane; if overheating, enter a shallow dive to increase airspeed and airflow through the radiator. | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 2 | Reduce throttle (and RPM as needed) and decrease the rate of climb. | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 3 | Set the radiator flaps fully open (AUF). | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 4 | Respect power/time limits: Emergency Power ~3 min, Take-off/Combat/Climb ~30 min, Continuous ~3000 RPM; limit MW-50 use and do not dwell at max power. | Chuck's Guide, Part 7 Power Settings table + MW-50 | paraphrased |
| 5 | If normal engine control is failing, pull the MGB (Motorbedienergeraet) emergency handle - ideally at idle - to run in Notzug: keep boost at or below 1.55 ATA and RPM at or below 2700, watching speed/boost closely. | Chuck's Guide, Part 7 MGB Emergency Mode | paraphrased |
| 6 | If temperatures/power will not stabilize, pick a landing option and be ready to force-land (see [engine-failure-forced-landing.md](./engine-failure-forced-landing.md)). | Chuck's Guide, Parts 6-7 | paraphrased |

## Decision Points

- Overheat manageable with dive/throttle/flaps vs. escalating.
- Normal engine control adequate vs. MGB Notzug emergency mode required.
- Continue vs. commit to a forced landing.

## DCS Notes

- Notzug ("emergency pull") allows higher boost but caps at 1.55 ATA and 2700 RPM - exceeding these damages the engine; pull the handle at idle and load the engine only as far as necessary.
- The Bedienergeraet normally manages prop pitch, mixture and supercharger from the throttle; in Notzug speed control stays automatic but the pilot must monitor boost and RPM.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora | Part 7, Engine Operation & Limits (overheat remedies, power-setting/time table), MW-50, MGB (Motorbedienergeraet) Emergency Mode | Overheat remedies, power/time limits, Notzug caps | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of MGB Notzug behavior and thermal response.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Overheat | Dive for airspeed; reduce throttle/RPM; stop climbing; radiator flaps AUF (open). | Chuck's Guide Part 7 | paraphrased |
| Engine control failing | MGB handle at idle (Notzug); boost <=1.55 ATA, RPM <=2700; monitor closely. | Chuck's Guide Part 7 MGB | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 overheat/limits/MGB; promoted to paraphrased. | paraphrased |
