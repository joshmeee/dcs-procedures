---
module: i-16
title: I-16 Ishak Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# I-16 Ishak Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for I-16 (Series 24) procedure work. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS I-16 Ishak Series 24 (PDF) | https://assets.chucksguides.com/pdf/DCS%20I-16%20Ishak%20Guide.pdf | Part 7 Engine & Fuel: Shvetsov M-63 cooling (engine cowl louvres + oil radiator flaps), overheat remedies, engine limits table (oil 60-75 C normal / keep <85 C, CHT keep >120 C and <235 C, RPM/manifold power settings), Boost Augmentation (WEP) 5-min limit, two-speed supercharger; Parts 5-6 takeoff/landing speeds and manual gear crank / Emergency Gear Lock; historical stall/spin notes (intro) | community guide, primary for DCS switchology | high |
| Chuck's Guide - DCS I-16 (HTML index) | https://chucksguides.com/aircraft/dcs/i-16/ | Table of contents / anchors for the above | community guide | medium (TOC only in HTML) |

## Coverage Notes

- Cooling management and engine overheat/power-loss are strongly and explicitly covered by Chuck's Guide Part 7 with exact limits and overheat remedies.
- Engine-failure forced landing is paraphrased from Chuck's Guide landing speeds and the manual landing-gear crank / Emergency Gear Lock - Chuck's does not print a dedicated dead-stick procedure, so that page is conservative.
- Spin recovery: Chuck's Guide only gives a historical note that the type had benign stall/spin behavior; it does NOT provide a DCS in-air spin recovery procedure with control inputs, so that page is left `source-located` (gap).

## Conflict Policy

Prefer official/dev documentation, then Chuck's Guide, then tested DCS behavior. Record conflicts in [AUDIT.md](./AUDIT.md).
