---
module: ajs-37
title: AJS-37 Viggen Audit
status: source-located
last_reviewed: 2026-07-08
---

# AJS-37 Viggen Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers to source-checked |
|---|---|---|---|
| Air Restart | paraphrased | Chuck's AJS-37 Guide flameout/air-restart; step sequence (idle, descend, ATERSTART, manual fuel regulator, normal-start fallback, eject) grounded. | Exact altitude/timing values; manual locators; DCS test. |
| Engine Fire / Failure | paraphrased | Chuck's AJS-37 Guide compressor-stall + flameout/air-restart. | Fire-warning switchology and shutdown steps unconfirmed; locators + DCS test. |
| Hydraulic Failure | source-located | No verified source covering AJS-37 hydraulic emergency located this pass. | Needs a verified source (developer manual) covering the topic. |
| Ejection | source-located | No verified AJS-37-specific ejection source located this pass. | Needs a verified source. |
| Landing Gear Emergency | source-located | No verified AJS-37-specific gear-emergency source located this pass. | Needs a verified source (developer manual). |

## Source Coverage

- Chuck's Guide - DCS AJS-37 Viggen: verified page; secondary; covers engine flameout/air restart and compressor stall.
- Leads not yet fetch-verified: viggentools.se manual PDF, beyondreality operator checklist, Hoggit wiki.

## Known Conflicts

- None recorded. Air-restart altitude figures (12 km / 9 km) are community sim-use values.

## Required Before source-checked

1. Fetch-verify the developer manual (viggentools.se or in-module Doc folder) and add exact locators.
2. Source Hydraulic Failure, Ejection, and Landing Gear Emergency from the developer manual before upgrading them past source-located.
3. In-sim testing of the air-restart envelope and compressor-stall recovery.
