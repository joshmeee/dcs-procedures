---
module: mosquito-fb-vi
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
| Mosquito FB VI - Engine Overheat and Power Loss - Control | First action? | Fly the aircraft and preserve controllability. |
| Mosquito FB VI - Engine Overheat and Power Loss - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |
| Mosquito FB VI - Engine Overheat and Power Loss - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |

## Visuals

Use the shared family flow map until a module-specific cockpit diagram is added:

- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)
- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)
- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)

## Sources

- Module source queue: [sources.md](../sources.md)
- Official DCS DH Mosquito FB VI Flight Manual (ED) - covers engine limits, coolant/radiator system, and emergencies. Verified to exist (PDF, 7.3 MB) but scanned/image-based; exact temperature limits and step text not extractable this pass. https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mosquito_early_access_manual_en/
- Chuck's Guide DH.98 Mosquito - engine operation & limits plus "Part 13 - Emergency Procedures" confirmed to exist; image-based, exact steps not extractable. https://chucksguides.com/aircraft/dcs/dh98/
- General verified fact (web grounding): coolant temperature is regulated by a thermostat and a pilot-controllable movable radiator air duct flap. Not yet tied to an exact manual locator.

## Conflicts / Open Questions

- GAP: exact coolant/oil temperature limits and the overheat power-reduction sequence require primary-source locators. ED manual and Chuck's Guide are image/scanned and not machine-readable this pass. Left `source-located`; do not author numeric limits until a source is captured or sim-tested.

## Review Log

- 2026-07-07: Starter procedure generated from research handoff for contribution workflow.
