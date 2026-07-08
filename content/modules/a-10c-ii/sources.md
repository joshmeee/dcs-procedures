---
module: a-10c-ii
title: A-10C II Tank Killer Sources
status: source-located
last_reviewed: 2026-07-08
---

# A-10C II Tank Killer Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for A-10C II procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Covers | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS A-10C | https://chucksguides.com/aircraft/dcs/a-10c/ | Engine fire emergency, engine relight (APU-assisted / windmilling), MRFCS (Manual Reversion Flight Control System), hydraulics, landing, and limits. HTML page exposes the section list; full step text is in the linked PDF. | secondary | high (page verified; covers engine fire, relight, MRFCS) |
| DCS A-10C II Tank Killer Flight Manual (ED, official) | https://www.digitalcombatsimulator.com/upload/iblock/715/t05fb1h8itdhcvcf6fyi3h5944fvv4fx/DCS_A-10C_II_Flight_Manual_EN.pdf | Official module flight manual with the emergency-procedures chapter (engine fire, hydraulics, landing gear malfunction, manual reversion, emergency landing). | primary | medium (vetted lead in docs/source-leads.md; PDF exceeds automated fetch size, so content not independently fetch-verified this pass) |

## Notes and Blocked Sources

- Grounded emergency detail used in the procedures (MRFCS landing sequence: jettison stores/flares, gear down or AUX LG EXT, emergency brake, shallow straight-in; gear-malfunction sequence: signal-lights check, left-hydraulic check, auxiliary extension) is cross-checked from community A-10C emergency checklists surfaced in research.
- 25th VFS A-10C Emergency Procedures checklist (`krauselabs.net/dump/25th_VFS_Checklists_Emergency_Procedures.pdf`) - BLOCKED this pass (TLS/SSL handshake error). A studylib mirror of the same checklist was rate-limited (HTTP 429). Not cited directly; used only as background cross-check.
- Airspeed figures in the manual-reversion procedure are community sim-use values and need in-sim confirmation.

## Conflict Policy

When sources conflict, prefer current official ED documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
