---
module: uh-1h
title: UH-1H Huey Sources
status: source-located
last_reviewed: 2026-07-07
---

# UH-1H Huey Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS UH-1H Huey | https://chucksguides.com/aircraft/dcs/uh-1h/ | Verified full TOC. Part 8 Engine & Ancillary Systems -> Powerplant incl. "RPM Governor & Droop Compensator", Engine Operation Limits, Fuel Control; also Hydraulic System and Fire Detection System. Part 10 Autorotation -> "Corrective Actions". | Community guide (authoritative) | High that these sections exist (verified TOC); step text is image-based |
| DCS UH-1H Flight Manual (Eagle Dynamics), official PDF | https://www.digitalcombatsimulator.com/upload/iblock/9e0/DCS-UH-1H_Flight_Manual_DE.pdf | Official module manual (this mirror is the DE edition; EN edition exists on the same host). URL resolves. Primary reference for autorotation, governor, and hydraulic systems. | Official / primary | Medium (resolves; text not fetch-verified) |
| Shared rotorcraft power-loss procedure (this repo) | content/shared/rotorcraft-power-loss.md | Family-level autorotation flow: lower collective, trim yaw, pick landing area, flare/cushion. | Internal shared doc | Cross-check |
| Research handoff | `C:\Users\jelbe\Downloads\emergproc.md` | Original basis for the source-checked autorotation procedure. | Handoff | Retained per task |

## Verified Content Notes

- Chuck's guide autorotation technique (from search-verified content): simulate engine loss by reducing throttle to IDLE, push TRIM RESET, set the GOV (governor) switch to EMERGENCY; the guide includes the airspeed-vs-altitude "dead man's curve" to avoid.
- Chuck's guide covers the Hydraulic System (Part 8), supporting future hydraulic-failure work.

## Notes on Excluded / Blocked Sources

- Mudspike-hosted Chuck UH-1H PDF (mudspike.com/wp-content/uploads/guides/...) now HTTP 301-redirects to the forum index; the canonical chucksguides.com page above is used instead.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
