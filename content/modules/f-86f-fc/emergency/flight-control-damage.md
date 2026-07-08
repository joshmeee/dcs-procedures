---
module: f-86f-fc
title: Flight Control Damage
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Flight Control Damage

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Respond to degraded or damaged flight-control boost on the F-86F Sabre (Flaming Cliffs variant) by selecting the alternate booster hydraulic system and flying within remaining control authority.

## Recognition Cues

- Heavier/degraded or asymmetric control response, or loss of normal booster hydraulic pressure.
- The Sabre's flight controls are hydraulically boosted, with a Normal and an Alternate Booster Hydraulic System.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; unload and reduce speed to regain controllability. | Chuck's Guide (F-86F), Flight Control Switch (p.37) | paraphrased |
| 2 | If normal boost is lost, set the Flight Control Switch to ALTERNATE ON so the Alternate Booster Hydraulic System powers the controls; confirm the ALTERNATE ON light. | Chuck's Guide (F-86F), Flight Control Switch (p.37); Start-Up alternate-hydraulic check (p.55) | paraphrased |
| 3 | If the normal system recovers, use RESET then NORMAL to return controls to the Normal Booster Hydraulic System. | Chuck's Guide (F-86F), Flight Control Switch (p.37); Start-Up (p.56) | paraphrased |
| 4 | Use available trim to hold attitude; plan a straight-in recovery at a controllable speed. | Chuck's Guide (F-86F), Flight Control Switch / trim (p.37) | paraphrased |
| 5 | If control is unrecoverable, transition to ejection criteria. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82) | paraphrased |

## Decision Points

- Normal boost recoverable (RESET/NORMAL) vs. remain on ALTERNATE for recovery.
- Is remaining control authority enough for a straight-in, or is ejection the safer choice?

## DCS Notes

- FC (Flaming Cliffs) simplifies Sabre systems; the Flight Control Switch behavior and trim may be modeled differently than in the full-fidelity module. Verify against the FC module.
- Flight Control Switch positions: ALTERNATE ON, NORMAL, RESET (returns to Normal if the normal system is operative).

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 3 Flight Control Switch / booster hydraulics (p.37); Part 4 Start-Up hydraulic selection (p.55-56) | Same-airframe primary source for control-boost handling; FC systems simplified. | paraphrased |

## Conflicts / Open Questions

- FC damage modeling and control-boost behavior need an FC-module test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Degraded flight-control boost | Unload/slow; Flight Control Switch -> ALTERNATE ON; RESET->NORMAL if normal recovers; trim; straight-in; eject if unrecoverable. | Chuck's Guide p.37 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote around Sabre booster hydraulic Flight Control Switch from Chuck's F-86F Guide with FC caveat. | paraphrased |
