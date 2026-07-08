---
module: f-86f
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Emergency (alternate) landing gear deployment on the F-86F Sabre when the normal system fails to extend the gear.

## Recognition Cues

- Gear fails to extend or indicate down-and-locked via the normal landing gear handle.
- Known hydraulic/normal-system failure affecting gear extension.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce airspeed below 175 knots (higher airloads can hold the fairing doors closed). | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |
| 2 | Set the Landing Gear Handle to DOWN. | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |
| 3 | Pull and hold the Emergency Landing Gear Release Handle to lower the gear. | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |
| 4 | If needed, yaw the aircraft with rudder pedals to help the main gear lock. | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |
| 5 | Check for safe gear indication on the Landing Gear Position Indicators, then release the Emergency Landing Gear handle. | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |

## Decision Points

- Normal extension truly failed vs. an indication fault.
- Gear confirmed down-and-locked before committing to landing; if not, weigh options.

## DCS Notes

- Emergency gear deployment relies on gravity/airload once the release handle is pulled; keeping below ~175 kts helps the fairing doors open.
- Note on emergency gear retraction (separate system): in the sim it lacks its own hydraulic line, so the gear handle must be UP for doors to open before pressing the retraction button.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 9 Aircraft Operation: Emergency Landing Gear Deployment (p.99) | Primary alternate gear-deployment procedure and speed limit. | paraphrased |

## Conflicts / Open Questions

- None found. Official ED F-86F manual cross-check welcome.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Gear won't extend normally | Below 175 kts; gear handle DOWN; pull+hold Emergency Gear Release Handle; yaw to lock mains; confirm indicators; release handle. | Chuck's Guide p.99 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from Chuck's F-86F Guide Emergency Landing Gear Deployment with page locator. | paraphrased |
