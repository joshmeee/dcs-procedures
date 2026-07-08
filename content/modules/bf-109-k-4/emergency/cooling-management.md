---
module: bf-109-k-4
title: Cooling Management
category: Emergency
status: paraphrased
severity: serious
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Cooling Management

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for keeping the DB 605 liquid-cooled engine within limits in the Bf 109 K-4, and reacting before overheat becomes power loss.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Watch coolant and oil temperatures against their gauge limits, especially in climbs and sustained high power. | Bf 109 K-4 Flight Manual, engine overheating |
| 2 | If temperatures rise, take the radiator flaps off AUTO and open them manually for more cooling airflow. | Chuck's Bf 109 Guide, engine & fuel management |
| 3 | Reduce throttle/RPM to lower heat load if temperatures keep climbing. | Bf 109 K-4 Flight Manual, engine overheating |
| 4 | Limit continuous full-power and MW-50 use; both add heat and are time-limited. | Chuck's Bf 109 Guide, MW-50 |
| 5 | Lower the nose or increase speed to raise cooling airflow when temperatures are marginal. | Bf 109 K-4 Flight Manual, engine overheating |

## Recognition Cues

- Coolant/oil temperature needles approaching or past their marked limits.
- Reduced power, roughness, or rising temperatures during a prolonged climb or dogfight.
- White coolant smoke/steam or a rapid temperature spike after battle damage to a radiator.

## Decision Points

- AUTO radiators keeping up vs manual radiators needed for the current power setting.
- Back off power to save the engine vs hold power for the tactical situation.
- Damaged cooling system (combat hit): treat as an impending seizure and plan to land/glide.

## DCS Notes

- Radiator flaps default to AUTO but AUTO can lag; manual control gives better cooling in climbs and combat, at a small drag cost.
- Sustained overheat leads to coolant loss and engine seizure, so trade power for temperature early rather than late.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS Bf 109 K-4 Flight Manual (ED) | Engine overheating / operating limits | Temperature limits and reduce-power/increase-airflow response. | paraphrased (PDF not fetch-verified; official ED download page confirmed) |
| Chuck's Guide - DCS Bf 109 K-4 | Part 7 - Engine & Fuel Management; MW-50 | Radiator management and MW-50 heat/time considerations. | paraphrased |

## Conflicts / Open Questions

- Exact temperature limit values and modeled AUTO-radiator behavior need DCS testing and manual page locators.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Temps climbing | Radiators to MANUAL and open; reduce power; increase airspeed/lower nose. | Bf 109 K-4 Flight Manual | paraphrased |
| Cooling damaged | Expect seizure; reduce power and set up a forced landing/glide. | Bf 109 K-4 Flight Manual | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased cooling checklist grounded in the ED Bf 109 K-4 manual and Chuck's guide. | paraphrased |
