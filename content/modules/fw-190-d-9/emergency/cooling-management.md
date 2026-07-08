---
module: fw-190-d-9
title: Cooling Management
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Cooling Management

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist to keep the Jumo 213 within coolant/oil limits on the Fw 190 D-9 using the radiator cowl flaps.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- Coolant temperature trending toward or above 120 deg C, or oil temperature above 130 deg C.
- Oil temperature above ~120 deg C is the cue to open the radiator flaps; below ~70 deg C is the cue to close them (overcooling).

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Scan coolant and oil temperatures about every 30 seconds; keep them in the safe band. | Chuck's Guide, Part 7 Engine Operation & Limits | paraphrased |
| 2 | Radiator flaps (Kuehlerklappen) live in Automatic when the control wheel is set half-way between fully open (AUF) and fully closed (ZU). | Chuck's Guide, Part 7 Engine Controls | paraphrased |
| 3 | If temperatures climb, rotate the flap control toward AUF (open, clockwise) to increase cooling. | Chuck's Guide, Part 7 Engine Controls | paraphrased |
| 4 | If temperatures fall (oil below ~70 deg C), rotate toward ZU (closed) to prevent overcooling. | Chuck's Guide, Part 7 Engine Operation & Limits | paraphrased |
| 5 | Keep within limits: coolant 70-120 deg C, oil 110-130 deg C, oil pressure 3-13 kg/cm2. | Chuck's Guide, Part 7 Engine Limits | paraphrased |

## Decision Points

- Automatic flap mode adequate vs. manual override needed for a temperature excursion.
- Overheat (open flaps, reduce load) vs. overcool (close flaps).
- Continue vs. reduce power / descend if limits cannot be held (see [engine-overheat-and-power-loss.md](./engine-overheat-and-power-loss.md)).

## DCS Notes

- Manual radiator control: clockwise/AUF = open, counter-clockwise/ZU = closed; half-way = Automatic.
- The D-9's oil is cooled via the coolant heat exchanger (no separate oil-air cooler), so oil and coolant temperatures move together.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora | Part 7, Engine Controls (radiator flaps) and Engine Operation & Limits (temperature/pressure limits) | Flap operation and cooling limits | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of automatic vs. manual flap behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Temps rising | Open radiator flaps toward AUF; hold coolant <120, oil <130; scan every ~30 s. | Chuck's Guide Part 7 | paraphrased |
| Temps low | Close flaps toward ZU below ~70 deg C oil to avoid overcooling. | Chuck's Guide Part 7 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 cooling/limits; promoted to paraphrased. | paraphrased |
