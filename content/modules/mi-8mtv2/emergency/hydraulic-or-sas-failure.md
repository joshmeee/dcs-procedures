---
module: mi-8mtv2
title: Hydraulic / SAS Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic / SAS Failure

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Loss of hydraulic boost (and/or stability augmentation, SAS) in the Mi-8MTV2. Expect heavier controls and reduced stability; fly smoothly and land on a full-length surface.

## Recognition Cues

- Hydraulic pressure warning or gauge low/zero.
- Noticeably increased control forces; stiffer stick and pedals.
- With SAS degraded: less damping, more pilot-induced oscillation tendency.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Check the hydraulic pressure gauge to confirm the failure. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |
| 2 | Expect increased control forces. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |
| 3 | Reduce speed and avoid abrupt inputs. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |
| 4 | Plan a landing on a full-length area. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |
| 5 | If crewed, have the second pilot assist on the dual controls. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |

## Decision Points

- Main vs. backup hydraulic system: the Mi-8 has redundancy; confirm which system is lost before assuming full manual reversion.
- SAS failure alone (fly smoothly, small inputs) vs. hydraulic boost loss (heavy controls): they are different failures with overlapping technique.
- Full-length running landing vs. hover set-down: heavy controls favor a shallow running landing.

## DCS Notes

- The FLIGHT Checklist source covers hydraulic failure; SAS-specific steps below are general technique, not from that source (see Open Questions).
- Make small, smooth, anticipated inputs; large sharp inputs are hard to arrest without boost or with SAS off.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-8MTV2 Emergency | "Hydraulic Failure" 6-step card | Primary paraphrase source for the hydraulic sequence. | paraphrased |
| Chuck's Guide - DCS Mi-8MTV2 | Part 8 - Hydraulic System | Secondary cross-check for system layout and redundancy. | source-checked (topic) |

## Conflicts / Open Questions

- SAS-failure handling is not covered by the FLIGHT source; needs a dedicated locator from the ED manual or Chuck's SAS/autopilot section before its steps are promoted.
- Confirm main vs. backup hydraulic redundancy behavior in the DCS model.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic loss | Confirm on gauge; expect heavy controls; slow down; smooth inputs; full-length landing; crew assist. | FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure | paraphrased |
| SAS failure | Fly manually, small smooth inputs; treat as reduced stability. | General technique (source pending) | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first; hydraulic steps from verified FLIGHT card; flagged SAS steps as source-pending. | paraphrased |
