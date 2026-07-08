---
module: ch-47f
title: Hydraulic / SAS Failure
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Hydraulic / SAS Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a CH-47F hydraulic failure and the associated flight-control/AFCS-SAS degradation.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - CH-47F Chinook Emergency | "Hydraulic Failure" checklist | Sim-use hydraulic-failure sequence, PTU backup, AFCS/SAS monitoring. | paraphrased |
| ED CH-47F Early Access Guide (official) | hydraulic/flight-control systems section | Authoritative confirmation; exact locators to be added. | official; body unread |

## Recognition Cues

- Hydraulic caution/warning or low-pressure indication on a flight-control hydraulic system.
- Degraded or heavier control response; AFCS/SAS dropping offline or degrading.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Identify the affected hydraulic system. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 2 | Verify PTU backup pressurization. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | Check flight-control response. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | Monitor AFCS/SAS status. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 5 | Reduce airspeed. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 6 | Land as soon as practical. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Decision Points

- PTU restores pressurization versus continued loss of a flight-control system.
- AFCS/SAS available (stable) versus degraded manual control (higher workload, reduce speed).
- Continue to a prepared site versus landing at the nearest suitable area.

## Notes / Cautions

- Confirm the PTU and AFCS/SAS control/indicator names against the ED Early Access Guide and DCS testing before export.
- With SAS degraded, expect higher control workload; keep inputs smooth and reduce airspeed.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Hydraulic / SAS failure | Identify system; verify PTU backup; check control response; monitor AFCS/SAS; reduce airspeed; land as soon as practical. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist CH-47F hydraulic-failure sequence. | paraphrased |
