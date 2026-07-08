---
module: f-15e
title: F-15E Strike Eagle Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-15E Strike Eagle Audit

Records what is actually confirmed, what is only paraphrased from a single community source,
and what remains blocked. Status ceiling for this pass is `paraphrased` (no `source-checked`
or `sim-tested`).

## Audit Standard

- `source-checked`: every action/note/branch is supported by exact primary-source locators. (Not reached for any F-15E procedure.)
- `paraphrased`: authored wording exists and cites a verified source, but coverage is not strong enough for export.
- `source-located`: topic and source candidates found; no readable procedure source confirmed yet.

## Procedure Matrix

| Procedure | Status | Coverage | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist F-15E "Engine Fire - Single Engine" verified and paraphrased (throttle OFF, engine master OFF, fire warning, ~200 kt, land ASAP). Chuck's 1.8 confirms fire detection/suppression is modeled. | Fire-handle vs. pushbutton wording, extinguisher-discharge requirement, and min-safe airspeed unconfirmed against the official manual / in-sim. |
| Air Restart | paraphrased | FLIGHT Checklist F-15E "Dual Engine Flameout" + "JFS Failure - No Start" verified and paraphrased (~250 kt windmill, throttle IDLE, JFS assist, cross-bleed, ~10k ft ejection floor). Chuck's 1.7 confirms JFS-assisted relight is modeled. | Exact relight airspeed band, altitude ceiling, and cross-bleed steps unconfirmed. |
| Hydraulic Failure | paraphrased | FLIGHT Checklist F-15E "Hydraulic Failure" verified and paraphrased (check systems, reduce maneuvering, CAS degradation, CAS off + manual reversion on dual failure, ~250 kt, straight-in). | Per-system consequences (PC1 vs PC2 vs Utility A/B) and CAS-off trigger unconfirmed against the official manual. |
| Electrical Failure | source-located | No readable F-15E electrical-failure procedure found. Leads only: L/R GEN cautions; Emergency Generator switch FWD/MIDDLE/AFT (AUTO/MANUAL/ISOLATE). | Not covered by FLIGHT Checklist or Chuck's ToC. Needs official-manual pages or in-sim test before any step is paraphrased. |
| Landing Gear / Brake Abnormal | source-located | No readable F-15E gear/brake procedure found. Leads only: Emergency Landing Gear handle (reset by rotating ~45 deg CW + push fwd); NOSE/LEFT/RIGHT + UNSAFE position lights. | Not covered by FLIGHT Checklist or Chuck's ToC. Needs official-manual pages or in-sim test before any step is paraphrased. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist - DCS F-15E Emergency | Primary paraphrase source (verified content) | Medium. Community app; covers engine/flameout/JFS/hydraulic only. |
| Eagle Dynamics DCS F-15E Flight Manual (official) | Authoritative primary source | High as authority; internal pages not read this pass (139 MB PDF). Located, not paraphrased. |
| Chuck's Guide DCS F-15E | Secondary systems context | Low-Medium. ToC confirms engine relight + fire sections; PDF bodies not read. |

## Blocked / Dead This Pass

- ED Forums F-15E engine-start thread: HTTP 403 (blocked). Not cited.
- Hoggit wiki F-15E page: HTTP 404 (does not exist). Not cited.
- DCS F-15E product page: returned an empty shell. Not cited.
- Scribd manual re-uploads: copyright-risk, unverifiable host. Not cited.

## Required Before Further Promotion

1. Read the official DCS F-15E Flight Manual abnormal/emergency section and attach exact page locators to each paraphrased row.
2. Source and verify electrical-failure and gear/brake procedures before promoting them off `source-located`.
3. Fly/test each procedure in the current DCS F-15E build (RAZBAM support ended Apr 2024 - verify no regressions) and add `sim-tested` notes.
4. Confirm PC1/PC2/Utility A/B per-system consequences and CAS-off/manual-reversion triggers.
