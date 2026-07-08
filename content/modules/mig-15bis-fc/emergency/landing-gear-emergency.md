---
module: mig-15bis-fc
title: Landing Gear Emergency
status: source-located
last_reviewed: 2026-07-07
---

# Landing Gear Emergency

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Keep aircraft controlled and away from terrain. | Memory item |
| 2 | Jettison stores if needed for controllability or landing weight. | Immediate |
| 3 | Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable. | Short |
| 4 | Recover to nearest suitable field or eject if control is lost. | Managed |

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
| MiG-15bis FC - Landing Gear Emergency - Control | First action? | Fly the aircraft and preserve controllability. |
| MiG-15bis FC - Landing Gear Emergency - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| MiG-15bis FC - Landing Gear Emergency - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source registry: [sources.md](../sources.md)
- No verified emergency-gear-extension source located for the MiG-15bis airframe this pass (2026-07-07). FLIGHT Checklist's "Forced Landing" card includes a gear-down/3-green check but no emergency-extension procedure; Chuck's Guide does not list one.

## Conflicts / Open Questions

Status held at `source-located`: the emergency (pneumatic/emergency-air) gear-extension sequence is not covered by any verified source found this pass. In FC, gear is keybind-actuated; confirm whether an emergency-extension is modeled at all before authoring steps.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
