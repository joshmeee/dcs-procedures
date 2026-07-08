---
module: sa342
title: Fire
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Fire

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - SA342 Gazelle Emergency | https://flightchecklist.app/dcs/sa342-gazelle/emergency - "Engine Fire" card | Immediate-action fire sequence and autorotation entry. | paraphrased |
| Chuck's Guide - SA-342 Gazelle | https://chucksguides.com/aircraft/dcs/sa-342/ - Part 8, 1.5 Engine Fire | Confirms engine-fire item and cockpit context. | secondary |

## Recognition Cues

- Fire warning/caption, smoke, or visible flame.
- Abnormal engine parameters accompanying a fire indication.
- Secondary caution cascade as the fire develops.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Close the throttle immediately to cut power/fuel to the fire. | FLIGHT Checklist, Engine Fire | paraphrased |
| 2 | Close the fuel cock. | FLIGHT Checklist, Engine Fire | paraphrased |
| 3 | Discharge the fire extinguisher if fitted. | FLIGHT Checklist, Engine Fire | paraphrased |
| 4 | Enter autorotation immediately (engine is being shut down). | FLIGHT Checklist, Engine Fire | paraphrased |
| 5 | Declare MAYDAY and select a landing area for a forced landing. | FLIGHT Checklist, Engine Fire | paraphrased |

## Decision Points

- Fire = shut down and land now; do not attempt to keep the engine running.
- Fly the descent as an [autorotation](./engine-failure-autorotation.md) once the engine is secured.
- Nearest survivable, into-wind ground is the priority.

## DCS Notes

- Confirm the fuel cock and extinguisher (if fitted for the variant) locations before flight.
- Shutting the throttle removes power; be ready to manage NR into the flare.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Throttle closed; fuel cock closed; extinguisher if fitted; autorotate; MAYDAY; forced landing. | FLIGHT Checklist, Engine Fire | paraphrased |

## Conflicts / Open Questions

- Extinguisher availability differs by variant/loadout; step 3 is conditional. Not yet sim-tested.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist SA342 emergency page; corroborated by Chuck's Guide 1.5. | paraphrased |
