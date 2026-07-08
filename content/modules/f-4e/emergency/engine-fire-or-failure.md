---
module: f-4e
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for an engine fire/overheat or a single-engine failure in the twin-J79 F-4E. Confirm the affected engine before securing anything.

## Recognition Cues

- Fire or overheat warning light, trailing vapor, or a confirmed fire (Heatblur F-4E, In-Flight, "Engine Fire or Overheat During Flight").
- The fire/overheat detector can be verified with the fire test button.
- Loss of thrust or yaw toward the failed side for a plain failure.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and hold at least 300 knots minimum with one engine. | Heatblur F-4E, In-Flight, "Single Engine Failure" | paraphrased |
| 2 | On a fire/overheat indication, reduce the affected throttle toward IDLE and press the fire test button to confirm. | Heatblur F-4E, In-Flight, "Engine Fire or Overheat During Flight" | paraphrased |
| 3 | If the warning persists, secure the affected engine: generator OFF, throttle OFF, engine master switch OFF on that side. | Heatblur F-4E, In-Flight, "Engine Fire or Overheat During Flight" | paraphrased |
| 4 | Extend the air-refuel switch and avoid turns toward the bad engine. | Heatblur F-4E, In-Flight, "Engine Fire or Overheat During Flight" | paraphrased |
| 5 | Do not attempt to restart the bad (fire-affected) engine. | Heatblur F-4E, In-Flight (caution) | paraphrased |
| 6 | If the fire persists, eject; if it ceases, fly a single-engine landing. | Heatblur F-4E, In-Flight, "Engine Fire or Overheat During Flight" | paraphrased |

## Decision Points

- Fire confirmed vs suspected false indication (use the fire test).
- Fire persists after securing the engine -> eject rather than continue.
- Failure without fire -> consider an airstart (see [Air Restart](./air-restart.md)) before committing to a single-engine recovery.

## DCS Notes

- Fire/overheat detection and the fire test button are modeled; the telelight/master caution annunciates most warnings.
- Securing an engine also drops that side's generator and hydraulic pump; expect associated electrical/hydraulic effects.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-4E Manual | Emergency Procedures > In-Flight: "Engine Fire or Overheat During Flight", "Single Engine Failure" | Immediate actions, secure sequence, and single-engine speed. | paraphrased |
| Heatblur F-4E Manual | Systems > Emergency: fire/overheat detector and test | Recognition and confirmation of the indication. | paraphrased |

## Conflicts / Open Questions

- None found. DCS sim-test of the current version still required before promotion beyond paraphrased.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire/overheat | Affected throttle IDLE; fire test; if it persists gen/throttle/master OFF that side; probe EXTEND; no restart; hold 300 kt; eject if fire persists else single-engine land. | Heatblur F-4E, In-Flight | paraphrased |
| Single-engine failure | Hold 300 kt minimum; airstart if no fire; land as soon as practical. | Heatblur F-4E, In-Flight | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-4E manual (In-Flight + Emergency systems). Status paraphrased; DCS sim-test pending.
