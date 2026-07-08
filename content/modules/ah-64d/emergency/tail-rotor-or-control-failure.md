---
module: ah-64d
title: Tail Rotor / Control Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Tail Rotor / Control Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for loss of tail-rotor authority or a jammed/severed flight-control path in the AH-64D.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft; use airspeed to keep the fuselage aligned instead of relying on pedal authority. | Chuck's AH-64D Guide, control systems |
| 2 | Loss of tail-rotor thrust: reduce power/torque to cut the yaw you can no longer counter. | Chuck's AH-64D Guide, control systems |
| 3 | Establish forward airspeed so the vertical stabilizer helps hold heading. | Chuck's AH-64D Guide, control systems |
| 4 | Control jam or severance: BUCS provides emergency fly-by-wire; either crew station can take BUCS control depending on the jam location. | AH-64D official docs, BUCS |
| 5 | Plan a running (roll-on) landing with minimal power changes rather than a hover, to limit uncontrolled yaw. | Chuck's AH-64D Guide, control systems |

## Recognition Cues

- Uncommanded yaw, spinning, or pedals with no effect (tail-rotor thrust loss).
- A control axis that will not move or responds abnormally (jam/severance).
- Yaw that worsens with power application and eases as power is reduced.

## Decision Points

- Tail-rotor thrust loss (manage with airspeed and power) vs a control jam/severance (use BUCS).
- Running landing vs autorotation if the emergency also involves power loss.
- Which crew station holds BUCS control given where the jam is.

## DCS Notes

- BUCS is emergency fly-by-wire that engages for a jam or severance in the mechanical control run; it can be transferred between the pilot and CPG stations.
- With tail-rotor thrust gone, keep some forward speed and land rolling; chopping power in a hover to zero yaw close to the ground is a common way to lose control.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS AH-64D official documentation (ED HTML mirror) | Back-Up Control System (BUCS) | Emergency fly-by-wire behavior for control jam/severance and station transfer. | paraphrased |
| Chuck's Guide - DCS AH-64D | Part 20 - Aircraft Control Systems | Yaw management with airspeed/power and running-landing technique. | paraphrased |

## Conflicts / Open Questions

- Modeled behavior of BUCS engagement and tail-rotor-loss handling varies in community reports; treat technique here as sim-use pending DCS testing and exact locators.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Tail-rotor thrust lost | Reduce power to cut yaw; add forward airspeed for weathervane stability; roll-on landing. | Chuck's AH-64D Guide | paraphrased |
| Control jam/severance | Use BUCS emergency control; transfer to the working station if needed; land as soon as practical. | AH-64D official docs, BUCS | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased checklist grounded in ED documentation (BUCS/controls) and Chuck's AH-64D Guide. | paraphrased |
