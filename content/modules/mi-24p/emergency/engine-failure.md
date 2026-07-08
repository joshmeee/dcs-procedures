---
module: mi-24p
title: Engine Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Loss of one engine in the twin-engine Mi-24P Hind. With one engine running, the aim is to fly away and land under control rather than autorotate. Total (dual) power loss is handled as [Autorotation](./autorotation.md).

## Recognition Cues

- One engine's parameters (RPM, temperature, torque) roll back or drop to zero.
- Yaw/torque change and a step drop in available power.
- NR may dip momentarily before the remaining engine picks up load.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower collective as needed to protect main rotor RPM (NR) during the transient. | FLIGHT Checklist, Mi-24P (autorotation NR-preservation logic) | paraphrased |
| 2 | Identify the failed engine and close its fuel cock if it will not recover. | FLIGHT Checklist, Mi-24P Engine Fire (affected-engine isolation) | paraphrased |
| 3 | Apply maximum available power on the remaining engine. | FLIGHT Checklist, Mi-24P Engine Fire (single-engine handling) | paraphrased |
| 4 | Maintain single-engine airspeed at or above ETL. | FLIGHT Checklist, Mi-24P Engine Fire (single-engine handling) | paraphrased |
| 5 | Declare an emergency and plan a shallow, running landing. | FLIGHT Checklist, Mi-24P Forced Landing | paraphrased |
| 6 | If the second engine also fails, transition immediately to autorotation. | FLIGHT Checklist, Mi-24P Engine Failure / Autorotation | paraphrased |

## Decision Points

- Recoverable rollback vs. failed engine: only isolate (fuel cock) an engine you have confirmed failed.
- Can single-engine performance sustain level flight at current weight/altitude? If not, reduce weight (jettison) or descend to a landing.
- Running landing vs. zero-speed set-down: the Hind favors a running landing when one engine is out.

## DCS Notes

- Single-engine operation on the Hind depends heavily on weight and density altitude; do not expect a single-engine hover.
- The dedicated single-engine-failure step values are inferred from the Engine Fire (single-engine handling) and Forced Landing cards; the FLIGHT emergency page presents total power loss as the "Engine Failure / Autorotation" card.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | "Engine Fire", "Engine Failure / Autorotation", "Forced Landing" cards | Primary paraphrase source for single-engine handling and the dual-failure branch. | paraphrased |
| Chuck's Guide - DCS Mi-24P | Part 8 - Engine Protection Systems | Secondary cross-check for engine-out systems behavior. | source-checked (topic) |

## Conflicts / Open Questions

- FLIGHT Checklist does not publish a separate single-engine-failure card; this page composes single-engine handling from adjacent cards. Confirm against the ED manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| One engine fails | Protect NR; confirm/isolate failed engine; max power good engine; hold ETL; declare; running landing. | FLIGHT Checklist, Mi-24P | paraphrased |
| Second engine fails | Collective DOWN; enter autorotation now. | FLIGHT Checklist, Mi-24P Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first; single-engine handling composed from verified FLIGHT cards, dual-failure branch cited to autorotation card. | paraphrased |
