---
module: m-2000c
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a hydraulic system failure on the M-2000C, based on the two-system layout.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide systems description; no numbered abnormal procedure published)
- DCS tested: no

## Recognition Cues

- Hydraulic Failure advisory light and/or a drop on the dual hydraulic pressure indicators (x10 bar).
- Degraded response from the affected system's services (airbrakes, slats, gear, brakes, nosewheel steering).

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; identify which system is low using the dual hydraulic pressure indicators and the Hydraulic System selector. | Chuck's Guide, Part 3 cockpit (hydraulic indicators/selector) | paraphrased |
| 2 | System 1 low: expect degraded airbrakes, slats, shock cones, normal gear and wheel brakes; reduce maneuvering and speed. | Chuck's Guide, Part 3 cockpit (System 1 feeds) | paraphrased |
| 3 | System 2 low: expect degraded emergency gear actuators, nosewheel steering, emergency and parking brakes. | Chuck's Guide, Part 3 cockpit (System 2 feeds) | paraphrased |
| 4 | Note that fly-by-wire flight control has an emergency (electrical / GAIN CDVE) mode; keep control inputs smooth. | Chuck's Guide, Part 3 cockpit (FBW modes) | paraphrased |
| 5 | Plan an early recovery to a suitable field; if normal gear extension is affected, use the emergency landing-gear system (see [landing-gear-emergency.md](./landing-gear-emergency.md)). | Chuck's Guide, Part 3 cockpit | paraphrased |

## Decision Points

- Which system is affected (System 1 = normal gear/brakes/airbrakes/slats; System 2 = emergency gear/brakes/NWS).
- Whether normal gear extension and braking are still available, or the emergency system is required.
- Continue vs. divert to the nearest suitable runway.

## DCS Notes

- The Mirage has two independent hydraulic systems and an Emergency Hydraulic Pump (electropompe); System 2 backs up gear/brakes for System 1 losses.
- Chuck's Guide documents the systems and indicators but does not publish a numbered hydraulic-failure checklist; steps above are paraphrased from the systems description.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C | Part 3, Cockpit & Equipment - dual hydraulic pressure indicators, Hydraulic System selector, System 1/2 feed descriptions, FBW emergency mode | System identification and consequence mapping | paraphrased |

## Conflicts / Open Questions

- No dedicated step-by-step hydraulic-failure procedure found in Chuck's Guide; needs DCS test.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic advisory / pressure loss | Identify affected system on dual gauges; map lost services; smooth FBW inputs; use emergency gear if System 1 gear is lost; divert. | Chuck's Guide Part 3 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide hydraulic-system description; promoted to paraphrased (single-source, no published step list). | paraphrased |
