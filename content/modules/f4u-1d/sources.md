---
module: f4u-1d
title: F4U-1D Corsair Sources
status: source-located
last_reviewed: 2026-07-07
---

# F4U-1D Corsair Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for F4U-1D procedure work. It is not a license to copy source text.

## Verified Sources (reachable)

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS: F4U-1D Corsair (official product page) | https://www.digitalcombatsimulator.com/en/products/planes/corsair/ | Official module page; ships an in-game manual (Mods/Aircraft/F4U-1D/Doc). Confirms the module and its systems scope. | Official / primary (page) | Medium (procedure text is in-game, not on the web page) |
| F4U-1D Procedural Checklist and Emergency procedures (V5) - DCS User Files (Mike Busutil) | https://www.digitalcombatsimulator.com/en/files/3345416/ | Explicitly lists "17 detailed Emergency procedures," based on the real-world Navy F4U-1D flight manual. Freeware. | Community checklist / cross-check | Medium |
| F4U-1D Corsair Kneeboards (updated 2025-11-14) - DCS User Files | https://www.digitalcombatsimulator.com/en/files/3345803/ | Checklists, speeds, engine settings; kneeboard formatting cross-check. | Community checklist / cross-check | Medium |

## Background Reference (real-world, not for sim procedure wording)

| Source | URL | Note |
|---|---|---|
| F4U Pilot's Manual (VMFA-251 mirror) | https://www.vmfa251.org/pdffiles/Corsair%20Manual.pdf | Real-world WWII Navy Corsair manual (application/pdf, verified). Background only; this project documents sim use, not real-world aviation. |

## Gaps (why procedures remain source-located)

- The DCS-specific emergency step text (V5 checklist, kneeboards) is distributed as downloadable files, not viewable as text on the web pages, and the DCS User Files download requires a logged-in session. The exact steps could not be verified in this pass, so no procedure was upgraded to `paraphrased` (authoring unsourced steps is prohibited).
- No Chuck's Guide exists for the F4U-1D (verified: not present on chucksguides.com).
- Next step to upgrade: a contributor with the module extracts the in-game manual (Mods/Aircraft/F4U-1D/Doc) or the V5 checklist emergency pages, then each checklist row gets an exact locator.

## Conflict Policy

When sources conflict, prefer the in-game/official ED F4U-1D documentation, then developer statements, then tested DCS behavior, then high-quality community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
