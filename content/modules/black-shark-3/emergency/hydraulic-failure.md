---
module: black-shark-3
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a Ka-50 hydraulic system failure.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency | "Hydraulic Failure" checklist | Sim-use hydraulic-failure sequence and handling guidance. | paraphrased |
| Chuck's Guide - DCS Ka-50 | Part 8 - Engines & Ancillary Systems | Hydraulic system context and gauge locations. | section locator verified; body not extracted |

## Recognition Cues

- Hydraulic caution/warning, low pressure indication on a hydraulic gauge, or degraded/stiffer control response.
- Loss of one hydraulic system reduces control authority; both systems failed is a critical handling case.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Check hydraulic pressure on both systems (HYD 1 and HYD 2) and identify the failed system. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 2 | Expect reduced control authority on single-system operation. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 3 | Avoid aggressive or abrupt control inputs. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 4 | Plan and fly a straight-in landing approach. | FLIGHT Checklist, Hydraulic Failure | paraphrased |
| 5 | Land as soon as practical for inspection. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Decision Points

- One system failed (reduced authority, land soon) versus both failed (critical, land immediately).
- Straight-in approach feasibility versus terrain/threat constraints.
- Continue recovery versus abandon-aircraft criteria if control degrades further.

## Notes / Cautions

- Confirm the exact hydraulic gauge and switch names against Chuck's Part 8 systems section and the module manual before export.
- Single-system control-authority behavior should be validated in DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Hydraulic failure | Check HYD 1 / HYD 2; identify failed system; expect reduced authority; avoid abrupt inputs; fly straight-in; land as soon as practical. | FLIGHT Checklist, Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist Ka-50 hydraulic-failure sequence. | paraphrased |
