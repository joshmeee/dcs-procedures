---
module: fa-18c
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: urgent
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Codex"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

![Hydraulic failure impact map](../images/hydraulic-failure-map.svg)

## Purpose

Build a source-backed simulator checklist for hydraulic-system failure indications, affected systems, flight-control implications, and recovery planning.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Hydraulic Failure | Sim-use sequence cross-check. | paraphrased |
| Chuck's F/A-18C Guide | flight control / hydraulic system sections to locate | Systems context and terminology. | pending exact locator |
| Authorized primary source | hydraulic failure emergency section | Final indications, actions, and recovery limits. | needed |

## Recognition Cues

- Hydraulic pressure or caution/advisory indication.
- Flight-control, landing-gear, brake, nosewheel steering, or other subsystem effects, depending on failure scope.
- Control feel or response that differs from normal DCS behavior.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Check both hydraulic systems and identify which side has degraded pressure. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 2 | If HYD 1 is affected, expect degraded flight-control behavior until confirmed otherwise. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | If HYD 2 is affected, expect brake and nosewheel-steering impacts until confirmed otherwise. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | If both systems are lost and the aircraft cannot be controlled, transition to abandon-aircraft criteria. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 5 | Slow to a conservative recovery speed before approach planning. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 6 | Land as soon as practical and expect degraded handling. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Decision Points

- Single-system versus multi-system failure.
- Flight controls normal enough to continue versus immediate recovery/divert.
- Gear/brake/steering limitations for landing.
- Carrier recovery versus field recovery.

## Notes / Cautions

- Separate real F/A-18C system design from DCS-modeled behavior when they differ.
- Add a DCS version note after testing because damage modeling and systems depth can change.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| HYD pressure abnormal | Check both systems; identify affected side; plan degraded recovery. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| Dual failure / no control | Transition to ejection criteria. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Codex | Downgraded status because hydraulic effects and recovery limits lack primary-source locator and DCS test notes. | paraphrased |
