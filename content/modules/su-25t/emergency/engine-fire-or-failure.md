---
module: su-25t
title: Engine Fire / Failure
status: paraphrased
last_reviewed: 2026-07-07
---

# Engine Fire / Failure

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first: hold attitude and airspeed, climb or hold altitude away from terrain. | ED Su-25T Flight Manual (systems/limits) |
| 2 | Identify the affected engine (the Su-25T is twin-engine, 2x R-195). | ED Su-25T Flight Manual |
| 3 | If an engine is burning, shut that engine down promptly. In DCS a sustained engine fire can reach the fuel tanks and cause an explosion. | mpolinowski Frogfoot notes |
| 4 | Continue on the remaining engine and treat this as a single-engine recovery. | ED Su-25T Flight Manual |
| 5 | Recover to the nearest suitable field; eject if the aircraft becomes uncontrollable. | ED Su-25T Flight Manual |

## Recognition Cues

- Fire or failure warning, thrust asymmetry, or an engine parameter dropping out of the normal band.
- Yaw toward the failed side, vibration, smoke, or visible flame.
- Rising engine temperature or falling RPM/EGT inconsistent with throttle position.

## Decision Points

- Which engine is affected, and is the indication a fire or a mechanical failure?
- Is the fire contained after shutdown, or still spreading toward the fuel tanks?
- Is single-engine recovery viable, or is ejection the safer option?
- Nearest suitable landing field versus continuing the mission.

## DCS Notes

- A burning engine that is not shut down can propagate to the fuel tanks and explode; shut the affected engine down rather than trying to nurse it. (mpolinowski Frogfoot notes)
- Default engine-off keybind referenced in community notes: `RShift + End`. Verify your own bindings.
- Twin-engine airframe: losing one engine still leaves controllable flight on the other.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS World Su-25T Flight Manual (ED) | Engine systems / operating limits sections | Airframe context, twin-engine layout, single-engine recovery. | paraphrased |
| mpolinowski DCS Su-25T Frogfoot notes | "Пожар / Engine failure-fire" note; engine-off keybind | DCS-specific fire behavior and shutdown urgency. | paraphrased |

## Conflicts / Open Questions

- Exact in-cockpit fire-detection wording and any fire-suppression modeling for the Su-25T are not yet confirmed against the manual's text layer (image-based PDF). DCS sim test still required before promotion beyond `paraphrased`.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Fly the jet; identify affected engine; shut it down before the fire reaches fuel; recover single-engine or eject if uncontrollable. | mpolinowski Frogfoot notes | paraphrased |
| Engine failure (no fire) | Identify failed engine; continue on the good engine; land at nearest suitable field. | ED Su-25T Flight Manual | paraphrased |

## Review Log

- 2026-07-07: Upgraded from starter template to `paraphrased`. Steps grounded in the ED Su-25T manual (primary) and verified community Frogfoot notes for DCS-specific fire behavior.
