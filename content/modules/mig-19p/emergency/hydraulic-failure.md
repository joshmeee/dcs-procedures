---
module: mig-19p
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

![Generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)

## Purpose

Loss of hydraulic boost to the MiG-19P flight controls. Expect heavy, manual-reversion control forces; slow down, fly gently, and land straight-in without delay.

## Recognition Cues

- Hydraulic pressure warning or gauge low/zero.
- Controls become heavy and stiff (manual reversion).
- Sluggish response to normal stick forces.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Check hydraulic pressure to confirm the failure. | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |
| 2 | Expect manual-reversion heavy controls. | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |
| 3 | Reduce airspeed (about 400 km/h maximum). | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |
| 4 | Avoid aggressive control inputs. | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |
| 5 | Land immediately, straight-in. | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |

## Decision Points

- Boosted control loss vs. total hydraulic loss: heavier controls demand a lower speed and a straight-in approach.
- Straight-in landing available vs. pattern: minimize maneuvering with heavy controls.
- Continue vs. land now: control workload rises over time; do not over-extend.

## DCS Notes

- Keep speed down and inputs smooth; manual-reversion forces are high at speed.
- ~400 km/h maximum is a community sim-use value; not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-19P Emergency | "Hydraulic Failure" card | Primary paraphrase source for the sequence and speed limit. | paraphrased |
| Chuck's Guide - DCS MiG-19P | Systems / flight-control sections | Secondary cross-check for control-system behavior. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm which control axes revert to manual and the exact recommended speed against the official manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic loss | Confirm on gauge; expect heavy manual controls; slow to ~400 km/h; smooth inputs; land straight-in now. | FLIGHT Checklist, MiG-19P Hydraulic Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
