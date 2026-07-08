---
module: mb-339
title: MB-339 Audit
status: source-located
last_reviewed: 2026-07-07
---

# MB-339 Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | source-located | Official manual and the Sydy DCS checklist are confirmed to cover engine emergencies, but no step text was machine-readable this pass. | Read the official manual emergency chapter (or Sydy emergency pages) for exact steps. |
| Air Restart | source-located | Same as above; relight is part of the module's emergency set. | Same as above. |
| Ejection | source-located | Martin-Baker seat modeled; ejection is keybind + safety-pin per MSFS manual, but no DCS eject-envelope steps read. | Read the official manual eject section. |
| Landing Gear Emergency | source-located | Module models hydraulics and an emergency brake; emergency gear extension likely documented in the manual. | Read the official manual gear-emergency section. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Official DCS: MB-339 manual (IndiaFoxtEcho) | Primary authority (located, not fetched) | Verified module; emergency text not obtained. |
| Sydy DCS MB-339 Quick Checklist (freeware) | DCS-specific cross-check (located) | Verified listing incl. emergency pages; steps not read. |
| Open Flight School MB-339 checklist | Normal ops only | Verified; no emergency content. |

## Known Conflicts

- None recorded. No step-level content was authored, so no conflicts to resolve yet.

## Why No Procedures Were Promoted

Per the no-fabrication rule, MB-339 emergency steps were not paraphrased because no verified source with readable emergency step text was obtained. The MB-339 is not on Chuck's Guides or FLIGHT Checklist (unlike the other five modules), so the standard readable sim-use sequences do not exist for it.

## Blockers / Required Before Export

1. Obtain a machine-readable copy of the official DCS: MB-339 manual emergency chapter, or read the Sydy checklist emergency pages, and author paraphrased steps with exact locators.
2. Add cockpit locators for fire handle, fuel shutoff, relight, emergency gear, and ejection.
3. Fly/test each procedure in current DCS and record version + observed values.
