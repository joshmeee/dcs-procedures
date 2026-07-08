---
module: l-39
title: L-39 Albatros Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# L-39 Albatros Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers |
|---|---|---|---|
| Air Restart / Relight | paraphrased | Chuck's Guide Part 7 Relight A/B (windmilling + APU), exact airspeeds/steps; FLIGHT Checklist cross-check (EGT ceiling) | Needs DCS test of RPM thresholds/timing |
| Engine Fire / Failure | paraphrased | Chuck's Guide Part 7 Fire Detection + Engine Fire, exact steps; FLIGHT Checklist cross-check | Needs DCS test of light/extinguisher behavior |
| Landing Gear Emergency | paraphrased | Chuck's Guide Part 3 Emergency Landing Gear Hydraulic Lever + interconnect/RAT; FLIGHT Checklist cross-check | Source conflict pneumatic vs. hydraulic; needs DCS test |
| Ejection | paraphrased | Chuck's Guide Part 3 seat handles / KL-39; FLIGHT Checklist pre-ejection sequence | Needs DCS test of handle/keybind |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros (PDF) | Primary DCS switchology | High for relight/fire; medium for gear (control-level only) |
| FLIGHT Checklist - L-39 Albatros emergency page | Independent cross-check | Cross-check (verified live 2026-07-07) |

## Known Conflicts

- Landing gear emergency extension: FLIGHT Checklist says pneumatic; Chuck's Guide documents an emergency hydraulic landing-gear lever plus interconnect/RAT. Chuck's followed as primary; unresolved pending DCS test.

## Required Before Further Promotion

1. Fly/test each procedure in current DCS L-39 and record version + observed behavior.
2. Resolve the pneumatic/hydraulic emergency-gear conflict against the installed module.
3. Contributor review by an experienced L-39 sim pilot.
