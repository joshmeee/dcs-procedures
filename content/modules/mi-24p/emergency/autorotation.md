---
module: mi-24p
title: Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Autorotation

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Total power loss (both engines) or drivetrain failure in the Mi-24P Hind. The goal is to trade rotor energy for a survivable descent and cushioned touchdown.

## Recognition Cues

- Rapid main rotor RPM (NR) decay with loss of both engine power indications.
- Sinking/yaw with reduced or absent torque; low-rotor warning.
- Nose-drop tendency and reduced control authority if NR is allowed to bleed.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower the collective immediately to preserve main rotor RPM (NR). | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 2 | Establish the autorotative descent and trim the aircraft. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 3 | Declare a MAYDAY. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 4 | Select an into-wind landing area. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 5 | Hold roughly 150 km/h through the descent. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 6 | Begin the flare near 75 m AGL to arrest speed and rate of descent. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |
| 7 | Raise collective at about 3-4 m to cushion the touchdown. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |

## Decision Points

- Both engines lost vs. single-engine failure. Single-engine failure normally means fly-away on the remaining engine, not autorotation ([Engine Failure](./engine-failure.md)).
- Sufficient altitude/airspeed to reach a prepared area vs. commit to the nearest open, into-wind ground.
- Flare timing: too early bleeds NR and airspeed high; too late leaves no cushion.

## DCS Notes

- The Hind is heavy; NR is easy to lose if the collective is not lowered promptly. Preserve rotor RPM first, everything else second.
- Values above are the community sim-use targets from FLIGHT Checklist and have not been DCS-version tested for this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | "Engine Failure / Autorotation" 7-step card | Primary paraphrase source for the sequence and target values. | paraphrased |
| Chuck's Guide - DCS Mi-24P | Part 10 - Autorotation | Secondary cross-check for autorotation concept and Hind-specific systems. | source-checked (topic) |

## Conflicts / Open Questions

- Exact flare altitude and touchdown-cushion height should be confirmed against the ED manual and a DCS test before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Dual power loss | Collective DOWN; establish autorotation; ~150 km/h; MAYDAY; into-wind area; flare ~75 m; cushion ~3-4 m. | FLIGHT Checklist, Mi-24P Autorotation | paraphrased |
| Low rotor RPM | Lower collective further to recover NR before any flare. | FLIGHT Checklist, Mi-24P Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
