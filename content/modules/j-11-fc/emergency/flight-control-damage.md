---
module: j-11-fc
title: Flight Control Damage
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Flight Control Damage

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for degraded flight control on the J-11A (shared Su-27 flight model), including use of Direct Control mode after a fly-by-wire failure.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official Su-27 Flaming Cliffs manual, shared flight model)
- DCS tested: no

## Recognition Cues

- Sluggish, wrong, or uncommanded pitch/roll/yaw response; control damage from battle or overstress.
- Fly-by-wire system failure indication or loss of normal augmented handling.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; unload and keep it away from terrain; reduce speed/AoA to whatever the airframe still accepts. | general airmanship | paraphrased |
| 2 | Jettison stores if needed to help controllability or reduce landing weight. | general airmanship | paraphrased |
| 3 | If the fly-by-wire system has failed, switch to Direct Control mode with the [S] key. | Su-27 FC manual, Direct control switch | paraphrased |
| 4 | Expect degraded handling in Direct Control: reduced pitch stability, low aerodynamic damping, and increased longitudinal (pitch) stick sensitivity - make small, smooth inputs. | Su-27 FC manual, Direct control switch | paraphrased |
| 5 | Cross-check the Direct-Control on/off state (switch on the left panel); press [S] again to toggle it off if normal control is restored. | Su-27 FC manual, Direct control switch | paraphrased |
| 6 | Recover to the nearest suitable field with a shallow, stabilized approach; eject if control is not maintainable (see [ejection.md](./ejection.md)). | general airmanship | paraphrased |

## Decision Points

- Normal (augmented) control available vs. Direct Control mode required.
- Aircraft controllable enough to recover vs. commit to ejection.
- Stores jettison to improve handling / reduce weight.

## DCS Notes

- Direct Control mode ([S]) is the same control used to perform Pugachev's Cobra; in an emergency it means the stability augmentation is gone, so treat pitch inputs gently.
- This is a Flaming-Cliffs-level model: expect simplified damage modeling and no detailed FBW-reconfiguration switchology.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: Su-27 Flaming Cliffs Flight Manual (official) | Cockpit Instruments - Direct control switch ([S] key), handling characteristics | FBW-failure fallback and degraded-handling cautions | paraphrased |

## Conflicts / Open Questions

- No conflict found. J-11A-specific behavior assumed equal to Su-27 (shared FM); needs DCS test.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| FBW failure / control damage | Unload, slow down; jettison if needed; [S] = Direct Control; small smooth pitch inputs (low damping); recover or eject. | Su-27 FC manual (Direct control) | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Su-27 FC manual Direct Control mode; promoted to paraphrased (shared FM). | paraphrased |
