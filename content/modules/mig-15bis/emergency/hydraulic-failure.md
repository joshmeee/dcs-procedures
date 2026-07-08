---
module: mig-15bis
title: Hydraulic Failure
status: source-located
last_reviewed: 2026-07-07
---

# Hydraulic Failure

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
| MiG-15bis - Hydraulic Failure - Control | First action? | Fly the aircraft and preserve controllability. |
| MiG-15bis - Hydraulic Failure - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| MiG-15bis - Hydraulic Failure - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source registry: [sources.md](../sources.md)
- No verified MiG-15bis hydraulic-failure checklist located (2026-07-07 research pass). FLIGHT Checklist's MiG-15bis emergency page lists an Electrical Failure card, not a hydraulic one, and Chuck's Guide does not list a hydraulic-failure procedure.

## Conflicts / Open Questions

Status held at `source-located`: no aircraft-specific source supports paraphrased hydraulic-failure steps yet. The MiG-15bis uses hydraulics mainly for gear/flaps/airbrakes with largely manual/boosted primary controls; a real source is needed before authoring steps. Do not paraphrase from generic logic.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
