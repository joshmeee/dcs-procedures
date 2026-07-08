---
module: bf-109-k-4
title: Engine Overheat and Power Loss
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for an overheating or power-losing DB 605 in the Bf 109 K-4 before it becomes a seizure and forced landing.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Reduce throttle and RPM to cut the heat load immediately. | Bf 109 K-4 Flight Manual, engine overheating |
| 2 | Open the radiator flaps fully (manual) and increase airspeed / lower the nose for more cooling airflow. | Bf 109 K-4 Flight Manual, engine overheating |
| 3 | Turn MW-50 off; it adds heat and is only for short high-power bursts. | Chuck's Bf 109 Guide, MW-50 |
| 4 | Check for a cooling-system leak (steam/temperature runaway) that manual radiators cannot fix. | Bf 109 K-4 Flight Manual, engine overheating |
| 5 | If temperature will not stabilize or power keeps falling, start planning a forced landing/glide (see Engine Failure Forced Landing). | Bf 109 K-4 Flight Manual, forced landing |

## Recognition Cues

- Coolant/oil temperature past limits with falling or surging power.
- Rough running, dropping RPM, or a manifold-pressure/power decrease at a fixed throttle.
- Steam or coolant smoke after damage, signalling a leak rather than simple overheat.

## Decision Points

- Recoverable overheat (reduce power, open radiators, temperatures stabilize) vs a leak/seizure that will not.
- Nurse the engine home at reduced power vs commit to a forced landing while you still have altitude.
- MW-50 tactical need vs its heat penalty.

## DCS Notes

- The DB 605 with MW-50 can be pushed to very high power (roughly 1850 hp) but only briefly; holding it invites overheat and detonation.
- Once coolant is lost the engine seizes quickly; if the temperature runs away despite open radiators and low power, treat it as terminal and glide.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS Bf 109 K-4 Flight Manual (ED) | Engine overheating / forced landing | Reduce-power/increase-cooling response and transition to forced landing. | paraphrased (PDF not fetch-verified; official ED download page confirmed) |
| Chuck's Guide - DCS Bf 109 K-4 | Part 7 - Engine & Fuel Management; MW-50 | MW-50 power/heat trade and engine limits. | paraphrased |

## Conflicts / Open Questions

- Exact power/temperature limits and MW-50 time limits need DCS testing and manual page locators.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Overheat + power loss | Throttle/RPM down; radiators open; MW-50 off; add airspeed; watch for a leak. | Bf 109 K-4 Flight Manual | paraphrased |
| Temperature runaway | Treat as impending seizure; set up a forced landing/glide now. | Bf 109 K-4 Flight Manual | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased overheat/power-loss checklist grounded in the ED Bf 109 K-4 manual and Chuck's guide. | paraphrased |
