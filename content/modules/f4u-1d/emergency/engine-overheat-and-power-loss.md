---
module: f4u-1d
title: Engine Overheat and Power Loss
status: source-located
last_reviewed: 2026-07-07
---

# Engine Overheat and Power Loss

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Fly the airplane and preserve energy. | Memory item |
| 2 | Reduce stress on the engine if temperature, oil, or power cues are abnormal. | Immediate |
| 3 | Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass. | Short |
| 4 | Pick a landing option before altitude is spent. | Short |
| 5 | Commit to forced landing if engine response does not stabilize. | Managed |

## Recognition Cues

- Warning lights, caution panel, master caution, audio cues, or degraded control response.
- Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.
- Uncommanded yaw, roll, sink, vibration, smoke, flame, or abnormal temperature/pressure readings.

## Decision Points

- Is the aircraft controllable right now?
- Is the failure contained, spreading, or ambiguous?
- Is a restart or system reset worth the altitude and workload cost?
- Is the nearest suitable landing option better than continuing the mission?
- Is bailout (over-the-side; the aircraft has no ejection seat) safer than continued recovery attempts?

## Procedure Cards

| Card | Front | Back |
|---|---|---|
| F4U-1D Corsair - Engine Overheat and Power Loss - Control | First action? | Fly the aircraft and preserve controllability. |
| F4U-1D Corsair - Engine Overheat and Power Loss - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| F4U-1D Corsair - Engine Overheat and Power Loss - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Research handoff: `C:\Users\jelbe\Downloads\emergproc.md`
- Module source queue: [sources.md](../sources.md)

## Conflicts / Open Questions

No conflict recorded in the current research handoff. This page still needs exact module manual references and sim test notes before promotion to `sim-tested`.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
