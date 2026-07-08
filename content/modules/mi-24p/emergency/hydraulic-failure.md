---
module: mi-24p
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Loss of hydraulic boost to the Mi-24P Hind flight controls. Expect much heavier controls, fly smoothly, and set up for a gentle running landing.

## Recognition Cues

- Sudden increase in control forces; stick/pedals feel heavy and stiff.
- Hydraulic pressure warning or gauge showing low/zero.
- Controls still move but require significant, deliberate effort.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Expect greatly increased control forces and brace for the heavier stick. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |
| 2 | Reduce speed and avoid abrupt control inputs. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |
| 3 | Avoid hovering if possible. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |
| 4 | Prefer a running landing over a zero-speed set-down. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |
| 5 | Land as soon as practical. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |

## Decision Points

- Single vs. dual/complete hydraulic loss: complete loss means the heaviest controls and the most conservative approach.
- Running landing area available vs. not: without boost, a smooth running landing is easier to control than a hover.
- Continue to a better field vs. land now: heavier controls raise workload over time; do not over-extend.

## DCS Notes

- Make small, smooth, anticipated inputs; large or sharp inputs are hard to arrest without boost.
- Trim early to reduce sustained stick force where the module allows.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | "Hydraulic Failure" 5-step card | Primary paraphrase source for the sequence. | paraphrased |
| Chuck's Guide - DCS Mi-24P | Part 8 - Engines & Ancillary Systems (hydraulics) | Secondary cross-check for system layout. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm which control axes retain partial boost in the DCS model, and any emergency/backup hydraulic behavior, against the ED manual.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic loss | Expect heavy controls; slow down; smooth inputs; no hover; running landing ASAP. | FLIGHT Checklist, Mi-24P Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
