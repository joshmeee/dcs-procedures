---
module: su-33-fc
title: Engine Fire / Failure
status: paraphrased
last_reviewed: 2026-07-07
---

# Engine Fire / Failure

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first: hold attitude and airspeed, keep away from terrain and the sea. | ED Su-33 FC Manual |
| 2 | Identify the affected engine (the Su-33 is twin-engine, AL-31F family). | ED Su-33 FC Manual |
| 3 | If an engine has flamed out, attempt an in-flight relight/airstart within the allowed envelope. | ED Su-33 FC Manual (engine relight) |
| 4 | If an engine is damaged or on fire, shut it down and continue single-engine. | ED Su-33 FC Manual |
| 5 | Recover to the nearest suitable field or the carrier; eject if control cannot be maintained. | ED Su-33 FC Manual |

## Recognition Cues

- Fire/failure warning, thrust asymmetry, or an engine dropping out of its normal band.
- Yaw toward the failed side, vibration, smoke, or flame.
- RPM/temperature indications inconsistent with throttle position.

## Decision Points

- Fire versus flameout: shut down a burning engine; attempt relight on a clean flameout.
- Is a relight worth the altitude/airspeed cost, or continue single-engine?
- Single-engine recovery to field/carrier versus ejection.

## DCS Notes

- The ED FC manual describes an engine relight system with automatic, semi-automatic, and forced modes, plus relighting after RPM drops during weapons use.
- Twin-engine airframe: single-engine flight is controllable; manage asymmetric thrust with rudder trim.
- Airstart and engine start/shutdown are single mapped commands in Flaming Cliffs; verify keybinds.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Su-33 DCS Flaming Cliffs Flight Manual (ED), usermanual.wiki mirror | Powerplant section: engine relight (automatic / semi-automatic / forced) | Airstart/relight modes and single-engine recovery context. | paraphrased |

## Conflicts / Open Questions

- Exact airstart envelope (airspeed/altitude windows) and any modeled fire-suppression are not yet sim-confirmed for the Su-33.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine flameout | Fly the jet; identify engine; attempt relight in the envelope; if it won't relight, continue single-engine and recover. | ED Su-33 FC Manual | paraphrased |
| Engine fire/damage | Shut down the affected engine; continue single-engine to field/carrier; eject if uncontrollable. | ED Su-33 FC Manual | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. Engine relight modes verified against the ED Su-33 FC manual (usermanual.wiki mirror); shutdown/single-engine steps are general twin-engine FC practice.
