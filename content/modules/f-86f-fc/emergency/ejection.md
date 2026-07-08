---
module: f-86f-fc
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

Decision criteria for abandoning the F-86F Sabre (Flaming Cliffs variant). Ejection is documented mainly as a threshold inside the fire procedure, with a low-altitude caveat.

## Recognition Cues

- Confirmed fire, loss of control, or an unrecoverable engine/structural failure.
- Situation deteriorating below the altitude where recovery is realistic.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | If a fire is confirmed while airborne: jettison external stores, set maximum power, and climb to a safe ejection altitude. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82) | paraphrased |
| 2 | If the aircraft is ON fire: EJECT. There is no fire-extinguishing system. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.82) | paraphrased |
| 3 | If fire is not confirmed: hold a safe ejection altitude at minimum practical power, get confirmation, and land as soon as possible. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.82) | paraphrased |
| 4 | Prioritize altitude: the Sabre's early seat is not survivable at ground level, so eject with altitude in hand rather than pressing a low, losing recovery. | Chuck's Guide (F-86F), Emergency Landing Gear note (p.99) | paraphrased |

## Decision Points

- Confirmed fire = eject; unconfirmed = hold ejection altitude, confirm, land ASAP.
- Low and out of control: the seat needs altitude - decide early.

## DCS Notes

- FC (Flaming Cliffs) may map the ejection command differently than the full-fidelity module; verify the FC keybind.
- The guide gives eject criteria rather than a switch-by-switch seat sequence; a DCS test note is still needed.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 7 Fire Detection & Emergency (p.81-82); Part 9 early-seat ground-level note (p.99) | Same-airframe eject decision criteria and altitude caveat. | paraphrased |

## Conflicts / Open Questions

- Criteria only, no seat sequence; FC ejection keybind/behavior needs a test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Confirmed fire / unrecoverable | Jettison stores; max power; climb to safe ejection altitude; EJECT if on fire. | Chuck's Guide p.81-82 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote as eject decision criteria from Chuck's F-86F Guide (same airframe) with FC caveat. | paraphrased |
