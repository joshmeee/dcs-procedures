---
module: oh-58d
title: Tail Rotor / Control Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Tail Rotor / Control Failure

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - OH-58D Kiowa Emergency | https://flightchecklist.app/dcs/oh-58d-kiowa/emergency - "Tail Rotor Failure - Loss of Anti-Torque" card | Torque-reduction technique, airspeed above ETL, running-landing touchdown attitude. | paraphrased |

## Recognition Cues

- Uncommanded yaw (typically a nose swing) that pedals cannot correct.
- Loss of anti-torque authority, especially at high power / low airspeed.
- Spin tendency that worsens as collective/torque increases.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce torque to limit the yaw: close the throttle as needed. | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |
| 2 | Reduce collective/power to cut torque reaction. | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |
| 3 | Maintain airspeed above ETL so the fuselage weathervanes. | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |
| 4 | Enter autorotation to remove main-rotor torque. | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |
| 5 | Touch down slightly nose-low with forward speed (running landing). | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |

## Decision Points

- Airspeed above ETL is the main yaw-control tool; avoid low-speed hover.
- A running landing into wind is preferred over any attempt to hover.
- If the failure is a stuck pedal rather than full loss, adapt power to hold heading.

## DCS Notes

- Reducing collective/throttle directly reduces the yaw in the DCS torque model; use power as your heading control.
- Keep speed up until short final; a zero-speed touchdown will diverge in yaw.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Loss of anti-torque | Cut torque (throttle/collective); keep speed above ETL; autorotate; run it on nose-low. | FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Stuck-pedal vs full-loss handling split not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist OH-58D emergency page. | paraphrased |
