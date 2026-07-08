---
module: p-51d
title: P-51D Mustang Sources
status: source-checked
last_reviewed: 2026-07-07
---

# P-51D Mustang Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - P-51D Mustang Emergency | https://flightchecklist.app/dcs/p-51d-mustang/emergency | Engine fire, engine failure (best glide 155 MPH, restart flow), forced landing (approach speeds, gear/flap points), electrical failure, fuel emergency, bailout. DCS-specific emergency cards. | Community checklist app, DCS-specific | cross-check |
| Chuck's Guide - P-51D Mustang | https://chucksguides.com/aircraft/dcs/p-51d/ | ToC verified: Engine & Fuel Management (Packard V-1650 Merlin, Engine Indications, Engine Controls, Engine Operation & Limits, War Emergency Power, Supercharger), Aircraft Limitations, Taming Taildraggers. Engine-limit and cooling systems context. | Chuck's Guides (secondary) | secondary |
| Shared - Warbird Engine Overheat | [../../shared/warbird-engine-overheat.md](../../shared/warbird-engine-overheat.md) | Warbird overheat/power-loss family flow. | Repo shared family doc | cross-check |
| Research handoff (emergproc.md) | local: `C:\Users\jelbe\Downloads\emergproc.md` | Original basis for the source-checked engine-overheat/power-loss procedure. | Internal handoff | source-checked |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| ED official P-51D flight manual PDF | https://www.digitalcombatsimulator.com/upload/iblock/aa2/DCS-P-51D_Flight_Manual_EN.pdf | PDF exceeds WebFetch 10MB limit; resolves but the "Engine Overheating / Engine Failure / Runaway Propeller / Fire" section text is not fetch-verifiable. Primary lead for a future pass. |
| Chuck's Guide P-51D full PDF | https://assets.chucksguides.com/pdf/DCS%20P-51D%20Mustang%20Guide.pdf | PDF exceeds WebFetch 10MB limit; only the HTML ToC was verifiable. |

## Notes

- The P-51D Merlin is liquid-cooled with a coolant (glycol) radiator; overheat management centers on the radiator/coolant flaps and power, unlike the air-cooled P-47D.
- Chuck's Guide confirms an "Engine Operation & Limits" subsection but the explicit coolant/radiator step wording could not be read (PDF too large); it is used as systems context, not as a step source.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then Chuck's Guide and community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
