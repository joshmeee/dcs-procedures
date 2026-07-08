---
module: mi-24p
title: Mi-24P Hind Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# Mi-24P Hind Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Mi-24P procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Mi-24P Hind Emergency | https://flightchecklist.app/dcs/mi-24p-hind/emergency | Sim-use emergency sequences: engine fire, engine failure/autorotation, tail rotor failure, hydraulic failure, overtorque, forced landing. | Cross-check (community sim-use, readable step lists) | High for sequence shape; medium for exact modeled values. |
| Chuck's Guide - DCS Mi-24P Hind | https://chucksguides.com/aircraft/dcs/mi-24p/ | Autorotation (Part 10), engine & ancillary systems incl. engine protection (Part 8). Topic/section coverage verified; procedure text is in page images. | Secondary (DCS-specific systems guide) | Medium; strong for systems terminology, procedure text not machine-readable. |

## Blocked / Located-Not-Read

- Official ED DCS: Mi-24P manual exists but no cleanly fetchable emergency-chapter text was located this pass. Add exact page locators when the PDF is available.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then current developer statements, then tested DCS behavior, then community guides (Chuck's, FLIGHT Checklist). Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
