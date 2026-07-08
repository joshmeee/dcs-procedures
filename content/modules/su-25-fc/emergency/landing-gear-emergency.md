---
module: su-25-fc
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Su-25A Emergency | https://flightchecklist.app/dcs/su-25a/emergency - "Hydraulic Failure" card (emergency gear extension, emergency brake, approach-speed margin) | Emergency gear-extension path and braking after a hydraulic/gear problem. | paraphrased |

## Recognition Cues

- Gear fails to extend or indicate down-and-locked on the normal system.
- Hydraulic pressure low/zero (the usual cause of a gear-extension problem).
- Unsafe or disagreeing gear indications on approach.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Confirm the gear problem and check hydraulic pressure. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 2 | Use the emergency gear extension if the gear will not lower normally. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | Plan for the emergency brake system, since normal braking may be lost. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | Add roughly 20-30 km/h to the approach speed for the degraded configuration. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 5 | Land promptly at a suitable, long runway and use emergency braking as needed. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Decision Points

- Emergency extension succeeds: land normally but expect degraded braking.
- Gear will not lock down: choose the longest available runway and plan for a slide/minimum-damage landing.
- Combined with other damage or fire: weigh a landing against ejection.

## DCS Notes

- FC-level module: use the emergency gear-extension and emergency-brake keybinds; verify them before flight.
- Loss of hydraulics affects gear, flaps, and wheel brakes together, hence the extra approach-speed margin and emergency braking.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear won't extend | Check hyd pressure; emergency gear extension; plan emergency brake; +20-30 km/h approach; long runway. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Conflicts / Open Questions

- The Su-25A FLIGHT Checklist folds gear emergencies into the Hydraulic Failure card rather than a standalone gear card; steps here are drawn from that card. Not yet DCS sim-tested.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased emergency gear-extension/braking steps from the verified FLIGHT Checklist Su-25A Hydraulic Failure card. | paraphrased |
