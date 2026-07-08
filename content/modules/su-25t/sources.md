---
module: su-25t
title: Su-25T Sources
status: source-located
last_reviewed: 2026-07-07
---

# Su-25T Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS World Su-25T Flight Manual (Eagle Dynamics) | https://www.digitalcombatsimulator.com/upload/iblock/61b/DCS%20World%20Su-25T%20Flight%20Manual%20EN.pdf | Official module manual: systems, engine/limits, checklists. URL resolves (2.6 MB image-based PDF; text layer not fetch-extractable, so cited as primary reference, content corroborated below). | Official / primary | Medium (resolves; content not text-verified via fetch) |
| Mike Polinowski - DCS Su-25T Frogfoot notes | https://mpolinowski.github.io/docs/Development/Misc/1980-01-02--dcs-su-25-t/1980-01-02/ | DCS-specific engine-fire behavior (burning engine must be shut down or fuel tanks explode; engine-off keybind RShift+End), hydraulics degrade below ~50% (prioritize gear over flaps). | Community notes | Cross-check (verified readable) |
| FLIGHT Checklist Su-25T | https://flightchecklist.app/dcs/su-25t | Startup/ramp checklist only (18 phases, 172 checks). Confirmed to contain NO emergency/abnormal procedures. | Checklist site | Not applicable for emergencies |

## Notes on Excluded / Blocked Sources

- Chuck's Guides has no dedicated Su-25T guide (Chuck did not cover Flaming Cliffs / FC-fidelity aircraft). Do not cite a Chuck Su-25T guide; it does not exist.
- FLIGHT Checklist Su-25T page verified to be startup-only; excluded as an emergency source.
- The ED Su-25 (Flaming Cliffs) manual is a related but distinct airframe from the Su-25T; not used here.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
