---
module: f-14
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

Compact simulator checklist for an engine fire/overheat, a single-engine failure, or a dual-engine failure in the Heatblur F-14. The Tomcat is twin-engine, so isolate and confirm the affected engine before any engine-specific action.

## Recognition Cues

- Fire or overheat warning indication that persists, trailing vapor/smoke, or a visually confirmed fire (Heatblur mirror, In-Flight Emergencies, "Engine Fire/Overheat").
- Loss of thrust, abnormal RPM/EGT, or asymmetric yaw pointing at the affected side.
- With both engines out, expect a rapid loss of hydraulic pressure and a shift to glide management (Heatblur, Emergency Procedures, dual-engine glide).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the jet first: keep it controllable and hold at least 300 KIAS / 0.6 Mach on the good engine for single-engine handling. | Heatblur mirror, In-Flight Emergencies, "Single Engine Failure" | paraphrased |
| 2 | For a fire/overheat, retard the affected throttle toward IDLE and evaluate the indication. | Heatblur mirror, "Engine Fire/Overheat" | paraphrased |
| 3 | If the fire indication persists, secure the affected engine: generator OFF, throttle OFF, engine master switch OFF on that side. | Heatblur mirror, "Engine Fire/Overheat" | paraphrased |
| 4 | Extend the air-refuel probe switch as directed and avoid turning into the dead/bad engine. | Heatblur mirror, "Engine Fire/Overheat" | paraphrased |
| 5 | Do not attempt to restart the engine that was on fire. | Heatblur mirror, "Engine Fire/Overheat" (caution) | paraphrased |
| 6 | For a failure without fire, attempt an air-start by the appropriate method (see Decision Points and the air-start card). | Heatblur, Emergency Procedures, Engine Air-start | paraphrased |
| 7 | If fire persists or control is lost, eject; if it clears, fly a single-engine recovery and land as soon as practical. | Heatblur mirror, "Engine Fire/Overheat"; "Single Engine Failure" | paraphrased |

## Decision Points

- Fire persists after securing the engine -> treat as an eject case rather than a landing case.
- Failure without fire -> pick the air-start method by state: spool-down immediately after loss, cross-bleed with the other engine at 80%+ RPM, or windmill at 450 KIAS or above.
- Both engines out -> glide about 6 NM per 5,000 ft AGL at roughly 215 KIAS while attempting air-start; eject if restarts fail.
- Controllability lost -> ejection criteria (see [ejection parameters in the crew card] and In-Flight Emergencies).

## DCS Notes

- The F110-GE-400 supports three air-start types (spool-down, cross-bleed, windmill); the ENG MODE SELECT switch (PRI/SEC) is part of the modeled restart flow.
- Right-vs-left system loss differs; confirm which engine's generator/hydraulic pump is affected before shedding load.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-14 Manual (mirror) | In-Flight Emergencies: "Engine Fire/Overheat", "Single Engine Failure", "Double Engine Failure" | Fire/overheat immediate actions, single/dual-engine handling and glide. | paraphrased |
| Heatblur F-14 Manual | Emergency Procedures: Engine Air-start (spool-down / cross-bleed / windmill) | Restart method selection and RPM/airspeed thresholds. | paraphrased |

## Conflicts / Open Questions

- None found between the air-start (canonical) and in-flight (mirror) sources. Needs a DCS sim-test pass to confirm current-version switchology before any promotion beyond paraphrased.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Affected throttle IDLE; if fire persists gen/throttle/master OFF that side; probe EXTEND; no restart of the burning engine; eject if fire persists, else single-engine land. | Heatblur mirror, "Engine Fire/Overheat" | paraphrased |
| Single-engine failure | Hold 300 KIAS / 0.6 Mach; air-start if no fire; land expeditiously. | Heatblur mirror, "Single Engine Failure" | paraphrased |
| Dual-engine failure | ~215 KIAS glide, ~6 NM per 5,000 ft AGL; attempt air-start; eject if unsuccessful. | Heatblur mirror, "Double Engine Failure"; Heatblur air-start | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-14 manual (canonical air-start + mirror in-flight emergencies). Status set to paraphrased; exact page locators cited, DCS sim-test still pending.
