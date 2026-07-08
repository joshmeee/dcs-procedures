---
module: mig-21bis
title: MiG-21bis Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# MiG-21bis Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for MiG-21bis procedure work. It is not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-21bis Emergency | https://flightchecklist.app/dcs/mig-21bis/emergency | Sim-use emergency sequences: Engine Fire, Engine Failure/Flameout, Ejection, Hydraulic Failure, SAS Failure, Emergency Afterburner. Includes airspeeds, altitudes, squawk. | Community sim-use checklist; DCS-specific | Medium (paraphrase basis for 4 procedures) |
| Chuck's Guide - DCS MiG-21bis | https://chucksguides.com/aircraft/dcs/mig-21bis/ | Confirmed to cover Powerplant System, "Engine Flameout - Relight Procedure", "Compressor Surge". Systems/cockpit context. | Community guide (image-based) | Low-Medium (exists + covers topics; exact step text NOT extractable via fetch) |

## Blocked / Not Extractable

- Chuck's Guide page renders as an image-heavy layout; WebFetch returns only the table of contents, not procedure step text. Cited for topic coverage only.
- No official ED MiG-21bis flight-manual emergency section was located as extractable text during this pass.

## Conflict Policy

Prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community guides. FLIGHT Checklist is used as a DCS-specific sim-use cross-check, not as authoritative primary wording. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
