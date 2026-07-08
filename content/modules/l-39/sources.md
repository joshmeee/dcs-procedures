---
module: l-39
title: L-39 Albatros Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# L-39 Albatros Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for L-39ZA procedure work. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros (PDF) | https://assets.chucksguides.com/pdf/DCS%20L-39ZA%20Albatros%20Guide.pdf | Part 7 Engine & Fuel: Engine Relight (windmilling + APU-assisted), Fire Detection & Suppression, Engine Fire; Part 3 cockpit: emergency landing-gear/flaps hydraulic levers, main+emergency hydraulic interconnect, RAT, ejection seat handles | community guide, primary for DCS switchology | high |
| Chuck's Guide - DCS L-39ZA (HTML index) | https://chucksguides.com/aircraft/dcs/l-39za/ | Table of contents / anchors for the above | community guide | medium (TOC only in HTML) |
| FLIGHT Checklist - L-39 Albatros emergency page | https://flightchecklist.app/dcs/l-39-albatros/emergency | Sim-use sequences for engine fire, flameout airstart, hydraulic failure, forced landing, ejection | checklist website | cross-check (verified live 2026-07-07) |

## Coverage Notes

- Engine relight (windmilling if N1 > 15%; APU-assisted if N1 < 15%) and engine fire are strongly and explicitly covered by Chuck's Guide Part 7 with exact steps and airspeeds.
- Emergency landing-gear extension uses the Emergency Landing Gear Hydraulic Control Lever (with main+emergency hydraulic interconnect and a RAT); Chuck's documents the controls but not a numbered step list, so that page is paraphrased conservatively and cross-checked against FLIGHT Checklist.
- Note a source conflict on emergency gear extension: FLIGHT Checklist describes an "emergency pneumatic" extension while Chuck's Guide documents an emergency *hydraulic* landing-gear lever. Chuck's (primary) is followed; conflict recorded.

## Conflict Policy

Prefer Chuck's Guide (DCS switchology) over FLIGHT Checklist where they differ; record conflicts in [AUDIT.md](./AUDIT.md).
