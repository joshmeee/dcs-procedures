---
module: f-5e
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Recognize and handle F-5E utility / flight-control hydraulic malfunctions, and know the dual-failure ejection threshold.

## Recognition Cues

- Hydraulic caution light for a system, or hydraulic pressure indicator reading outside 1500-3200 psi.
- Overtemperature indication: caution light on while the pressure gauge still reads normal.
- Degraded/heavier control response or loss of hydraulically actuated services.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; confirm which system is affected (utility vs. flight control) and whether it is low pressure, high pressure, or overheat. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |
| 2 | Single flight-control-hydraulic failure: control is still possible because both utility and flight-control systems power the control surfaces. Continue and recover. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |
| 3 | High pressure + high temperature: retard the affected engine throttle until pressure returns below 3200 psi / caution light clears. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |
| 4 | Expect loss of normal gear extension, nosewheel steering, smooth braking, airbrakes, and roll/pitch dampers; plan an alternate gear extension. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |
| 5 | Both hydraulic systems failed: flight control becomes impossible. EJECT. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |

## Decision Points

- One system vs. both systems failed (both = eject).
- High-pressure/overtemp case: is retarding the affected throttle restoring normal pressure?
- Landing with degraded services: use alternate gear extension and plan for no nosewheel steering / no smooth braking.

## DCS Notes

- The high-pressure case is detectable only by the instrument; failing to retard the affected throttle can destroy a hydraulic line and lose the system.
- Related failure: an airframe gearbox failure shows both the generator and hydraulic caution lights for the same engine.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS F-5E-3 Flight Manual (Eagle Dynamics) | Hydraulic Systems Failure p.268 | Primary malfunction types, inoperative-equipment list, and dual-failure eject criterion. | paraphrased |

## Conflicts / Open Questions

- None. Single procedure source (official manual). Cross-check against a community checklist still welcome.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| One hydraulic system fails | Controls still available (both systems feed surfaces); if high-pressure/overtemp, retard affected throttle; use alternate gear extension. | Official F-5E Manual p.268 | paraphrased |
| Both hydraulic systems fail | Flight control impossible - EJECT. | Official F-5E Manual p.268 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official DCS F-5E manual Hydraulic Systems Failure section with page locator. | paraphrased |
