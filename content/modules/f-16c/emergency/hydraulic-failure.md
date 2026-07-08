---
module: f-16c
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

The F-16C flight controls run on two independent hydraulic systems (commonly labeled HYD A and HYD B / System 1 and 2). A single-system failure degrades but does not eliminate control; a total dual-hydraulic loss removes flight-control authority.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Check both hydraulic systems (HYD A / HYD B pressures) to identify what is lost. | FLIGHT Checklist, F-16C Emergency — Hydraulic Failure |
| 2 | On a single-system failure, expect reduced maneuvering and fly conservatively. | FLIGHT Checklist, F-16C Emergency — Hydraulic Failure |
| 3 | Expect automatic Terrain Following / Ground Collision functions to drop out and plan to fly manually. | FLIGHT Checklist, F-16C Emergency — Hydraulic Failure |
| 4 | With a single-system failure, land as soon as practical (land immediately / nearest suitable). | FLIGHT Checklist, F-16C Emergency — Hydraulic Failure |
| 5 | On a total dual-hydraulic failure with no flight-control authority, eject. | FLIGHT Checklist, F-16C Emergency — Hydraulic Failure |

## Recognition Cues

- HYD A / HYD B (or System 1 / 2) pressure warnings or gauges reading low.
- Sluggish, degraded, or unresponsive flight-control response.
- Associated caution/warning indications and possible EPU activation on power loss.

## Decision Points

- Single-system loss (fly conservatively and land) versus dual loss (eject).
- Runway within reach at reduced maneuvering, or divert to the nearest suitable field.
- Control authority trending stable or degrading further.

## DCS Notes

- The DCS F-16C models two hydraulic systems feeding the flight-control system; confirm the current build's exact labeling and which functions drop with each system before relying on any specific behavior.
- The EPU can restore emergency hydraulic pressure in some loss cases; cross-check with the [Electrical Failure / EPU](./electrical-failure.md) page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist — F-16C Viper Emergency | flightchecklist.app/dcs/f-16c-viper/emergency — "Hydraulic Failure" | Single vs dual failure handling and land/eject branch. | paraphrased |
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — hydraulic / flight-control system sections | System terminology and DCS cockpit context. | paraphrased |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Official module/system context (page verified; emergency section not read directly). | paraphrased |

## Conflicts / Open Questions

- The single-vs-dual branch wording comes from the FLIGHT Checklist page; the official ED manual's exact hydraulic-failure guidance was not read directly.
- Exact HYD system labels (A/B vs 1/2) and per-system function loss need in-sim confirmation.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single hydraulic system lost | Identify the failed system; fly conservatively; expect no auto TF/GCAS; land as soon as practical. | FLIGHT Checklist — Hydraulic Failure | paraphrased |
| Dual hydraulic failure | No flight-control authority — eject. | FLIGHT Checklist — Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from starter to checklist-first; paraphrased from verified FLIGHT Checklist and Chuck's Guide. | paraphrased |
