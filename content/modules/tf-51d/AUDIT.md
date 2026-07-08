---
module: tf-51d
title: TF-51D Audit
status: source-located
last_reviewed: 2026-07-07
---

# TF-51D Audit

The TF-51D shares the P-51D airframe, Merlin engine, and systems; P-51D sources are used directly.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Failure Forced Landing | paraphrased | Official P-51D manual "Landing Emergencies" (forced landing over doubtful terrain, belly landing, night); Chuck Part 6 Landing. DCS Mustang power loss usually fuel-related. | Best-glide airspeed not transcribed from manual text; no sim test. |
| Engine Overheat and Power Loss | paraphrased | Hands-on cooling; manual/auto radiators; reduce power/increase speed to cool (Chuck Part 7; Hoggit wiki). | Hard coolant/oil temp limits not cited (only unverified forum source); no sim test. |
| Cooling Management | paraphrased | Active radiator management required; power within limits; starter care (Chuck Part 7-8; Hoggit wiki). | Temperature targets not cited; no sim test. |
| Spin Recovery | source-located | No dedicated spin-recovery section found in Chuck's P-51D guide TOC; not verified in the official manual via fetch. | Needs a verified source; standard PARE/anti-spin steps not yet source-anchored. |

## Verified Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's P-51D Guide | DCS engine/landing context | High (TOC verified); image-based step text. |
| ED P-51D Flight Manual | Official primary (Landing Emergencies) | Resolves; text not fetch-extractable. |
| Hoggit P-51D Wiki | Engine-management cross-check | Verified readable. |

## Known Conflicts / Data-Integrity Notes

- None.

## Open Review Tasks

- Transcribe best-glide airspeed and coolant/oil temperature limits from a text copy of the P-51D manual.
- Find a verified source for Mustang spin recovery, then upgrade spin-recovery.md.
- Add cockpit locator visuals for radiator controls and fuel selector.
