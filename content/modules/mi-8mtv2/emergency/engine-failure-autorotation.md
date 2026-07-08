---
module: mi-8mtv2
title: Engine Failure Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure Autorotation

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Loss of engine power (both engines / total drive loss) in the Mi-8MTV2. Preserve main rotor RPM (NR), fly a stable autorotative descent, and cushion the touchdown.

## Recognition Cues

- Main rotor RPM decaying with loss of engine power indications.
- Sink, yaw, and low-rotor warning; reduced control response if NR bleeds.
- Nose-drop tendency as energy is lost.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower the collective immediately to maintain main rotor RPM (NR). | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 2 | Establish autorotation, targeting about 95% NR. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 3 | Declare a MAYDAY. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 4 | Select a landing area into wind. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 5 | Hold roughly 120-130 km/h glide speed. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 6 | Begin the flare near 50-75 m AGL. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |
| 7 | Raise collective at about 2-3 m to cushion the touchdown. | FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation | paraphrased |

## Decision Points

- Single-engine failure (fly-away likely) vs. total power loss (commit to autorotation).
- Altitude/airspeed to reach a prepared area vs. nearest open, into-wind ground.
- Flare timing: early flare bleeds NR/speed high; late flare removes the cushion.

## DCS Notes

- Collective down first; NR is the priority and is hard to recover once lost.
- The Mi-8MTV2 has wheeled tricycle gear; a slight forward speed at touchdown is acceptable and often preferable.
- Community sim-use values (95% NR, 120-130 km/h, 50-75 m flare, 2-3 m cushion); not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-8MTV2 Emergency | "Engine Failure / Autorotation" 7-step card | Primary paraphrase source for the sequence and target values. | paraphrased |
| Chuck's Guide - DCS Mi-8MTV2 | Part 10 - Autorotation + Corrective Actions | Secondary cross-check for autorotation technique. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm exact NR target, glide speed, and flare/cushion heights against the ED manual and a DCS test.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Total power loss | Collective DOWN; ~95% NR; 120-130 km/h; MAYDAY; into-wind area; flare 50-75 m; cushion 2-3 m. | FLIGHT Checklist, Mi-8MTV2 Autorotation | paraphrased |
| Low rotor RPM | Lower collective further to recover NR before the flare. | FLIGHT Checklist, Mi-8MTV2 Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
