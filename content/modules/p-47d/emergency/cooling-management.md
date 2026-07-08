---
module: p-47d
title: Cooling Management
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Cooling Management

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - P-47D Emergency | https://flightchecklist.app/dcs/p-47d-thunderbolt/emergency - "Engine Overheating (CHT / Oil High)" card | Cowl-flap, mixture, and airspeed cooling actions. | paraphrased |
| Chuck's Guide - P-47D | https://chucksguides.com/aircraft/dcs/p-47d/ - Engine & Fuel Management (Engine Controls, Engine Limits & Parameters) | Cowl flap / turbo / mixture systems context. | secondary |

## Recognition Cues

- CHT or oil temperature drifting toward the top of the normal range.
- Sustained high power at low airspeed, especially in a climb.
- Temperatures that continue to rise after power is set.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Open the cowl flaps to increase cooling airflow. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 2 | Reduce power to lower heat generation. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 3 | Enrich the mixture for additional internal cooling. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 4 | Increase airspeed and stop climbing to improve cooling. | FLIGHT Checklist, Engine Overheating | paraphrased |
| 5 | Monitor temperatures; if they will not come down, plan to land. | FLIGHT Checklist, Engine Overheating | paraphrased |

## Decision Points

- Cowl flaps open adds drag; balance cooling against performance for the phase of flight.
- If cooling actions do not arrest the rise, treat it as developing overheat/power loss.
- Manage cooling proactively before combat maneuvering that demands sustained power.

## DCS Notes

- Air-cooled radial: there is no liquid radiator; cowl flaps + airspeed + mixture are the cooling levers.
- Leaving cowl flaps open in cruise costs speed; close them once temps are controlled.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Temps rising | Cowl flaps open; reduce power; mixture rich; speed up; stop climb; monitor. | FLIGHT Checklist, Engine Overheating | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Cruise cowl-flap drag trade-off not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased cooling actions from the verified FLIGHT Checklist P-47D emergency page. | paraphrased |
