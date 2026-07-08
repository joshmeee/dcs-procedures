---
module: yak-52
title: Yak-52 Sources
status: source-located
last_reviewed: 2026-07-07
---

# Yak-52 Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS Yak-52 | https://chucksguides.com/aircraft/dcs/yak-52/ | Verified TOC: Part 8 Engine Management includes an "Emergency Procedures" section covering engine failure in flight, in-flight fire, emergency landing with a dead engine, parachute jump (bailout), and emergency undercarriage deployment, plus system failures (ARK-15M radiocompass, generator, airspeed indicator, altimeter, VVI, sensor heating). Part 13 Training & Failure Simulation. | Community guide (authoritative) | High that these topics exist (verified TOC + section list); step text is image-based |
| DCS Yak-52 Guide PDF (Chuck) | https://assets.chucksguides.com/pdf/DCS%20Yak-52%20Guide.pdf | Same guide, PDF form. URL resolves (large image-based PDF; text not fetch-extractable). | Community guide | Medium (resolves; text not fetch-verified) |
| DCS Yak-52 Flight Manual (Eagle Dynamics), Steam mirror | https://cdn.akamai.steamstatic.com/steam/apps/917390/manuals/DCS_Yak-52_Manual_EN.pdf | Official module manual. URL resolves. Primary reference for systems and limits. | Official / primary | Medium (resolves; text not fetch-verified) |
| Yak-52 Simple Checklists (DCS User Files) | https://www.digitalcombatsimulator.com/en/files/3346057/ | Community kneeboard checklists. | DCS User Files | Cross-check |

## Data-Integrity Note (IMPORTANT)

- The Yak-52 has NO ejection seat. It is a piston aerobatic trainer; emergency egress is an over-the-side bailout (Chuck's guide calls it "parachute jump"). The file `emergency/bailout.md` (renamed from the template misnomer ejection.md) is a bailout procedure, not ejection.

## Notes on Excluded / Blocked Sources

- FLIGHT Checklist Yak-52 (flightchecklist.app/dcs/yak-52) is a startup checklist only (verified); excluded as an emergency source.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
