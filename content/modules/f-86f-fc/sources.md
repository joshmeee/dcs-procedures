---
module: f-86f-fc
title: F-86F FC Sources
status: source-located
last_reviewed: 2026-07-07
---

# F-86F FC Sources

For DCS/simulation use only. Not for real-world aviation.

The Flaming Cliffs F-86F is the same airframe as the full-fidelity DCS F-86F Sabre, with simplified systems modeling. Procedure wording is paraphrased from the full-fidelity F-86F guide; verify switch-level steps against the FC module.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | https://chucksguides.com/aircraft/dcs/f-86f/ (PDF: https://assets.chucksguides.com/pdf/DCS%20F-86F%20Sabre%20Guide.pdf) | Compressor Stall (p.79), Engine Relight/Air Start (p.80), Fire Detection & Emergency (p.81-82), Flight Control Switch / booster hydraulics (p.37, p.55-56), Emergency Landing Gear Deployment (p.99). | Community guide / secondary (same airframe) | High (content) / Medium for FC-specific switchology |

## Discovery / Cross-Check Leads (verified reachable)

| Source | URL | Use | Confidence |
|---|---|---|---|
| FLIGHT Checklist F-86F Sabre emergency page | https://flightchecklist.app/dcs/f-86f-sabre/emergency | Topic coverage / sim-use sequence cross-check. | Cross-check |
| F-86F Kneeboard Checklists (DCS User Files) | https://files.digitalcombatsimulator.com/en/files/3320026/ | Kneeboard layout cross-check. | Cross-check |

## Gaps

- FC simplifies Sabre systems; some full-fidelity switch steps (emergency ignition/fuel, flight-control switch, emergency gear handle) may be automated or absent in FC. Needs FC-module test notes.
- No official ED F-86F manual located as a public web PDF for primary cross-check.

## Conflict Policy

When sources conflict, prefer current official ED documentation, then developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
