---
module: av-8b
title: AV-8B Night Attack V/STOL Audit
status: source-located
last_reviewed: 2026-07-08
---

# AV-8B Night Attack V/STOL Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers to source-checked |
|---|---|---|---|
| Air Restart | paraphrased | Chuck's AV-8B Guide (Part 17 Emergencies + engine start/limits); airstart via engine-start sequence, fuel-control selection, JPT 545 C limit grounded. | Exact airstart envelope + step order; locators; DCS test. |
| Engine Fire / Failure | paraphrased | Chuck's AV-8B Guide Part 17 + engine limits (OT/JPT). | Fire-warning switchology and shutdown steps unconfirmed; locators + DCS test. |
| Hydraulic Failure | source-located | Part 17 Emergencies confirmed to exist but its hydraulic sub-section was not read/verified this pass. | Verified read of the AV-8B hydraulic-failure procedure. |
| V/STOL Abnormal | source-located | Nozzle/flap limits known, but no verified V/STOL-abnormal procedure read this pass. | Verified read of nozzle/transition abnormal handling. |
| Ejection | source-located | No verified AV-8B-specific ejection procedure read this pass. | Verified read of the ejection procedure. |

## Source Coverage

- Chuck's Guide - DCS AV-8B: verified page; secondary; dedicated Part 17 Emergencies section confirmed.
- Leads not yet fetch-verified: full Chuck AV-8B PDF (~4 MB, over fetch limit), RAZBAM Steam pocket guide.

## Known Conflicts

- None recorded.

## Required Before source-checked

1. Read the Part 17 Emergencies sub-sections (via the full PDF or in-module manual) and add exact locators for airstart, fire, hydraulic, V/STOL, and ejection.
2. Source Hydraulic Failure, V/STOL Abnormal, and Ejection before upgrading them past source-located.
3. In-sim testing of the airstart envelope, JPT limit behavior, and nozzle-related handling.
