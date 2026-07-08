---
module: l-39
title: Air Restart / Engine Relight
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Air Restart / Engine Relight

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist to relight the L-39ZA AI-25TL engine in flight, choosing the windmilling or APU-assisted method by RPM.

## Status

- Status: `paraphrased`
- Source level: `cross-check` (Chuck's Guide primary, FLIGHT Checklist cross-check)
- DCS tested: no

## Recognition Cues

- RPM (N1), EGT/JPT and fuel flow drop; engine spooling down in flight.
- Decide method by N1: above 15% supports a windmilling restart; below 15% needs the APU (Sapphire-5 / "Turbo").

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Throttle to STOP. | Chuck's Guide, Part 7 Engine Relight | paraphrased |
| 2 | Windmilling restart (N1 > 15%): keep airspeed above ~430 km/h (235 kts) and confirm RPM > 15%. | Chuck's Guide, Part 7 Engine Relight A | paraphrased |
| 3 | Windmilling: press the ENGINE starter button ~2 s; 3-6 s later move throttle STOP -> IDLE, then throttle up as RPM rises. | Chuck's Guide, Part 7 Engine Relight A | paraphrased |
| 4 | APU-assisted restart (N1 < 15%): hold airspeed ~300-350 km/h (160-190 kts); press TURBO (APU) ~2 s. | Chuck's Guide, Part 7 Engine Relight B | paraphrased |
| 5 | APU: when TURBINE STARTER caution shows, press the ENGINE starter ~2 s; 3-6 s later move throttle STOP -> IDLE and progressively throttle up. | Chuck's Guide, Part 7 Engine Relight B | paraphrased |
| 6 | Watch EGT/JPT during light-off (cross-check: keep below ~600 deg C); if relight fails, set up a forced landing or eject. | FLIGHT Checklist L-39 (Airstart) | paraphrased |

## Decision Points

- N1 above or below 15% selects windmilling vs. APU-assisted restart.
- Airspeed available for windmilling (>~430 km/h) vs. slowing to the APU band (~300-350 km/h).
- Relight succeeds, or commit to forced landing / ejection.

## DCS Notes

- The Sapphire-5 APU ("Turbo") supplies starter air; during a normal start it auto-disconnects once HPC RPM reaches ~41.5-44.5%.
- FLIGHT Checklist and Chuck's Guide agree on method selection by RPM; the EGT ceiling is a FLIGHT Checklist cross-check value.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros | Part 7, Engine Relight Procedure A (Windmilling) & B (APU-Assisted) | Method selection by N1, airspeeds, starter/APU sequence | paraphrased |
| FLIGHT Checklist - L-39 Albatros | Emergency page, "Engine Flameout - Airstart" | EGT ceiling and failure branch cross-check | paraphrased |

## Conflicts / Open Questions

- No method conflict between sources. Needs DCS test of RPM thresholds and timing.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, N1 > 15% | Throttle STOP; >430 km/h; ENGINE starter 2 s; +3-6 s throttle to IDLE; throttle up. | Chuck's Guide Part 7 Relight A | paraphrased |
| Flameout, N1 < 15% | Throttle STOP; 300-350 km/h; TURBO 2 s; at TURBINE STARTER caution, ENGINE starter 2 s; throttle to IDLE. | Chuck's Guide Part 7 Relight B | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 Relight + FLIGHT Checklist; promoted to paraphrased. | paraphrased |
