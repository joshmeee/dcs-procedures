---
module: f-14
title: Crew Coordination Emergency
category: Emergency
status: source-located
severity: warning
source_level: topic-located
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Crew Coordination Emergency

> For DCS/simulation use only. Not for real-world aviation.

Pilot/RIO coordination during an emergency (task-sharing, callouts, and the command-ejection decision). The Heatblur manual does not document crew-resource-management as a discrete emergency procedure, so this page stays at `source-located`; only the ejection parameters below are drawn from a verified source.

## Quick Checklist

| Step | Action | Timing |
|---|---|---|
| 1 | Fly the aircraft: attitude, altitude, airspeed; the pilot keeps the jet controllable while the RIO backs up systems and lookout. | Memory item |
| 2 | Announce the emergency clearly (what, which engine/side, intentions) so both crew work the same problem. | Immediate |
| 3 | Split tasks: one crewmember works the checklist, the other flies and watches for terrain/traffic/fire spread. | Immediate |
| 4 | Agree on the abort/eject decision and who commands it before the situation forces it. | Short |

## Ejection Parameters (verified)

- Ground level: ejection may be initiated roughly 0-550 knots for a lighter crewmember (about 247 lb and under); a higher minimum speed applies to heavier crew.
- Above about 450 knots increases injury risk; above 550 knots a minimum altitude (about 50 ft) is noted.
- In controlled flight, ejecting above about 2,000 ft AGL is preferred; if out of control at or below 10,000 ft AGL, eject.
- Source: Heatblur F-14 Manual (mirror), In-Flight Emergencies, "Ejection".

## Recognition Cues

- Confusion over who is flying vs working the problem, duplicated or missed actions, or an unspoken assumption about ejection intent.

## Decision Points

- Is the aircraft controllable, and who is flying it right now?
- Is the crew working the same failure, or diverging?
- Does the emergency meet ejection criteria, and is command ejection briefed?

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-14 Manual (mirror) | In-Flight Emergencies: "Ejection" | Ejection speed/altitude decision parameters (the only source-backed element on this page). | paraphrased |
| Module source queue | [sources.md](../sources.md) | Registry of verified F-14 sources. | reference |

## Conflicts / Open Questions

- Crew-resource-management / callout structure is not documented as a procedure in the Heatblur manual and is a genuine source gap. Left at `source-located`; a community CRM/checklist source would be needed to promote it.

## Review Log

- 2026-07-07: Reworked to cite verified Heatblur ejection parameters and to state the CRM source gap honestly. Held at `source-located` because crew coordination is not a discrete sourced procedure.
