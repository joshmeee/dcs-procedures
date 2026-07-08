---
module: f-5e-fc
title: F-5E FC Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# F-5E FC Audit

Records what is actually confirmed against a real source, what is only cross-checked, and what remains open. Status ceiling for this module is `paraphrased` (no procedure is `source-checked` or `sim-tested`).

## Procedure Matrix

| Procedure | Status | Coverage | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Primary: DCS F-5E-3 Flight Manual Ch.12 (engine fire p.259, in-flight engine failure p.260, single-engine flight p.261, airstart pp.261-263, engine stall p.265). Secondary: Chuck's Guide Part 9. Both agree; no fire extinguisher fitted. | Needs sim test of airstart envelope numbers on the current build. |
| Landing Gear Emergency | paraphrased | Primary: DCS F-5E-3 Flight Manual Ch.12 (retraction failure and alternate extension, p.265). Secondary: Chuck's Guide Part 3 cockpit controls. | Needs sim test of alternate-extension result (three green) in-module. |
| Flight Control Damage | paraphrased | Primary: DCS F-5E-3 Flight Manual Ch.12 (hydraulic systems failure p.268, CADC/pitot p.258, nozzle failure p.266). Secondary: Chuck's Guide Part 7 (aileron limiter). Dual hydraulic loss = eject. | FC simplified model may not simulate all degraded-control nuances; surface-damage handling is general airmanship until sim-tested. |
| Ejection | paraphrased | Primary: DCS F-5E-3 Flight Manual eject triggers (pp.259, 266, 268) and "Eject (3 times)" key command. Secondary: Chuck's Guide Part 3 (ejection seat handle, SIII S-3). Scoped to sourced decision triggers only. | Manual gives triggers, not ejection technique/envelope; zero-zero capability unconfirmed. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS F-5E-3 Flight Manual (ED/Belsimtek) | Primary emergency-procedure source; dedicated Ch.12 covers all four assigned procedures | High |
| Chuck's Guide - DCS F-5E Tiger II | Secondary cross-check for engine emergencies and cockpit control locations | High |

## Known Conflicts

- Relight ignition timing: Chuck's cites ~25 s to ignition; official manual cites a 40 s window before re-pressing START. Resolved in favor of the manual's 40 s limit, with 25 s noted as the typical success case.

## Required Before Promotion Beyond Paraphrased

1. Fly each procedure in the current DCS F-5E build and record behavior (airstart envelope, alternate gear result, degraded-control handling).
2. Confirm exact page numbers against the installed manual version (page numbers here are from the ED English PDF, Ch.12).
3. Add DCS version-tested notes where the FC simplified model differs from the manual.
