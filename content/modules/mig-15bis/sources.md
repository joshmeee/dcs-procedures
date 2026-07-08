---
module: mig-15bis
title: MiG-15bis Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-15bis Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for MiG-15bis procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | https://flightchecklist.app/dcs/mig-15bis/emergency | Sim-use sequences: engine fire, engine failure, forced landing, electrical failure, fuel emergency, bailout/ejection. | Cross-check (community sim-use, readable step lists) | High for sequence shape; medium for exact modeled values. |
| Chuck's Guide - DCS MiG-15bis | https://chucksguides.com/aircraft/dcs/mig-15bis/ | Engine compressor stall, engine fire detection & extinguisher, engine fire emergency procedure, engine relight (air start). Topics/section anchors verified; procedure text is in page images. | Secondary (DCS-specific systems guide) | Medium; strong for systems terminology. |
| DCS User Files - MiG-15bis Detailed Checklist w/ Emergency Procedures | https://www.digitalcombatsimulator.com/en/files/3312198/ | DCS-specific kneeboard incl. emergency procedures. | Cross-check only | Medium; license "Do Not Redistribute" - use for coverage comparison, do not import text. |

## Blocked / Located-Not-Read

- Chuck's procedure text renders as page images (TOC anchors readable, step text not machine-readable). Add exact locators after an offline read.
- No verified source found for a dedicated MiG-15bis hydraulic-failure or emergency-gear-extension checklist this pass.

## Conflict Policy

Prefer official ED module documentation, then developer statements, then tested DCS behavior, then community guides (Chuck's, FLIGHT Checklist). Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
