---
module: mb-339
title: Landing Gear Emergency
status: source-located
last_reviewed: 2026-07-07
---

# Landing Gear Emergency

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Fly the aircraft: attitude, altitude, airspeed. | Memory item |
| 2 | Throttle / fuel / fire handle / emergency control as applicable to the failure. | Immediate |
| 3 | Confirm warnings, engine indications, hydraulics, electrical, and flight controls. | Immediate |
| 4 | Choose restart, single-engine recovery, emergency landing, or ejection. | Short |
| 5 | Clean up configuration and declare emergency. | Managed |

## Recognition Cues

- Warning lights, caution panel, master caution, audio cues, or degraded control response.
- Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.
- Uncommanded yaw, roll, sink, vibration, smoke, flame, or abnormal temperature/pressure readings.

## Decision Points

- Is the aircraft controllable right now?
- Is the failure contained, spreading, or ambiguous?
- Is a restart or system reset worth the altitude and workload cost?
- Is the nearest suitable landing option better than continuing the mission?
- Is ejection or abandonment safer than continued recovery attempts?

## Procedure Cards

| Card | Front | Back |
|---|---|---|
| MB-339 - Landing Gear Emergency - Control | First action? | Fly the aircraft and preserve controllability. |
| MB-339 - Landing Gear Emergency - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| MB-339 - Landing Gear Emergency - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source registry: [sources.md](../sources.md)
- Located, not yet read: official DCS: MB-339 manual (IndiaFoxtEcho) models hydraulics and an emergency brake, so emergency gear extension is likely documented; no machine-readable step text obtained this pass (2026-07-07). Not on Chuck's Guides or FLIGHT Checklist.

## Conflicts / Open Questions

Status held at `source-located`: no verified source with readable emergency gear-extension step text was obtained, so no paraphrased steps were authored. Read the official manual gear-emergency section for the exact procedure.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
