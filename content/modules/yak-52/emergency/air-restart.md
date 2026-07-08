---
module: yak-52
title: Air Restart
status: source-located
last_reviewed: 2026-07-07
---

# Air Restart

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Fly the aircraft: attitude, altitude, airspeed. | Memory item |
| 2 | Throttle / fuel / fire handle / emergency control as applicable to the failure. | Immediate |
| 3 | Confirm warnings, engine indications, hydraulics, electrical, and flight controls. | Immediate |
| 4 | Choose restart, emergency landing, or bailout (no ejection seat). | Short |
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
- Is bailout (over-the-side; the aircraft has no ejection seat) safer than continued recovery attempts?

## Procedure Cards

| Card | Front | Back |
|---|---|---|
| Yak-52 - Air Restart - Control | First action? | Fly the aircraft and preserve controllability. |
| Yak-52 - Air Restart - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| Yak-52 - Air Restart - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Yak-52 Guide | Part 8 Engine Management -> Emergency Procedures (engine failure in flight) | Located primary for the M-14P in-flight restart context. | source-located |
| DCS Yak-52 Flight Manual (ED) | Engine start / fuel / ignition system | Located primary; restart step text not yet extracted. | source-located |
| Research handoff | `C:\Users\jelbe\Downloads\emergproc.md` | Original starter basis. | retained |

## Conflicts / Open Questions

- Sources located (Chuck's Guide Part 8; ED manual) but the exact air-restart sequence for the M-14P (throttle, mixture, magnetos, fuel, starter) is not yet transcribed from the image-based sources. Left at `source-located` until the steps can be quoted or sim-tested. GAP.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
