---
module: a-10a-fc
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

Compact simulator checklist for an engine fire or failure on the twin-engine A-10A. This is the Flight Combat (FC3) module, so systems are simplified and most steps are flown with keybinds rather than a clickable cockpit.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Maintain control and airspeed; trim out the asymmetric thrust as you settle on the good engine. | Chuck's A-10C Guide, engine handling (same airframe) |
| 2 | Identify the affected engine from the fire/engine indication and retard that throttle to off. | Chuck's A-10C Guide, engine fire |
| 3 | Jettison stores if needed for controllability or landing weight. | Chuck's A-10C Guide, emergency landing |
| 4 | Set up a straight-in single-engine recovery; the A-10 accelerates slowly on one engine, so stay ahead of the jet. | Chuck's A-10C Guide, landing |
| 5 | If control or the fire cannot be managed, eject. | Chuck's A-10C Guide, emergencies |

## Recognition Cues

- Engine fire indication, or an engine winding down with asymmetric yaw.
- Reduced climb/acceleration on the remaining engine.
- Rising engine temperature or thrust loss on the affected side.

## Decision Points

- Fire out after securing the engine (continue single-engine recovery) vs fire persists (prepare to eject).
- Weight/config: jettison to improve single-engine performance and control margin.
- Stabilized straight-in vs a marginal single-engine go-around when heavy.

## DCS Notes

- The A-10A here is the FC3 model: switch-level procedures (fire handles, manual reversion switchology) are not fully modeled, so this checklist stays at the fly-the-jet level.
- Steps are cross-checked against the same-airframe DCS A-10C guidance; treat A-10C switchology as background, not as clickable FC3 actions.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS A-10C (same airframe) | Engine fire; engine handling; landing | Same-airframe engine-fire/single-engine technique adapted to the simplified FC3 model. | paraphrased (cross-check; no A-10A-specific source located) |

## Conflicts / Open Questions

- No A-10A-specific (FC3) emergency source was located; the A-10C guide is used as a same-airframe cross-check. Confirm what the FC3 model actually models with DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire/failure | Control and trim; affected throttle off; jettison if needed; straight-in single-engine landing. | Chuck's A-10C Guide (same airframe) | paraphrased |
| Uncontrollable / fire persists | Eject. | Chuck's A-10C Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased FC3-level checklist cross-checked against the same-airframe A-10C guide; no A-10A-specific source found. | paraphrased |
