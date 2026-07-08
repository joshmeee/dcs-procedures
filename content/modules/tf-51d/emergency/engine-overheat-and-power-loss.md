---
module: tf-51d
title: Engine Overheat and Power Loss
status: paraphrased
last_reviewed: 2026-07-07
---

# Engine Overheat and Power Loss

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Watch coolant (and oil) temperature; the Merlin needs an alert, hands-on approach and is easy to overheat. | Hoggit P-51D Wiki; Chuck's P-51D Guide, Part 7 |
| 2 | Open the coolant and oil radiators (manual control) to increase cooling airflow, or set them to auto. | Hoggit P-51D Wiki; Chuck's P-51D Guide, Part 7 |
| 3 | If temperature is climbing, reduce power (manifold pressure/RPM) to lower heat load. | Chuck's P-51D Guide, Part 7 Engine & Fuel Management |
| 4 | Increase airspeed if safe to drive more air through the radiators. | Chuck's P-51D Guide, Part 7 |
| 5 | If power is lost or the engine is damaged, transition to the forced-landing procedure. | See Engine Failure Forced Landing |

## Recognition Cues

- Rising coolant/oil temperature toward or past limits.
- Roughness, detonation, or dropping power with high temperatures.
- Overheat can develop even at moderate speeds if radiators are not managed.

## Decision Points

- Cooling recoverable by opening radiators / reducing power, or is engine damage already done?
- Continue at reduced power to a field, or commit to a forced landing?

## DCS Notes

- The DCS Mustang models manual radiator management; unlike the A-10C it needs hands-on engine handling (Hoggit wiki).
- Chuck's guide Part 7 (Engine & Fuel Management) covers engine operation and limits, including cooling.
- Specific coolant-temperature numbers are intentionally not cited here because the only source found for them (an ED forum thread) could not be fetch-verified.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's P-51D Guide | Part 7 Engine & Fuel Management (Engine Operation & Limits) | Power/cooling management to reduce heat. | paraphrased |
| Hoggit P-51D Wiki | Engine-management note (hands-on, manual radiators) | Confirms manual radiator management and overheat sensitivity. | paraphrased |

## Conflicts / Open Questions

- Exact coolant/oil temperature limits are not cited (only unverified source found). Sim test / a text copy of the manual is required to add hard limits.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Coolant temp rising | Radiators open (or auto); reduce power; increase speed for airflow; if power lost, forced-landing. | Chuck's P-51D Guide, Part 7 | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. Grounded in Chuck's P-51D guide (Part 7) and the Hoggit P-51D wiki; unverified forum temperature numbers deliberately excluded.
