---
module: mi-24p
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

Loss of tail-rotor thrust or yaw-control authority in the Mi-24P Hind. Use forward airspeed and reduced torque to keep the nose manageable and commit to a running landing.

## Recognition Cues

- Uncommanded yaw (typically a nose swing opposite normal torque reaction) not correctable with pedal.
- Pedal input has little or no effect.
- Spin tendency that worsens as collective/power is increased.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce collective to minimize torque reaction and the resulting yaw. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| 2 | If the spin becomes uncontrollable, enter autorotation (removes engine torque). | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| 3 | Build/hold airspeed above ETL so the fin provides directional stability. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| 4 | If still controllable, set up for a running landing. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| 5 | Do not attempt a hover; tail-rotor authority is insufficient at low speed. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| 6 | Land while maintaining forward speed. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |

## Decision Points

- Controllable with airspeed vs. uncontrollable spin: an uncontrollable spin points to autorotation to kill torque.
- Running landing surface available vs. not: a running landing needs length; pick accordingly.
- Complete tail-rotor loss vs. partial/control-linkage failure: partial cases may retain some authority; test gently.

## DCS Notes

- Chopping collective/power reduces torque yaw but also reduces lift; balance NR against yaw control.
- Keep speed up; below ETL the fin stops helping and the nose walks.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | "Tail Rotor Failure" 6-step card | Primary paraphrase source for the sequence. | paraphrased |
| Chuck's Guide - DCS Mi-24P | Part 8 systems / Part 10 autorotation | Secondary cross-check for torque/autorotation behavior. | source-checked (topic) |

## Conflicts / Open Questions

- Distinguish tail-rotor thrust loss from a jammed/failed control linkage; the response differs. Confirm modeled cases against the ED manual.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Tail rotor loss | Reduce collective/torque; hold speed above ETL; no hover; running landing. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |
| Uncontrolled spin | Enter autorotation to remove engine torque. | FLIGHT Checklist, Mi-24P Tail Rotor Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
