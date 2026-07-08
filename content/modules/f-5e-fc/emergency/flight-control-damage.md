---
module: f-5e-fc
title: Flight Control Damage
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Flight Control Damage

> For DCS/simulation use only. Not for real-world aviation.

F-5E flight controls are powered by two hydraulic systems (utility and flight-control), and both feed the control surfaces. Loss of one hydraulic system still leaves the aircraft controllable; loss of both makes control impossible. Damage that degrades the CADC or dampers changes handling, so the response is to reduce those sensitivities and slow down.

## Quick Checklist

### Hydraulic / Flight-Control Degradation

| Step | Action | Source |
|---:|---|---|
| 1 | Both hydraulic systems failed = flight control impossible: eject. | DCS F-5E-3 Flight Manual, Ch.12 "Hydraulic Systems Failure" (p.268) |
| 2 | One flight-control hydraulic system failed: keep flying (both systems feed the surfaces) and land as soon as practical. | DCS F-5E-3 Flight Manual, Ch.12 "Hydraulic Systems Failure" (p.268) |
| 3 | High hydraulic pressure with high temperature: retard the affected engine throttle until pressure/temperature return to normal. | DCS F-5E-3 Flight Manual, Ch.12 "Hydraulic Systems Failure" (p.268) |
| 4 | Expect degraded nosewheel steering, brakes, airbrakes, and roll/pitch dampers with a hydraulic failure. | DCS F-5E-3 Flight Manual, Ch.12 "Hydraulic Systems Failure" (p.268) |

### CADC / Damper-Related Handling

| Step | Action | Source |
|---:|---|---|
| 1 | On AIR DATA COMPUTER caution (CADC / pitot-static fault): switch pitch damper OFF (pitch gets over-sensitive at high speed with it on). | DCS F-5E-3 Flight Manual, Ch.12 "CADC / Pitot-Static System Malfunction" (p.258) |
| 2 | Verify pitot heat ON; use the altimeter in PNEU mode; set flaps manually for approach. | DCS F-5E-3 Flight Manual, Ch.12 "CADC / Pitot-Static System Malfunction" (p.258) |
| 3 | Fly conservative airspeeds and gentle inputs while dampers/augmentation are degraded. | Chuck's Guide DCS F-5E, Part 7 Aerodynamics & Aircraft Limits |

## Recognition Cues

- Hydraulic caution light for pressure drop or overtemperature.
- Sluggish, one-sided, or stiffening control response as a hydraulic system bleeds down.
- AIR DATA COMPUTER caution light with unreliable airspeed/altitude and twitchy pitch.
- Uncommanded roll/yaw, or reduced roll authority (the aileron limiter halves aileron travel with gear up unless extra stick force is applied).

## Decision Points

- One hydraulic system vs. both: one is landable; both is an immediate eject decision.
- Controllable in the current configuration vs. deteriorating: get the gear/flaps down while pressure remains.
- Damper-induced oscillation vs. genuine structural damage: switch dampers off and reduce speed before assuming the worst.

## DCS Notes

- Both utility and flight-control hydraulic systems power the control surfaces, so a single hydraulic failure is not immediately catastrophic. (DCS F-5E-3 Flight Manual, p.268)
- Hydraulic failure also disables normal landing gear extension, nosewheel steering, airbrakes, and smooth braking; plan an alternate gear extension (see Landing Gear Emergency). (DCS F-5E-3 Flight Manual, p.268)
- With gear up, an aileron limiter restricts aileron travel to half unless additional stick force overrides the spring stop; it disengages with gear extended. (Chuck's Guide DCS F-5E, Part 7)
- A nozzle failure in the open range leaves usable thrust between IDLE and MIL; in the closed range, keep EGT out of the red sector to avoid overheat/fire. (DCS F-5E-3 Flight Manual, p.266)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-5E-3 Flight Manual (Eagle Dynamics / Belsimtek) | Ch.12 Emergency Procedures: "Hydraulic Systems Failure" p.268, "CADC / Pitot-Static System Malfunction" p.258, "Nozzle Failure" p.266 | Primary source for hydraulic/control degradation and eject-vs-land criteria. | paraphrased |
| Chuck's Guide - DCS F-5E Tiger II | Part 7 Aerodynamics & Aircraft Limits (aileron limiter, control limits) | Secondary cross-check for control authority behavior. | paraphrased |

## Conflicts / Open Questions

- The FC simplified model may not simulate every degraded-control nuance in the manual; treat surface-damage handling as general airmanship, not modeled switchology, until sim-tested.
- No source conflict found; the manual is explicit that dual-hydraulic loss = eject.
- Not yet sim-tested against the current DCS build.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Dual hydraulic loss | Control impossible: eject. | DCS F-5E-3 Manual p.268 | paraphrased |
| Single hydraulic loss | Still controllable; expect degraded gear/brakes/steering/dampers; land as soon as practical; use alternate gear extension. | DCS F-5E-3 Manual p.268 | paraphrased |
| CADC / pitch twitch | Pitch damper OFF; pitot heat ON; altimeter PNEU; manual flaps; fly gently. | DCS F-5E-3 Manual p.258 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from official DCS F-5E-3 Flight Manual Ch.12 (pp.258, 266, 268) and Chuck's Guide Part 7; upgraded from source-located to paraphrased. | paraphrased |
