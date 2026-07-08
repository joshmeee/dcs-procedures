---
module: tf-51d
title: Cooling Management
status: paraphrased
last_reviewed: 2026-07-07
---

# Cooling Management

For DCS/simulation use only. Not for real-world aviation.

This is the preventive counterpart to the overheat emergency: keep the Merlin cool before it becomes a power-loss emergency.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Treat engine cooling as an active task; the DCS Mustang needs hands-on management, not set-and-forget. | Hoggit P-51D Wiki |
| 2 | Control the coolant (water) and oil radiators. Open them for high power/low speed and climbs; they can be run manually or on auto. | Hoggit P-51D Wiki; Chuck's P-51D Guide, Part 7 |
| 3 | Keep power within limits; sustained high manifold pressure/RPM builds heat quickly. | Chuck's P-51D Guide, Part 7-8 (Engine Operation & Limits / Aircraft Limitations) |
| 4 | On the ground, minimise idle time and avoid overheating the starter (short bursts only). | Hoggit P-51D Wiki |
| 5 | If temperature still climbs, see Engine Overheat and Power Loss. | Cross-reference |

## Recognition Cues

- Coolant/oil temperature trending up in climbs, at low speed, or at high power.
- Radiators closed when they should be open for the flight condition.

## Decision Points

- Manual radiator control (precise) versus auto (hands-off) for the current phase.
- Reduce power now to stay in limits, or accept a climb and open cooling fully.

## DCS Notes

- Radiator control is a mapped axis/command in DCS; know your bindings for coolant and oil radiator open/close.
- Cooling behavior has changed across patches; validate against your current module version.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's P-51D Guide | Part 7 Engine & Fuel Management; Part 8 Aircraft Limitations | Radiator/power management and engine limits. | paraphrased |
| Hoggit P-51D Wiki | Engine-management note (hands-on, manual radiators, starter care) | Confirms active cooling management is required. | paraphrased |

## Conflicts / Open Questions

- Exact temperature targets and radiator scheduling per airspeed are not cited (no fetch-verified source with hard numbers). Sim test recommended.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| High power / climb | Open coolant + oil radiators; keep power in limits; watch temps. | Chuck's P-51D Guide, Part 7 | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. Grounded in Chuck's P-51D guide (Parts 7-8) and the Hoggit P-51D wiki.
