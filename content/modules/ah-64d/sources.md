---
module: ah-64d
title: AH-64D Apache Sources
status: source-located
last_reviewed: 2026-07-08
---

# AH-64D Apache Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for AH-64D procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Covers | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS AH-64D | https://chucksguides.com/aircraft/dcs/ah-64d/ | Part 10 Autorotation, Part 8 Engines & Ancillary Systems, Part 20 Aircraft Control Systems (SAS/stabilator). HTML page exposes the section list; full step text is in the linked PDF. | secondary | high (page verified; covers autorotation, engines, controls) |
| DCS AH-64D official documentation (ED, HTML mirror) | https://dcs.man-sim.org/en/ah64d/ | Official ED manual rendered as HTML: engine/power-lever behavior (IDLE/FLY/LOCKOUT), fire detection & suppression, hydraulics (Primary/Utility), FMC/SAS, and BUCS back-up flight control. | primary (ED manual mirror) | high (resolves; systems content confirmed) |

## Notes and Blocked Sources

- The ED DCS documentation "Procedures" section (man-sim) covers normal operations (start, taxi, hover, takeoff, landing, shutdown); emergency handling is drawn from the systems chapters (fire, hydraulics, BUCS, power levers) rather than a single emergency chapter.
- Autorotation entry references (roughly 70-80 KIAS, power levers idle, maintain NR near the autorotative band, flare near 100 ft) are cross-checked from community/forum discussion of the DCS module and should be DCS-tested before promotion beyond paraphrased.
- `dcs-docs.lordvesel.win` (another ED HTML mirror) did not resolve from this environment (DNS). Not cited.

## Conflict Policy

When sources conflict, prefer current official ED documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
