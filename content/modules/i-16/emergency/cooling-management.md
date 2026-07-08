---
module: i-16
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

Compact sim checklist to keep the Shvetsov M-63 radial within limits on the I-16 using the cowl louvres and oil radiator flaps.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- Oil temperature drifting outside the 60-75 deg C normal band (approaching/exceeding 85 deg C).
- Cylinder Head Temperature (CHT) trending toward the 235 deg C ceiling, or dropping below the 120 deg C minimum (overcooling).

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Scan engine temperatures about every 30 seconds. | Chuck's Guide, Part 7 Engine Operation & Limits | paraphrased |
| 2 | If running hot, open the engine cowl louvres (control lever forward) and open the oil radiator flaps. | Chuck's Guide, Part 7 Engine Controls / overheat remedies | paraphrased |
| 3 | If running cold (before landing or in a descent), close the cowl louvres and oil radiator flaps (aft) to prevent overcooling. | Chuck's Guide, Part 6 Landing (louvres/flaps closed) | paraphrased |
| 4 | Hold the limits: oil 60-75 deg C normal (keep below 85, max ~3 min at 85); CHT keep above 120 deg C and do not exceed 235 deg C for more than ~5 min. | Chuck's Guide, Part 7 Engine Limitations | paraphrased |
| 5 | Do not use Boost Augmentation (WEP) for more than 5 minutes. | Chuck's Guide, Part 7 (Boost Augmentation) | paraphrased |

## Decision Points

- Overheat (open louvres/flaps, reduce load) vs. overcool (close them).
- Temperatures controllable vs. escalating (see [engine-overheat-and-power-loss.md](./engine-overheat-and-power-loss.md)).

## DCS Notes

- Cowl louvres control lever: forward = open, aft = closed. Keep them closed on the ground and during landing to avoid overcooling.
- The M-63 is air-cooled; airflow (airspeed) plus louvre/flap position is the primary temperature lever.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS I-16 Ishak Series 24 | Part 7, Engine Controls / Engine Operation & Limitations (cowl louvres, oil radiator flaps, temperature limits, boost limit); Part 6 Landing | Cooling controls and limits | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of thermal response.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Running hot | Open cowl louvres + oil radiator flaps; oil <85 C, CHT <235 C; reduce load. | Chuck's Guide Part 7 | paraphrased |
| Running cold | Close louvres/flaps; keep CHT >120 C. | Chuck's Guide Part 6/7 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 cooling/limits; promoted to paraphrased. | paraphrased |
