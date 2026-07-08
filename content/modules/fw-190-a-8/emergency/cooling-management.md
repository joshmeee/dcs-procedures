---
module: fw-190-a-8
title: Cooling Management
category: Emergency
status: paraphrased
severity: caution
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Cooling Management

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Manage BMW 801 cooling on the Fw 190 A-8 to avoid overheat, using the engine cooling cowls and by monitoring oil temperature/pressure.

## Recognition Cues

- Rising oil temperature toward or past the top of the gauge's normal band.
- High-power/low-speed flight (climbs), prolonged ground running, or damage driving temperature up.
- Oil pressure behavior: it is automatically regulated once oil is warm; a falling pressure with rising temperature suggests a leak.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Monitor the oil temperature gauge and keep it within the normal operating band. | Official Fw 190 A-8 Flight Manual, Oil Temperature Gauge / oil system (p.30-31) | paraphrased |
| 2 | To increase cooling, move the engine ventilation flap lever to "Auf" to open the cooling cowls; to reduce cooling (e.g., overcooling), move it toward "Zu". | Official Fw 190 A-8 Flight Manual, Engine Ventilation Flap Manual Control Lever (p.52) | paraphrased |
| 3 | If overheating in a climb: level off, reduce power, and increase speed to restore airflow/cooling. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112) | paraphrased |
| 4 | On the ground, avoid prolonged running and be careful not to overheat while taxiing. | Official Fw 190 A-8 Flight Manual, taxi/normal procedures | paraphrased |
| 5 | If temperature stays high with cowls fully open (oil leak / damage): treat as an engine emergency - reduce to minimum power/speed and land as soon as possible. | Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112) | paraphrased |

## Decision Points

- Overcooling (close cowls) vs. overheating (open cowls, reduce power, increase speed).
- Manageable temperature vs. a leak/damage that will not respond - transition to forced-landing planning.

## DCS Notes

- The A-8 (BMW 801) is air-cooled with a 12-blade cooling fan and a thermostat-controlled oil cooler; the oil cooler regulates automatically, while the engine ventilation flap lever gives manual cowl-flap control ("Auf" open / "Zu" close) with a position indicator on the dashboard.
- Oil pressure is automatically reduced by the temperature regulator once oil temperature rises above roughly 40-45 C.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics) | Oil system (p.30-31); Engine Ventilation Flap Manual Control Lever (p.52); engine warm-up/oil notes (p.51-52); Engine Overheat (p.112) | Primary cooling-control operation and overheat mitigation. | paraphrased |

## Conflicts / Open Questions

- None. Single primary source (official ED A-8 manual). Exact numeric temperature limits should be confirmed against the installed module's gauge markings.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Rising oil temp | Cowls "Auf" (open); if climbing, level off + reduce power + increase speed. | Official A-8 Manual p.52, p.112 | paraphrased |
| Overcooling | Move cowls toward "Zu" (close). | Official A-8 Manual p.52 | paraphrased |
| Temp high with cowls open | Oil leak/damage - min power/speed; land ASAP. | Official A-8 Manual p.112 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official ED Fw 190 A-8 manual (oil system, engine ventilation flap lever, engine overheat) with page locators. | paraphrased |
