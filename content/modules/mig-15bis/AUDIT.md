---
module: mig-15bis
title: MiG-15bis Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-15bis Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Verified FLIGHT sequences: fire (throttle off, fuel cocks closed, eject if persists) and flameout (glide 340-380, relight, land/eject). Chuck's fire cross-check. | Exact switchology + ejection floor need ED-manual locators. |
| Air Restart | paraphrased | Verified FLIGHT relight logic + Chuck's dedicated Engine Relight (Air Start) section. | Exact relight envelope/switchology need Chuck's/ED locators. |
| Ejection | paraphrased | Verified FLIGHT Bailout/Ejection sequence, ~200 m AGL floor. | Confirm modeled min altitude/attitude in DCS. |
| Hydraulic Failure | source-located | No verified MiG-15bis hydraulic-failure checklist found; FLIGHT lists Electrical Failure, not hydraulic. | Needs a real source before any paraphrase. |
| Landing Gear Emergency | source-located | FLIGHT Forced Landing has a gear-down/3-green check but no emergency-extension procedure. | Needs a source for pneumatic/emergency gear extension. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-15bis Emergency | Primary sim-use sequences (readable) | High for sequence shape; medium for exact values. |
| Chuck's Guide DCS MiG-15bis | Secondary fire/relight cross-check | Medium; procedure text in page images, topics verified. |
| DCS User File 3312198 (DNR license) | Coverage comparison only | Low; do not import text. |

## Known Conflicts

- None material. FLIGHT (Electrical Failure card) and the module's hydraulic system are not the same failure; hydraulic-failure remains unsupported.

## Blockers / Required Before Export

1. Find a real source for MiG-15bis hydraulic failure and emergency gear extension.
2. Read Chuck's fire/relight sections offline for exact switch positions.
3. Fly/test each paraphrased procedure and record DCS version + observed values.
