---
module: av-8b
title: AV-8B Night Attack V/STOL Sources
status: source-located
last_reviewed: 2026-07-08
---

# AV-8B Night Attack V/STOL Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for AV-8B procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Covers | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS AV-8B | https://chucksguides.com/aircraft/dcs/av-8b/ | Part 17 - Emergencies (dedicated section), plus engine start/airstart, engine limits (JPT 545 C, OT warning), manual vs normal fuel control, flaps/nozzle limits. HTML page exposes the section list; full step text is in the linked PDF. | secondary | high (page verified; dedicated Emergencies section confirmed) |

## Leads (not yet fetch-verified)

| Source | URL | Note |
|---|---|---|
| Chuck's AV-8B Guide (full PDF) | https://server.3rd-wing.net/public/tiengo/4MEG/DCS%20AV-8B%20Harrier%20Guide.pdf | Full guide PDF (~4 MB) but exceeded automated fetch size; contains the Part 17 emergency step text. |
| RAZBAM AV-8B pocket guide (Steam) | https://cdn.akamai.steamstatic.com/steam/apps/759130/manuals/AV8BNA_Pocket_Guide.pdf | Official-adjacent pocket guide; warning/caution/advisory and limits. |

## Notes and Blocked Sources

- Grounded emergency detail (airstart via the engine-start sequence, JPT 545 C limit, OT overtemp warning, manual fuel = pilot maintains limits, flaps AUTO/STOL/CRUISE) is cross-checked from research of the Chuck AV-8B guide and pocket-guide content.
- Only Air Restart and Engine Fire / Failure are supported well enough to paraphrase. Hydraulic Failure, V/STOL Abnormal, and Ejection remain source-located pending a verified read of the Part 17 sub-sections that specifically cover them.

## Conflict Policy

When sources conflict, prefer current official/developer documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
