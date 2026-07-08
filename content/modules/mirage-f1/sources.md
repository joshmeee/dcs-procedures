---
module: mirage-f1
title: Mirage F1 Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# Mirage F1 Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Mirage F1 procedure work. It is not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Mirage F1CE Emergency | https://flightchecklist.app/dcs/mirage-f1ce/emergency | Sim-use emergency sequences: Engine Fire, Engine Flameout/Failure, Ejection, Hydraulic Failure, Jettison Stores, Battle Damage/Electrical. Includes LP fuel cock (coupe-feu), RAT, emergency gear extension. | Community sim-use checklist; DCS-specific | Medium (paraphrase basis for 4 procedures) |
| Chuck's Guide - DCS Mirage F1 | https://chucksguides.com/aircraft/dcs/mirage-f1/ | Confirmed to cover Part 10 Engine & Fuel Management: "1.10 Compressor Surge/Stall", "1.11 Engine Flameout - Relight Procedure", "1.12 Engine Fire". | Community guide (image-based) | Low-Medium (exists + covers topics; exact step text NOT extractable via fetch) |

## Blocked / Not Extractable

- Official ED Mirage F1CE Flight Manual PDF (alasrojas.com mirror) refused connection during this pass (ECONNREFUSED); not verified. Other mirrors (jimcontent) exist but were not fetched/verified.
- Chuck's Guide renders image-heavy; WebFetch returns only the table of contents, so exact procedure steps could not be captured. Cited for topic coverage only.

## Conflict Policy

Prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community guides. FLIGHT Checklist is used as a DCS-specific sim-use cross-check, not authoritative primary wording. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
