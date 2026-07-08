---
module: mi-8mtv2
title: Mi-8MTV2 Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# Mi-8MTV2 Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Mi-8MTV2 procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Mi-8MTV2 Emergency | https://flightchecklist.app/dcs/mi-8mtv2/emergency | Sim-use emergency sequences: engine fire, engine failure/autorotation, tail rotor failure, hydraulic failure, overtorque, forced landing. | Cross-check (community sim-use, readable step lists) | High for sequence shape; medium for exact modeled values. |
| Chuck's Guide - DCS Mi-8MTV2 (HTML) | https://chucksguides.com/aircraft/dcs/mi-8/ | Autorotation + corrective actions (Part 10), fire protection system (Part 8), engine protection, hydraulic system. | Secondary (DCS-specific systems guide) | Medium; topic/section coverage verified. |
| Chuck's Guide - DCS Mi-8MTV2 (PDF) | https://assets.chucksguides.com/pdf/DCS%20Mi-8MTV2%20Guide.pdf | Same content as HTML, downloadable PDF (large; images). | Secondary | Medium; use for exact page locators once read offline. |

## Blocked / Located-Not-Read

- Chuck's PDF exceeds the fetch size limit for automated reading; procedure text is in page images. Add exact page locators after an offline read.
- Official ED DCS: Mi-8MTV2 manual exists but no fetchable emergency-chapter text was located this pass.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community guides. Note: FLIGHT Checklist labels the Mi-8 touchdown "on skids"; the DCS Mi-8MTV2 has wheeled tricycle gear, so procedures here say "at minimum forward speed" instead. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
