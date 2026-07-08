---
module: ah-64d
title: Hydraulic / SAS Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Hydraulic / SAS Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for a hydraulic system loss or degraded stability augmentation (SAS/FMC) in the AH-64D.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first; expect heavier, less-damped control response as augmentation drops out. | Chuck's AH-64D Guide, control systems |
| 2 | Identify which system failed: Primary (flight-control power via the FMC) or Utility (secondary/other services). | AH-64D official docs, hydraulics |
| 3 | Primary lost: the aircraft can still be flown on the Utility system, but without FMC stability, hold modes, or BUCS. | AH-64D official docs, hydraulics |
| 4 | Reduce aggressive inputs and slow to a stable, controllable airspeed. | Chuck's AH-64D Guide, control systems |
| 5 | Avoid tasks that need the lost services (e.g. rotor brake, turret, stores) and land as soon as practical. | AH-64D official docs, hydraulics |

## Recognition Cues

- Hydraulic caution/warning and a change in control feel or damping.
- Loss of hold modes, attitude hold, or stabilator response.
- Utility-side symptoms: rotor brake, weapons turret, ammo handling, or tailwheel unlock inoperative.

## Decision Points

- Primary vs Utility failure: which capabilities remain.
- Degraded but flyable (fly gently, land soon) vs control problem serious enough to consider a precautionary landing area now.
- Whether stability loss makes precise hover work unsafe, favoring a running landing.

## DCS Notes

- With the Primary system lost you lose SAS augmentation and BUCS; control is direct and less forgiving, so make small, smooth inputs.
- The FMC commands the flight-control servos only through the Primary hydraulic system, so a Primary loss removes stability and hold modes even though the aircraft still flies on Utility.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS AH-64D official documentation (ED HTML mirror) | Hydraulic systems (Primary/Utility) and FMC/SAS | Which services each system powers and what is lost on failure. | paraphrased |
| Chuck's Guide - DCS AH-64D | Part 20 - Aircraft Control Systems | Degraded control feel and handling with reduced augmentation. | paraphrased |

## Conflicts / Open Questions

- Exact caution/warning wording and modeled handling degradation need DCS testing and manual locators.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Primary hydraulics lost | Fly on Utility; expect no SAS/hold/BUCS; small smooth inputs; slow down; land soon. | AH-64D official docs | paraphrased |
| Utility hydraulics lost | Flight controls remain via Primary; avoid rotor brake/turret/stores tasks; land as practical. | AH-64D official docs | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased checklist grounded in ED documentation hydraulic architecture and Chuck's AH-64D Guide. | paraphrased |
