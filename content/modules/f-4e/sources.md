---
module: f-4e
title: F-4E Phantom II Sources
status: source-located
last_reviewed: 2026-07-07
---

# F-4E Phantom II Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources used for F-4E procedure authoring. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Heatblur F-4E Manual - In-Flight Emergencies | https://f4.manuals.heatblur.se/emergency_procedures/in_flight.html | Engine fire/overheat, single/double engine failure, airstart, compressor stall, out-of-control/spin, ejection parameters. | Official developer manual (primary) | high |
| Heatblur F-4E Manual - Landing Emergencies | https://f4.manuals.heatblur.se/emergency_procedures/landing.html | Single-engine landing (250 kt, 17-unit AoA), emergency landing pattern speeds (230/200 kt), air-refuel probe extend. | Official developer manual (primary) | high |
| Heatblur F-4E Manual - Hydraulics | https://f4.manuals.heatblur.se/systems/hydraulics.html | PC-1, PC-2, Utility systems; what each powers; CHK HYD GAGES logic; stabilator aux power below 1000 psi. | Official developer manual (primary) | high |
| Heatblur F-4E Manual - Electrics | https://f4.manuals.heatblur.se/systems/electrics.html | AC generators, main/essential/battery DC buses, single-generator (BUS TIE OPEN) and dual-generator failure effects. | Official developer manual (primary) | high |
| Heatblur F-4E Manual - Gear & Ground Handling | https://f4.manuals.heatblur.se/systems/flight_controls_gear/gear_ground_handling.html | Drag chute (reserve accumulator, 200 KIAS max, ~10 brake apps), compressed-air emergency gear extension (front + EMERG LDG GEAR aft handle). | Official developer manual (primary) | high |
| Heatblur F-4E Manual - Emergency Systems | https://f4.manuals.heatblur.se/systems/emergency.html | Fire/overheat detector + test, telelight/master caution, ejection seats (Martin-Baker Mk.H-7), jettison/panic button. | Official developer manual (primary) | high |

## Blocked / Not Available

- `emergency_procedures/overwiew.html` (overview) is flagged "under construction" and only links onward to In-Flight; it is not used as a procedure source. Verified 2026-07-07.
- No dedicated electrical-failure *procedure* page exists; electrical content is drawn from the systems Electrics page.

## Conflict Policy

When sources conflict, prefer the current official Heatblur module manual, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
