---
module: su-25-fc
title: Flight Control Damage
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Flight Control Damage

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Su-25A Emergency | https://flightchecklist.app/dcs/su-25a/emergency - "Hydraulic Failure" and "Battle Damage / Uncontrolled Fire" cards | Control-force management, damage assessment, and the eject-decision timeline. | paraphrased |

## Recognition Cues

- Sluggish, heavy, or asymmetric control response after damage or hydraulic loss.
- Hydraulic pressure low/zero, or visible battle damage to wings/tail.
- Uncommanded roll/yaw, or controls that no longer track inputs.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Keep the aircraft controlled and clear of terrain. | FLIGHT Checklist, Battle Damage / Uncontrolled Fire | paraphrased |
| 2 | Check the hydraulic pressure gauges and expect increased control resistance. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | Use smooth, cautious control inputs; avoid abrupt or large deflections. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | Assess the damage: check whether the flight controls still respond usefully. | FLIGHT Checklist, Battle Damage / Uncontrolled Fire | paraphrased |
| 5 | If controllable, climb to a safe altitude and set up a gentle recovery. | FLIGHT Checklist, Battle Damage / Uncontrolled Fire | paraphrased |
| 6 | If control is lost or a fire keeps spreading, eject. | FLIGHT Checklist, Battle Damage / Uncontrolled Fire | paraphrased |

## Decision Points

- Controllable with heavier forces: fly a wide, gentle pattern and land with extra speed margin.
- Partial control only: trade a precise landing for altitude and ejection options.
- Loss of control or spreading fire: eject without delay ([ejection](./ejection.md)).

## DCS Notes

- FC-level module: hydraulic loss shows mainly as heavier control response and degraded gear/flap/brake function.
- The Su-25 tolerates significant damage; test control authority at altitude before committing to an approach.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Control damage / hydraulic loss | Fly it; check hyd pressure; smooth inputs only; test control authority high; land gentle or eject if uncontrollable. | FLIGHT Checklist, Hydraulic Failure / Battle Damage | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Modeled control degradation vs hydraulic state not yet DCS sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist Su-25A Hydraulic Failure and Battle Damage cards. | paraphrased |
