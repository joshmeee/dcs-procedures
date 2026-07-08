---
module: fw-190-a-8
title: Engine Overheat and Power Loss
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Recognize and mitigate BMW 801 overheat and partial power loss on the Fw 190 A-8, and know when it is no longer recoverable.

## Recognition Cues

- Oil temperature exceeding the maximum allowable on the oil temperature gauge.
- Falling oil pressure, falling boost pressure, unstable RPM, or engine roughness (signs of a developing failure).
- Overheat that persists even with cooling cowls fully open (points to an oil leak or damage).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | If overheating while climbing at high power/low speed: return to level flight, reduce power, and increase speed. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112) | paraphrased |
| 2 | Open the engine cooling cowls (engine ventilation flap lever to "Auf") to increase cooling. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112); Engine Ventilation Flap lever (p.52) | paraphrased |
| 3 | If oil pressure is dropping (probable oil leak): the engine will keep overheating even with cowls open. Hold minimum speed/power and make an emergency landing as soon as possible. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112); System Failure (p.114) | paraphrased |
| 4 | If overheat is from exceeding engine limits or combat damage: it cannot be fixed in flight. Make an emergency landing or parachute. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112) | paraphrased |
| 5 | On a Kommandogerat (engine control unit) failure or loss of oil pressure: control boost via the throttle-to-shutter mechanical link and set RPM with the manual RPM control knob; land as soon as possible. | Official Fw 190 A-8 Flight Manual, System Failure (p.114) | paraphrased |

## Decision Points

- Transient overheat (correctable by level flight + reduced power + open cowls) vs. oil leak / damage (not correctable - land now).
- Kommandogerat failure: revert to manual boost/RPM control and recover.

## DCS Notes

- The A-8's oil cooler is thermostat-controlled automatically; the oil temperature gauge shows a normal operating band per the manual (Oil Temperature Gauge section). The engine ventilation flap lever ("Auf"=open / "Zu"=close cooling cowls) is the manual cooling control.
- Monitor oil pressure closely; a leak shows as falling pressure with rising temperature.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics) | Engine Overheat (p.112); System Failure (p.114); Engine Ventilation Flap lever (p.52); Oil Temperature Gauge / oil system (p.30) | Primary overheat causes/mitigation and manual boost/RPM fallback. | paraphrased |

## Conflicts / Open Questions

- None. Single primary source (official ED A-8 manual). Community cross-check welcome.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Overheat, climbing | Level off; reduce power; increase speed; cowls "Auf" (open). | Official A-8 Manual p.112 | paraphrased |
| Overheat + oil pressure drop | Oil leak - min speed/power; land ASAP or parachute. | Official A-8 Manual p.112 | paraphrased |
| Kommandogerat failure | Manual boost via throttle link; manual RPM knob; land ASAP. | Official A-8 Manual p.114 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official ED Fw 190 A-8 manual Emergency Procedures (Engine Overheat, System Failure) with page locators. | paraphrased |
