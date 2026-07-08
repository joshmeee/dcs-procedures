---
module: sa342
title: SA342 Gazelle Sources
status: source-checked
last_reviewed: 2026-07-07
---

# SA342 Gazelle Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - SA342 Gazelle Emergency | https://flightchecklist.app/dcs/sa342-gazelle/emergency | Engine fire, engine failure/autorotation, tail rotor failure, hydraulic failure, overtorque, forced landing. DCS-specific emergency cards with km/h and metric flare heights. | Community checklist app, DCS-specific | cross-check |
| Chuck's Guide - SA-342 Gazelle | https://chucksguides.com/aircraft/dcs/sa-342/ | Part 8 Engine & Fuel Management (incl. 1.5 Engine Fire), Part 9 Principles of Helicopter Flight, Part 10 Autorotation. Systems context and autorotation technique. | Chuck's Guides (secondary) | secondary |
| Shared - Rotorcraft Power Loss | [../../shared/rotorcraft-power-loss.md](../../shared/rotorcraft-power-loss.md) | Autorotation memory-item flow common to DCS rotorcraft. | Repo shared family doc | cross-check |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| Chuck's Guide SA-342 full PDF | https://assets.chucksguides.com/pdf/DCS%20SA342M%20Gazelle%20Guide.pdf | PDF exceeds WebFetch 10MB content limit; only the ToC on the HTML page was verifiable. |

## Notes

- Chuck's Guide corroborates the autorotation flow (Part 10) and confirms an Engine Fire item (1.5) but exact per-step wording was verified against the FLIGHT Checklist page, not copied from Chuck's.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then Chuck's Guide and community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
