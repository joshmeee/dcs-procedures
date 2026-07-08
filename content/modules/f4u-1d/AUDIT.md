---
module: f4u-1d
title: F4U-1D Corsair Audit
status: source-located
last_reviewed: 2026-07-07
---

# F4U-1D Corsair Audit

## Audit Standard

- `source-checked`: every action/note/branch backed by exact source locators.
- `paraphrased`: authored wording cites sources with locators, but exact-locator + DCS test not fully complete for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Overheat and Power Loss | source-located | Verified sources exist (V5 checklist / kneeboards / in-game manual) covering Corsair engine handling. | Step text is download-gated; not web-verifiable this pass. |
| Engine Failure Forced Landing | source-located | V5 checklist advertises 17 emergency procedures based on the real Navy F4U-1D manual. | Download-gated; needs contributor extraction + locators. |
| Cooling Management | source-located | Corsair R-2800 cowl-flap / oil-cooler management is covered in kneeboards/checklists. | Download-gated; needs contributor extraction. |
| Spin Recovery | source-located | Not confirmed in any web-viewable source this pass. | Needs a verified F4U-1D source with recovery steps. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS: F4U-1D official product page + in-game manual | Primary (procedure text is in-game, not on web) | Medium |
| V5 Procedural Checklist & Emergency procedures (DCS User Files) | DCS-specific cross-check, Navy-manual based | Medium (download-gated) |
| F4U-1D Kneeboards (DCS User Files) | Formatting / speeds cross-check | Medium (download-gated) |
| VMFA-251 real-world Corsair manual | Background only (real-world) | N/A for sim wording |

## Known Conflicts

- None recorded.

## Why nothing was upgraded to paraphrased

- Every candidate emergency source distributes its step text as a downloadable file (session-gated) rather than web-viewable text. The exact steps could not be verified without downloading, so no procedure was authored - authoring unsourced steps is prohibited.

## Required Before Export

1. Contributor extracts the in-game F4U-1D manual (Mods/Aircraft/F4U-1D/Doc) or the V5 checklist emergency pages.
2. Give each checklist row an exact locator (page/section).
3. DCS-version test notes; contributor review from experienced Corsair sim pilots.
