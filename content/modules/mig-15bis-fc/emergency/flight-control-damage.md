---
module: mig-15bis-fc
title: Flight Control Damage
status: source-located
last_reviewed: 2026-07-07
---

# Flight Control Damage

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
| MiG-15bis FC - Flight Control Damage - Control | First action? | Fly the aircraft and preserve controllability. |
| MiG-15bis FC - Flight Control Damage - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| MiG-15bis FC - Flight Control Damage - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source registry: [sources.md](../sources.md)
- No verified aircraft-specific source for flight-control-damage handling located (2026-07-07 research pass). The FLIGHT Checklist MiG-15bis emergency page and Chuck's Guide do not include a battle-damage / control-damage procedure; general damaged-control technique is covered by the shared [Generic In-Flight Emergency](../../../shared/generic-inflight-emergency.md).

## Conflicts / Open Questions

Status held at `source-located`: no aircraft-specific source supports paraphrased flight-control-damage steps. Fall back to shared generic-emergency logic (fly the aircraft, reduce speed, test controllability, land or eject) until a real source is found. Do not paraphrase specific steps from generic logic.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
