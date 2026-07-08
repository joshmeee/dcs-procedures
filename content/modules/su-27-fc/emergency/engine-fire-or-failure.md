---
module: su-27-fc
title: Engine Fire / Failure
status: paraphrased
last_reviewed: 2026-07-07
---

# Engine Fire / Failure

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first: hold attitude and airspeed, keep away from terrain. | ED Su-27 FC Manual |
| 2 | Identify the affected engine (the Su-27 is twin-engine, AL-31F). | ED Su-27 FC Manual |
| 3 | On a clean flameout, run the in-flight engine restart within the allowed envelope. | ED Su-27 FC Manual, "In Flight Engine Restart" checklist |
| 4 | If an engine is damaged or on fire, shut it down and continue single-engine. | ED Su-27 FC Manual |
| 5 | Recover to the nearest suitable field; eject if control cannot be maintained. | ED Su-27 FC Manual |

## Recognition Cues

- Fire/failure warning, thrust asymmetry, or an engine dropping out of its normal band.
- Yaw toward the failed side, vibration, smoke, or flame.
- RPM/temperature indications inconsistent with throttle position.

## Decision Points

- Fire versus flameout: shut down a burning engine; attempt restart on a clean flameout.
- Is a restart worth the altitude/airspeed cost, or continue single-engine?
- Single-engine recovery versus ejection.

## DCS Notes

- The ED Su-27 FC manual's checklist section includes a dedicated "In Flight Engine Restart" procedure alongside ground start and shutdown.
- Twin-engine airframe: single-engine flight is controllable; trim out asymmetric thrust with rudder.
- Airstart / engine start / shutdown are single mapped commands in Flaming Cliffs; verify keybinds.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Su-27 DCS FC Flight Manual (ED), slideshare mirror | "SU-27 CHECK LISTS" -> "In Flight Engine Restart" | Confirms an airstart procedure exists; single-engine recovery context. | paraphrased |

## Conflicts / Open Questions

- Exact airstart envelope (airspeed/altitude window) and the restart step sequence are not yet transcribed from a text-extractable manual copy; sim test required.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine flameout | Fly the jet; identify engine; run in-flight engine restart; if it won't relight, continue single-engine and recover. | ED Su-27 FC Manual | paraphrased |
| Engine fire/damage | Shut down the affected engine; continue single-engine; eject if uncontrollable. | ED Su-27 FC Manual | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. "In Flight Engine Restart" checklist verified via the ED Su-27 FC manual slideshare mirror; shutdown/single-engine steps are general twin-engine FC practice.
