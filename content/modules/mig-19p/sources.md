---
module: mig-19p
title: MiG-19P Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-19P Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for MiG-19P procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-19P Emergency | https://flightchecklist.app/dcs/mig-19p/emergency | Sim-use sequences: engine fire (single engine), dual engine failure, ejection, compressor stall, hydraulic failure, runaway trim. | Cross-check (community sim-use, readable step lists) | High for sequence shape; medium for exact modeled values. |
| Chuck's Guide - DCS MiG-19P | https://chucksguides.com/aircraft/dcs/mig-19p/ | In-air engine restart procedure; engine & fuel management (Tumansky RD-9B), power settings. Topic coverage verified; procedure text is in page images. | Secondary (DCS-specific systems guide) | Medium; strong for engine-restart terminology. |
| Official DCS: MiG-19P Flight Manual (RAZBAM/ED) | https://www.digitalcombatsimulator.com/en/products/planes/farmer/ | Full module manual incl. emergency procedures (compiled from MiG-19P/MiG-19S sources per developer note). | Primary (official) - located | Located; emergency-chapter PDF text not fetched this pass. |

## Blocked / Located-Not-Read

- Chuck's procedure text renders as page images; add exact locators after an offline read.
- Official manual PDF not cleanly fetchable this pass; add exact page locators when available.
- No verified source found for a dedicated MiG-19P emergency-gear-extension procedure this pass.

## Conflict Policy

Prefer official ED/RAZBAM module documentation, then developer statements, then tested DCS behavior, then community guides (Chuck's, FLIGHT Checklist). Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
