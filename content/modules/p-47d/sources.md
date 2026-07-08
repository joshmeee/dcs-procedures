---
module: p-47d
title: P-47D Thunderbolt Sources
status: source-checked
last_reviewed: 2026-07-07
---

# P-47D Thunderbolt Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - P-47D Thunderbolt Emergency | https://flightchecklist.app/dcs/p-47d-thunderbolt/emergency | Engine fire, engine failure, engine overheating (CHT/oil high), hydraulic failure, compressibility/high-speed dive, forced landing/wheels-up. DCS-specific emergency cards with best-glide speeds and cooling actions. | Community checklist app, DCS-specific | cross-check |
| Chuck's Guide - P-47D Thunderbolt | https://chucksguides.com/aircraft/dcs/p-47d/ | ToC verified: Engine & Fuel Management (Engine Limits & Parameters, Engine Controls), Aerodynamics & Limitations (Stalls, Spins, Prohibited Maneuvers), Taming Taildraggers. Systems/limits context. | Chuck's Guides (secondary) | secondary |
| Shared - Warbird Engine Overheat | [../../shared/warbird-engine-overheat.md](../../shared/warbird-engine-overheat.md) | Warbird overheat/power-loss family flow. | Repo shared family doc | cross-check |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| ED official P-47D flight manual PDF | https://www.digitalcombatsimulator.com/upload/iblock/ea1/DCS_P-47D_Flight_Manual_EN.pdf | PDF exceeds WebFetch 10MB content limit; resolves but emergency-section text not verifiable via WebFetch. Primary lead for a future pass. |
| Chuck's Guide P-47D full PDF | https://assets.chucksguides.com/pdf/DCS%20P-47D%20Thunderbolt%20Guide.pdf | PDF exceeds WebFetch 10MB limit; only the HTML ToC was verifiable. |

## Notes

- The P-47D has an air-cooled R-2800 radial plus a turbosupercharger and oil coolers; "cooling management" here means cowl flaps, mixture, and airspeed, not a liquid radiator.
- Chuck's Guide lists a "Spins" subsection but its step content was not fetch-verifiable (PDF too large). Spin-recovery therefore remains `source-located` pending a readable primary source.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then Chuck's Guide and community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
