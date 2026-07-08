---
module: f-86f
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Respond to a loss of flight-control boost hydraulic pressure on the F-86F Sabre by selecting the alternate booster hydraulic system.

## Recognition Cues

- Heavier / degraded flight-control response, or loss of normal booster hydraulic pressure indication.
- The Sabre's flight controls are hydraulically boosted; a Normal Booster Hydraulic System and an Alternate Booster Hydraulic System are available.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; confirm degraded flight-control boost / loss of normal hydraulic pressure. | Chuck's Guide, Flight Control Switch (p.37) | paraphrased |
| 2 | Set the Flight Control Switch to ALTERNATE ON so the Alternate Booster Hydraulic System powers the flight controls; confirm the ALTERNATE ON light and positive alternate pressure on the Hydraulic System Indication Selector. | Chuck's Guide, Flight Control Switch (p.37); Start-Up alternate-hydraulic check (p.55) | paraphrased |
| 3 | If the normal system is available again, use RESET, then NORMAL, to return flight controls to the Normal Booster Hydraulic System (confirm the ALTERNATE ON light extinguishes). | Chuck's Guide, Flight Control Switch (p.37); Start-Up (p.56) | paraphrased |
| 4 | Plan the approach for degraded services; use the emergency landing gear deployment procedure if normal gear extension is affected. | Chuck's Guide, Emergency Landing Gear Deployment (p.99) | paraphrased |

## Decision Points

- Normal boost recoverable (RESET/NORMAL restores it) vs. remain on ALTERNATE for the recovery.
- Degraded control authority: is a straight-in recovery preferable to maneuvering?

## DCS Notes

- Flight Control Switch positions: ALTERNATE ON (alternate booster powers controls), NORMAL (normal booster), RESET (returns controls to Normal if the normal system is operative).
- The Hydraulic System Indication Selector lets you read normal vs. alternate system pressure.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 3 Cockpit: Flight Control Switch (p.37); Part 4 Start-Up alternate/normal hydraulic selection (p.55-56); Emergency Landing Gear Deployment (p.99) | Primary source for booster hydraulic system selection and switch logic. | paraphrased |

## Conflicts / Open Questions

- The Sabre models a flight-control booster hydraulic system rather than separate utility/flight systems; an official ED F-86F manual cross-check would confirm exact failure indications.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Loss of flight-control boost | Flight Control Switch -> ALTERNATE ON; confirm ALT light + pressure; RESET->NORMAL if normal system recovers; use emergency gear if needed. | Chuck's Guide p.37, p.99 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote around Sabre flight-control booster hydraulic system (Flight Control Switch) from Chuck's F-86F Guide with page locators. | paraphrased |
