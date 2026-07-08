---
module: f-86f
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Decision criteria for abandoning the F-86F Sabre. The guide documents ejection mainly as a threshold inside the fire procedure, with an important low-altitude caveat.

## Recognition Cues

- Confirmed fire, loss of control, or an unrecoverable engine/structural failure.
- Situation deteriorating below the altitude where a recovery is realistic.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | If a fire is confirmed while airborne: jettison external stores, set maximum power, and climb to a safe ejection altitude. | Chuck's Guide, Fire Detection & Emergency (p.81-82) | paraphrased |
| 2 | If the aircraft is ON fire: EJECT. There is no fire-extinguishing system. | Chuck's Guide, Fire Detection & Emergency (p.82) | paraphrased |
| 3 | If fire is not confirmed: maintain a safe ejection altitude at minimum practical power, get confirmation from other aircraft, and land as soon as possible. | Chuck's Guide, Fire Detection & Emergency (p.82) | paraphrased |
| 4 | Prioritize altitude: the Sabre's early ejection seat is not survivable at ground level, so eject with altitude in hand rather than pressing a low, losing recovery. | Chuck's Guide, Emergency Landing Gear note (p.99) | paraphrased |

## Decision Points

- Confirmed fire = eject; unconfirmed = hold ejection altitude, confirm, land ASAP.
- Low and out of control: the seat needs altitude - do not delay the climb-then-eject decision.

## DCS Notes

- The guide frames ejection as a decision threshold rather than a detailed seat-handle sequence; exact DCS seat actuation/keybind still needs a test note before promotion beyond paraphrased.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 7: Fire Detection & Emergency Procedure (p.81-82); Part 9 note on early-seat ground-level limitation (p.99) | Primary eject decision criteria and altitude caveat. | paraphrased |

## Conflicts / Open Questions

- Guide gives eject criteria, not a switch-by-switch seat sequence; DCS seat behavior/keybind needs a test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Confirmed fire / unrecoverable | Jettison stores; max power; climb to safe ejection altitude; EJECT if on fire. | Chuck's Guide p.81-82 | paraphrased |
| Unconfirmed fire | Hold ejection altitude at min power; get confirmation; land ASAP. | Chuck's Guide p.82 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote as eject decision criteria from Chuck's F-86F Guide fire procedure + low-altitude seat caveat. | paraphrased |
