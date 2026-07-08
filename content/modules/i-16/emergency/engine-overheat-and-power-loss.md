---
module: i-16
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

Compact sim checklist for an M-63 overheat or power problem on the I-16, and safe use of Boost Augmentation.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- Oil temperature above 85 deg C or CHT trending toward/over 235 deg C.
- Power settings held beyond their permissible time (see limits), or Boost Augmentation used too long.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the airplane; if overheating, enter a dive to increase airspeed and airflow to the engine intake. | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 2 | Reduce throttle and RPM, and decrease the rate of climb. | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 3 | Open the engine cowl louvres and oil radiator flaps fully. | Chuck's Guide, Part 7 (overheat remedies) | paraphrased |
| 4 | Respect power/time limits: Take-off 2300 RPM ~4 min; Emergency Power 2300 RPM ~5 min (manifold >910 mm Hg only briefly); Boost Augmentation (WEP) max 5 min; MCP 2200 RPM, Best Economy 1800 RPM continuous. | Chuck's Guide, Part 7 Engine Limitations | paraphrased |
| 5 | Match the supercharger gear to altitude: first gear (low blower) 0-3000 m, second gear (high blower) at/above 3000 m. | Chuck's Guide, Part 7 Supercharger Operation | paraphrased |
| 6 | If temperatures/power will not stabilize, pick a field and be ready to force-land (see [engine-failure-forced-landing.md](./engine-failure-forced-landing.md)). | Chuck's Guide, Part 6-7 | paraphrased |

## Decision Points

- Overheat manageable with dive/throttle/louvres vs. escalating toward a failure.
- Boost/WEP worth the time limit vs. backing off to a continuous setting.
- Continue vs. commit to a forced landing.

## DCS Notes

- Boost Augmentation is the WEP control (raises manifold pressure); do not exceed 5 minutes.
- Keep manifold pressure above 910 mm Hg only briefly (30-second/overspeed window ~2350 RPM); sustained overboost damages the engine.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS I-16 Ishak Series 24 | Part 7, Engine Operation & Limitations (overheat remedies, power-setting/time table, Boost Augmentation), Supercharger Operation | Overheat remedies, power/time limits, supercharger gearing | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of thermal/power behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Overheat | Dive for airflow; reduce throttle/RPM; stop climbing; open cowl louvres + oil flaps. | Chuck's Guide Part 7 | paraphrased |
| Using WEP | Boost Augmentation max 5 min; manifold >910 mm Hg only briefly; watch CHT/oil. | Chuck's Guide Part 7 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 overheat/limits/supercharger; promoted to paraphrased. | paraphrased |
