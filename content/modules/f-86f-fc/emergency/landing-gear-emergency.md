---
module: f-86f-fc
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

Emergency (alternate) landing gear deployment on the F-86F Sabre (Flaming Cliffs variant, same airframe) when the normal system fails.

## Recognition Cues

- Gear fails to extend or indicate down-and-locked via the normal handle.
- Known hydraulic/normal-system failure affecting gear extension.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce airspeed below 175 knots (higher airloads can hold the fairing doors closed). | Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99) | paraphrased |
| 2 | Set the Landing Gear Handle to DOWN. | Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99) | paraphrased |
| 3 | Pull and hold the Emergency Landing Gear Release Handle to lower the gear. | Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99) | paraphrased |
| 4 | If needed, yaw the aircraft with rudder pedals to help the main gear lock. | Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99) | paraphrased |
| 5 | Confirm safe gear indication on the Landing Gear Position Indicators, then release the Emergency Landing Gear handle. | Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99) | paraphrased |

## Decision Points

- Normal extension truly failed vs. an indication fault.
- Gear confirmed down-and-locked before committing to landing.

## DCS Notes

- FC (Flaming Cliffs) simplifies Sabre systems; the emergency gear control may be mapped/automated differently in the FC module. Verify against the FC module's controls.
- Emergency deployment relies on gravity/airload once the release handle is pulled; staying below ~175 kts helps the doors open.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 9 Aircraft Operation: Emergency Landing Gear Deployment (p.99) | Same-airframe primary source; FC controls simplified. | paraphrased |

## Conflicts / Open Questions

- FC-module gear control mapping needs a test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Gear won't extend normally | Below 175 kts; gear handle DOWN; pull+hold Emergency Gear Release Handle; yaw to lock mains; confirm indicators; release. | Chuck's Guide p.99 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from Chuck's F-86F Guide Emergency Landing Gear Deployment (same airframe) with FC caveat. | paraphrased |
