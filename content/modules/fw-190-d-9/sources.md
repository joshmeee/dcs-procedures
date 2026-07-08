---
module: fw-190-d-9
title: Fw 190 D-9 Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# Fw 190 D-9 Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Fw 190 D-9 procedure work. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora (PDF) | https://assets.chucksguides.com/pdf/DCS%20FW190D-9%20Guide.pdf | Part 7 Engine & Fuel: Jumo 213 coolant/oil systems, engine limits (coolant 70-120 C, oil 110-130 C, oil pressure 3-13 kg/cm2), power settings table, radiator cowl flaps (Kuehlerklappen), overheat remedies, MW-50, MGB (Motorbedienergeraet) emergency mode (Notzug: 1.55 ATA / 2700 RPM caps); Parts 5-6 takeoff/landing speeds; Part 3 landing gear emergency release handle | community guide, primary for DCS switchology | high |
| Chuck's Guide - DCS Fw 190 D-9 (HTML index) | https://chucksguides.com/aircraft/dcs/fw190-d9/ | Table of contents / anchors for the above | community guide | medium (TOC only in HTML) |
| DCS Fw 190 D-9 Flight Manual (official ED PDF) | https://www.digitalcombatsimulator.com/upload/iblock/301/DCS%20Fw%20190%20D-9%20Flight%20Manual%20EN.pdf | Official module manual | Eagle Dynamics official | BLOCKED - scanned image-only PDF (no text layer); could not verify specific procedure text |

## Coverage Notes

- Cooling management and engine overheat/power-loss are strongly and explicitly covered by Chuck's Guide Part 7 with exact temperature/pressure limits and overheat remedies.
- Engine-failure forced landing is paraphrased from Chuck's Guide landing approach speeds and the landing-gear emergency release handle - Chuck's does not print a dedicated dead-stick procedure, so that page is conservative.
- Spin recovery: Chuck's Guide covers ground-handling ("Taming Taildraggers") but does NOT provide an in-air stall/spin recovery procedure; that page is left `source-located` (gap).

## Conflict Policy

Prefer official/dev documentation, then Chuck's Guide, then tested DCS behavior. Record conflicts in [AUDIT.md](./AUDIT.md).
