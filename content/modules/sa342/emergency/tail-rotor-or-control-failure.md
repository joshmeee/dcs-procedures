---
module: sa342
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
| FLIGHT Checklist - SA342 Gazelle Emergency | https://flightchecklist.app/dcs/sa342-gazelle/emergency - "Tail Rotor Failure" card | Torque-reduction technique, minimum speed, running-landing preference. | paraphrased |

## Recognition Cues

- Uncommanded yaw not correctable with pedals.
- Loss of anti-torque (fenestron) authority, worst at low speed / high power.
- Spin tendency that increases with applied torque.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce collective to lower torque reaction. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |
| 2 | Increase speed above roughly 100 km/h so the fuselage weathervanes. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |
| 3 | Avoid hovering. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |
| 4 | Execute a running landing into wind. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |
| 5 | Prefer a power-off landing if pitch/heading control allows, and land immediately. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |

## Decision Points

- Airspeed is the primary yaw-control tool; keep it up until short final.
- A running landing into wind is preferred over any hover attempt.
- Power-off touchdown reduces residual torque yaw at the moment of landing.

## DCS Notes

- Reducing collective directly reduces yaw in the DCS torque model; use power as heading control and keep speed above the weathervane threshold.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Loss of anti-torque | Reduce collective; keep speed >~100 km/h; no hover; run it on into wind; power-off if able. | FLIGHT Checklist, Tail Rotor Failure | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Stuck-pedal vs full-loss handling split not yet sim-tested.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist SA342 emergency page. | paraphrased |
