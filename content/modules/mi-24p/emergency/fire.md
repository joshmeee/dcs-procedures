---
module: mi-24p
title: Fire
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Fire

> For DCS/simulation use only. Not for real-world aviation.

![Rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Purpose

Engine/nacelle fire in the twin-engine Mi-24P Hind. Isolate the burning engine, fight the fire, and recover on the remaining engine.

## Recognition Cues

- Fire warning for a specific engine; smoke, flame, or abnormal engine temperatures.
- Possible power loss or vibration on the affected side.
- Confirm which engine is affected before any engine-specific action.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Close the fuel cock (shutoff valve) for the affected engine immediately. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| 2 | Discharge the fire extinguisher to the affected engine. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| 3 | Apply maximum available power on the remaining engine. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| 4 | Maintain single-engine airspeed at or above ETL (effective translational lift). | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| 5 | Declare an emergency. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| 6 | Land immediately. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |

## Decision Points

- Fire confirmed vs. spurious warning: confirm the affected engine before shutting a fuel cock.
- Fire out after agent discharge vs. fire persists: a persistent fire is a land-immediately/abandon situation.
- If both engines are lost or fire disables the drivetrain, transition to [Autorotation](./autorotation.md).

## DCS Notes

- Stay at or above ETL on one engine; the Hind cannot reliably hover single-engine at combat weight.
- Fire-extinguisher shot count is limited; make the first discharge count on the confirmed engine.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | "Engine Fire" 6-step card | Primary paraphrase source for the sequence. | paraphrased |
| Chuck's Guide - DCS Mi-24P | Part 8 - Engines & Ancillary Systems (fire/engine protection) | Secondary cross-check for fire-system terminology. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm exact fuel-cock/extinguisher cockpit switchology against the ED manual before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Affected fuel cock CLOSED; extinguisher DISCHARGE; max power good engine; hold ETL; declare; land now. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |
| Fire persists | Treat as critical; commit to immediate landing or abandon. | FLIGHT Checklist, Mi-24P Engine Fire | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
