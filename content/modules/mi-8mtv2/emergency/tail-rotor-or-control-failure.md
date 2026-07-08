---
module: mi-8mtv2
title: Tail Rotor / Control Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Tail Rotor / Control Failure

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Loss of tail-rotor thrust or yaw authority in the Mi-8MTV2. Use reduced torque and forward airspeed to hold heading, and commit to a running/minimum-speed landing.

## Recognition Cues

- Uncommanded yaw not correctable with pedal.
- Pedal input has little or no effect.
- Spin tendency worsens with increased collective/power.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce collective to cut torque reaction and the resulting yaw. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| 2 | If the spin becomes uncontrollable, enter autorotation (removes engine torque). | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| 3 | If still controllable, reduce speed and set up to land. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| 4 | Head into wind. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| 5 | Touch down at minimum forward speed (wheeled gear; a slight roll is acceptable). | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| 6 | Shut down immediately after landing. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |

## Decision Points

- Controllable with airspeed vs. uncontrollable spin (go to autorotation to kill torque).
- Running landing surface available vs. constrained area.
- Complete tail-rotor loss vs. partial authority: test remaining pedal effect gently.

## DCS Notes

- FLIGHT Checklist wording says "land on skids"; the Mi-8MTV2 has wheeled tricycle gear, so this page uses "minimum forward speed" instead.
- Keep speed up so the vertical fin helps hold heading; below ETL the nose walks.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-8MTV2 Emergency | "Tail Rotor Failure" 6-step card | Primary paraphrase source for the sequence. | paraphrased |
| Chuck's Guide - DCS Mi-8MTV2 | Part 10 autorotation / Part 8 systems | Secondary cross-check for torque/autorotation behavior. | source-checked (topic) |

## Conflicts / Open Questions

- FLIGHT "skids" wording corrected to wheeled-gear handling here. Distinguish tail-rotor thrust loss from a jammed control run against the ED manual.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Tail rotor loss | Reduce collective/torque; keep speed up; into wind; land at minimum speed; shut down. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |
| Uncontrolled spin | Enter autorotation to remove engine torque. | FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; corrected skids to wheeled gear; cross-checked Chuck's. | paraphrased |
