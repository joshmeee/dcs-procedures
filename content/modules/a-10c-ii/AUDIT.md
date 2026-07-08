---
module: a-10c-ii
title: A-10C II Tank Killer Audit
status: source-located
last_reviewed: 2026-07-08
---

# A-10C II Tank Killer Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers to source-checked |
|---|---|---|---|
| Engine Fire | source-checked | Pre-existing; promoted from research handoff (left unchanged this pass). | Owner-held: exact locators + sim test. |
| Manual Reversion | paraphrased | Chuck's A-10C Guide (MRFCS) + ED A-10C II manual; jettison/gear/AUX/emergency-brake sequence grounded; approach speeds community-sourced. | Exact ED manual page locators (PDF too large to fetch); DCS test of approach speeds. |
| Landing Gear Emergency | paraphrased | ED A-10C II manual + Chuck's Guide; signal-lights/left-hydraulic/AUX-extension sequence grounded. | Exact page locators; gear-limit speed confirmation + DCS test. |
| Hydraulic Failure | paraphrased | Chuck's A-10C Guide hydraulics/MRFCS + ED manual; per-system service loss described generally. | Exact per-system service list + locators + DCS test. |
| Single Engine Landing | paraphrased | Chuck's A-10C Guide engine handling/landing + ED manual; single-engine technique general. | Exact approach speeds + locators + DCS test. |

## Source Coverage

- Chuck's Guide - DCS A-10C: verified page; secondary; covers engine fire, relight, MRFCS, hydraulics, landing.
- DCS A-10C II Tank Killer Flight Manual (ED): primary; vetted source lead; PDF exceeds automated fetch size, so content not independently fetch-verified this pass.

## Known Conflicts

- None recorded. Manual-reversion approach airspeeds are community sim-use values, not manual-confirmed.

## Blocked Sources

- 25th VFS A-10C Emergency Procedures PDF (krauselabs) - TLS/SSL error. Studylib mirror - HTTP 429. Used only as background cross-check, not cited.

## Required Before source-checked

1. Exact ED A-10C II manual page locators for each checklist row (needs a direct manual read; PDF is over the automated fetch limit).
2. In-sim testing of manual-reversion approach speeds, gear-limit speed, and per-side hydraulic service loss.
3. Contributor review.
