---
module: spitfire-lf-mk-ix
title: Spitfire LF Mk IX Sources
status: source-checked
last_reviewed: 2026-07-07
---

# Spitfire LF Mk IX Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Spitfire LF Mk IX Emergency | https://flightchecklist.app/dcs/spitfire-mk-ix/emergency | Engine fire, engine failure (best glide ~150 MPH, restart flow), forced landing (full flaps below 140 MPH, approach 90-95 MPH, tail-low), electrical failure, fuel emergency, bailout. DCS-specific emergency cards. | Community checklist app, DCS-specific | cross-check |
| Chuck's Guide - Spitfire LF Mk IX | https://chucksguides.com/aircraft/dcs/spitfire-lf-mk-ix/ | ToC verified: Part 7 Engine & Fuel Management (Merlin 66, Engine Operation & Limits), Part 8 Aircraft Limitations, Part 14 Taming Taildraggers. Engine-limit and cooling systems context. | Chuck's Guides (secondary) | secondary |
| Shared - Warbird Engine Overheat | [../../shared/warbird-engine-overheat.md](../../shared/warbird-engine-overheat.md) | Warbird overheat/power-loss family flow. | Repo shared family doc | cross-check |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| Chuck's Guide Spitfire full PDF | https://assets.chucksguides.com/pdf/DCS%20Spitfire%20Mk%20IX%20Guide.pdf | PDF exceeds WebFetch 10MB limit; only the HTML ToC was verifiable. |

## Notes

- The Merlin 66 is liquid-cooled (glycol). The Spitfire is notorious for rapid overheat on the ground and in prolonged climbs; radiator/coolant management and airspeed are the main levers.
- Chuck's Guide confirms "Engine Operation & Limits" but the explicit coolant-flap/temperature step wording could not be read (PDF too large); used as systems context, not a step source.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then Chuck's Guide and community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
