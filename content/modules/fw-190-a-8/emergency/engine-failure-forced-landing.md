---
module: fw-190-a-8
title: Engine Failure Forced Landing
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Engine Failure Forced Landing

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Handle a BMW 801 engine failure in flight on the Fw 190 A-8 and fly a forced / belly landing.

## Recognition Cues

- Sudden failure (combat damage, ignition failure, fuel exhaustion) or a gradual one signaled by engine roughness, dropping oil/boost pressure, and unstable RPM.
- Power loss with insufficient thrust to sustain level flight.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Immediately lower the nose to hold speed above stall and prevent a departure. | Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) | paraphrased |
| 2 | Jettison all external load, ideally over sparsely populated areas. | Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) | paraphrased |
| 3 | Set the fuel shutoff lever to "Zu" (closed) and switch the ignition to "0" (off). | Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Emergency Landing in case of Engine Failure (p.118) | paraphrased |
| 4 | Choose a landing site (prefer airfield/bare field/grassland; avoid forest/hills/rough water) and turn into wind. Maintain ~220-230 km/h with the engine dead (200-210 km/h if it is still running). | Official Fw 190 A-8 Flight Manual, Emergency Landing (p.117) | paraphrased |
| 5 | Deploy landing gear ONLY with a long runway and enough time/altitude for a proper approach; otherwise keep the gear up for a belly landing. Below ~1000 m, a belly landing is generally recommended. | Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Emergency Landing (p.117) | paraphrased |
| 6 | Lower flaps 20 degrees on the glide path, then full flaps once the landing is assured; open/jettison the canopy before touchdown. | Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Engine Failure after Liftoff (p.113) | paraphrased |
| 7 | Switch the aircraft's electrical systems off before touchdown; after landing, exit and get clear immediately. | Official Fw 190 A-8 Flight Manual, Emergency Landing in case of Engine Failure (p.118) | paraphrased |

## Decision Points

- Gear down (only with a long runway + time/altitude) vs. belly landing (default, especially below ~1000 m or unfavorable terrain).
- Emergency landing vs. parachute: with doubt about a successful landing and sufficient altitude, parachuting is an option.
- Engine failure after liftoff: glide 260-270 km/h, prop to low RPM, jettison load/canopy, land straight ahead; belly land if low.

## DCS Notes

- Speeds are in km/h (A-8 instruments). Belly-landing slide is roughly 150-200 m; if space allows, do not extend flaps for a belly landing (protects the propeller).
- Fuel lever "Zu" = closed, "Auf" = open; ignition "0" = off.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics) | Engine Failure in Flight (p.113); Engine Failure after Liftoff (p.113); Emergency Landing (p.117); Emergency Landing in case of Engine Failure (p.118) | Primary forced-landing procedure, speeds, and site selection. | paraphrased |

## Conflicts / Open Questions

- None. Single primary source (official ED A-8 manual).

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Engine failure in flight | Nose down (above stall); jettison load; fuel "Zu"; ignition "0"; pick site into wind ~220-230 km/h; belly land (gear down only for long runway); flaps 20 then full; electrics off. | Official A-8 Manual p.113, p.117 | paraphrased |
| Failure after liftoff | Glide 260-270 km/h; prop low RPM; jettison load + canopy; land straight ahead; belly land if low. | Official A-8 Manual p.113 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official ED Fw 190 A-8 manual Emergency Procedures (engine failure + emergency landing) with page locators. | paraphrased |
