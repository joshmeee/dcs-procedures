---
module: m-2000c
title: M-2000C Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# M-2000C Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for M-2000C procedure work. It is not a license to copy source text. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C (PDF) | https://assets.chucksguides.com/pdf/DCS%20Mirage%202000C%20Guide.pdf | Part 7 Engine & Fuel: SEC CALC (1.8), SEC CARB (1.9), Engine Flameout/Relight (1.10), Engine Fire Case 1 SEC / Case 2 PC (1.11); Part 3 cockpit: emergency landing gear lever, hydraulic systems 1/2, zero-zero ejection seat | community guide, primary for DCS switchology (derived from RAZBAM manual) | high |
| Chuck's Guide - DCS Mirage 2000C (HTML index) | https://chucksguides.com/aircraft/dcs/m-2000c/ | Table of contents / section anchors for the above; body content lives in the PDF | community guide | medium (TOC only in HTML) |
| FLIGHT Checklist - Mirage 2000C emergency page | https://flightchecklist.app/dcs/m-2000c/emergency | Attempted for sim-use sequence cross-check | checklist website | BLOCKED - returns HTTP 404 (page not present at this slug as of 2026-07-07) |

## Coverage Notes

- Engine fire, engine flameout/relight, SEC CALC, and SEC CARB are strongly and explicitly covered by Chuck's Guide Part 7 with exact steps.
- Hydraulic failure and landing-gear emergency extension are covered at the systems/control level (Hydraulic System 2 feeds emergency landing-gear actuators; a dedicated Emergency Landing Gear Lever exists) but Chuck's Guide does not give a numbered step-by-step abnormal procedure for them; procedures below are paraphrased conservatively from the control descriptions.
- Ejection is covered as a zero-zero K-series seat plus the "eject as soon as possible" branch inside the fire procedures.

## Conflict Policy

Prefer current official/dev documentation, then Chuck's Guide, then tested DCS behavior. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
