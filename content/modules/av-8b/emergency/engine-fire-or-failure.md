---
module: av-8b
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for an engine fire, overtemperature, or failure on the AV-8B's single Pegasus engine.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft; with a single engine any power loss is immediately a recovery-or-eject problem. | Chuck's AV-8B Guide, Emergencies |
| 2 | Overtemperature (OT warning / JPT high): reduce the throttle to bring JPT back within the 545 C limit. | Chuck's AV-8B Guide, engine limits |
| 3 | Fire warning: reduce power and, if the fire persists, shut the engine down rather than nurse it. | Chuck's AV-8B Guide, Emergencies |
| 4 | Flameout without fire: attempt an air restart within the envelope (see Air Restart). | Chuck's AV-8B Guide, airstart |
| 5 | If the engine cannot be recovered, decide early between a landing/vertical recovery if reachable and ejection. | Chuck's AV-8B Guide, Emergencies |

## Recognition Cues

- FIRE warning indication, or JPT/RPM abnormality with thrust loss.
- OT (overtemperature) warning meaning the JPT limit has been exceeded.
- Complete flameout: RPM and JPT falling to zero.

## Decision Points

- Overtemp recoverable by throttle reduction vs a fire that requires shutdown.
- Air restart vs commit to ejection, driven by altitude and controllability.
- A conventional/vertical landing only if the field is reachable with the energy you have; otherwise eject.

## DCS Notes

- The Harrier is single-engine; there is no cruise-home option, so set an ejection decision altitude early.
- Watch JPT against the 545 C limit; sustained overtemp damages the engine and can lead to failure.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AV-8B | Part 17 - Emergencies; engine limits; airstart | Fire/overtemp handling, JPT limit, and the restart-or-eject decision. | paraphrased |

## Conflicts / Open Questions

- Exact fire-warning switchology and shutdown steps need confirmation against the module manual and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Overtemp (OT) | Reduce throttle to bring JPT under 545 C. | Chuck's AV-8B Guide | paraphrased |
| Fire | Power back; if it persists, shut down; recover or eject. | Chuck's AV-8B Guide | paraphrased |
| Flameout | Attempt airstart in the envelope; else eject with altitude in hand. | Chuck's AV-8B Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased engine fire/failure checklist grounded in Chuck's AV-8B Guide. | paraphrased |
