---
module: c-130j
title: Engine Out Landing
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Engine Out Landing

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for landing the C-130J after engine loss, including the forced-landing / off-field case when a runway is not reachable.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - C-130J Emergency | "Ditching / Forced Landing" checklist | Sim-use forced-landing/ditching sequence. | paraphrased |
| FLIGHT Checklist - C-130J Emergency | "Engine Failure - In Flight" checklist | Multi-engine-out handling and diversion logic. | paraphrased |

## Recognition Cues

- One or more engines failed with the remaining engines unable to sustain level flight or reach a runway.
- Descent that cannot be arrested; committing to a forced landing or ditching.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Declare MAYDAY with position and intentions. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 2 | Brief crew and passengers for the landing. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 3 | Jettison cargo if time and situation allow. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 4 | Configure gear for the surface: deploy for land, retract for water. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 5 | Deploy full flaps for the approach. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 6 | Approach at no less than Vref + 10 kt. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |
| 7 | Shut down engines at touchdown, then evacuate via the nearest exits. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |

## Decision Points

- Runway reachable on remaining engines (normal single/multi-engine landing) versus off-field forced landing.
- Land surface (gear down) versus water (gear up, ditching).
- Time available to jettison cargo versus committing directly to the landing.

## Notes / Cautions

- Vref + 10 kt and full-flap guidance are community sim-use figures; confirm mod-specific approach speeds and flap behavior in DCS testing.
- For the securing of a burning or failed engine before this approach, see [Engine Fire / Failure](./engine-fire-or-failure.md).

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Forced landing / ditching | MAYDAY + position; brief crew/pax; jettison cargo if time; gear per surface; full flaps; approach Vref+10; engines off at touchdown; evacuate. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist C-130J ditching/forced-landing sequence. | paraphrased |
