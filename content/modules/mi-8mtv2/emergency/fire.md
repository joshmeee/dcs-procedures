---
module: mi-8mtv2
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

Engine/nacelle fire in the twin-engine Mi-8MTV2. Isolate and shut down the affected engine, fight the fire, and recover on the remaining engine.

## Recognition Cues

- Fire warning for a specific engine; smoke, flame, or abnormal temperatures.
- Possible power loss or vibration on the affected side.
- Confirm the affected engine before any engine-specific action.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Close the fuel cock (shutoff valve) for the affected engine. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| 2 | Shut down the affected engine. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| 3 | Apply maximum available power on the remaining engine. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| 4 | Discharge the fire extinguisher to the affected engine. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| 5 | Maintain airspeed at or above ETL. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| 6 | Land immediately. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |

## Decision Points

- Fire confirmed vs. spurious warning: confirm the affected engine before closing a fuel cock.
- Fire out after agent discharge vs. persists: a persistent fire is a land-immediately/abandon situation.
- If both engines are lost, transition to [Engine Failure Autorotation](./engine-failure-autorotation.md).

## DCS Notes

- Stay at or above ETL on one engine; single-engine hover is not assured at high weight/altitude.
- Fire-bottle shots are limited; discharge on the confirmed engine.
- Community sim-use sequence; not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mi-8MTV2 Emergency | "Engine Fire" 6-step card | Primary paraphrase source for the sequence. | paraphrased |
| Chuck's Guide - DCS Mi-8MTV2 | Part 8 - Fire Protection System | Secondary cross-check for fire-system operation. | source-checked (topic) |

## Conflicts / Open Questions

- Confirm exact fuel-cock/fire-bottle switchology and the automatic vs. manual fire-system behavior against the ED manual.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Affected fuel cock CLOSED; shut down engine; max power good engine; extinguisher DISCHARGE; hold ETL; land now. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |
| Fire persists | Treat as critical; commit to immediate landing or abandon. | FLIGHT Checklist, Mi-8MTV2 Engine Fire | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence; cross-checked Chuck's Guide. | paraphrased |
