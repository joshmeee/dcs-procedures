---
module: uh-1h
title: Engine Failure and Autorotation
status: source-checked
last_reviewed: 2026-07-07
---

# Engine Failure and Autorotation

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Collective - DOWN to preserve rotor RPM. | Memory item |
| 2 | Pedals - trim yaw; cyclic - establish autorotation attitude. | Memory item |
| 3 | Airspeed - establish safe autorotation profile. | Immediate |
| 4 | Throttle / engine state - verify failure, idle/off as applicable. | Immediate |
| 5 | Select landing area and turn only as needed. | Short |
| 6 | Flare to reduce descent and forward speed. | Immediate before touchdown |
| 7 | Cushion touchdown with collective while preserving rotor energy. | Immediate before touchdown |

## Recognition Cues

- Sudden loss of engine audio and torque.
- Rotor RPM decay if collective is not reduced quickly.
- Low RPM audio/light, yaw change, sink rate increase.

## Decision Points

- Low altitude: land ahead and prioritize rotor RPM.
- Higher altitude: trim, pick landing site, manage turns conservatively.
- Restart attempt only if altitude and workload allow; flying the autorotation takes priority.
- Avoid the airspeed-vs-altitude "dead man's curve" region, where a safe autorotation cannot be completed (Chuck's Guide, Part 10). Height/airspeed combinations inside it leave too little energy to flare.

## Procedure Cards

| Card | Front | Back |
|---|---|---|
| UH-1H - Engine Failure - First Move | Engine quits? | Collective DOWN, trim yaw, cyclic for autorotation. |
| UH-1H - Autorotation - Aim | What matters most? | Rotor RPM first, landing area second, restart only if time permits. |
| UH-1H - Touchdown | How to finish? | Flare, level, cushion with remaining rotor energy. |

## Visuals

- Shared rotorcraft flow: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS UH-1H Huey | Part 10 Autorotation -> "Corrective Actions"; Part 8 Powerplant -> "RPM Governor & Droop Compensator" | Corroborates the collective-down / GOV-EMERGENCY / flare-and-cushion technique and the dead man's curve. | source-checked |
| DCS UH-1H Flight Manual (Eagle Dynamics) | Autorotation / engine-out procedure | Primary reference for modeled autorotation behavior. | source-located (resolves; text not fetch-verified) |
| Shared rotorcraft power-loss procedure | content/shared/rotorcraft-power-loss.md | Family-level flow cross-check. | source-checked |
| Research handoff | `C:\Users\jelbe\Downloads\emergproc.md` | Original basis for this procedure. | retained |

## Conflicts / Open Questions

- No conflict between the research handoff and Chuck's Guide: both drive collective down first, preserve rotor RPM, then flare and cushion. Exact rotor-RPM targets and flare height from the official manual text are not yet transcribed (image-based PDF); a sim test would confirm them.

## Review Log

- 2026-07-07: Promoted from research handoff sample into checklist-first module procedure.
- 2026-07-07: Corroborated against Chuck's Guide (Part 10 Autorotation, Part 8 RPM Governor) and the shared rotorcraft power-loss doc; added dead man's curve decision point. Status retained at `source-checked`.
