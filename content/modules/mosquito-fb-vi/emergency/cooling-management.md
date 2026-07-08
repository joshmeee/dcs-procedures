---
module: mosquito-fb-vi
title: Cooling Management
status: source-located
last_reviewed: 2026-07-07
---

# Cooling Management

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
| Mosquito FB VI - Cooling Management - Control | First action? | Fly the aircraft and preserve controllability. |
| Mosquito FB VI - Cooling Management - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| Mosquito FB VI - Cooling Management - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source queue: [sources.md](../sources.md)
- Official DCS DH Mosquito FB VI Flight Manual (ED) - describes the Merlin coolant/radiator system. Verified to exist (PDF, 7.3 MB) but scanned/image-based; exact gauge limits and flap settings not extractable this pass. https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mosquito_early_access_manual_en/
- Chuck's Guide DH.98 Mosquito - engine & fuel management sections confirmed to exist; image-based, exact steps not extractable. https://chucksguides.com/aircraft/dcs/dh98/
- General verified fact (web grounding): temperature is controlled by a thermostat plus a pilot-operated movable radiator air duct flap; open the flap to increase cooling airflow, especially at low speed or high power.

## Conflicts / Open Questions

- GAP: exact radiator-flap positions, temperature targets, and low-speed/high-power cooling limits require primary-source locators. ED manual and Chuck's Guide are image/scanned and not machine-readable this pass. Left `source-located`; do not author numeric targets until a source is captured or sim-tested.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
