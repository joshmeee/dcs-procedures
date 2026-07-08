---
module: m-2000c
title: M-2000C Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# M-2000C Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Chuck's Guide Part 7 sec. 1.11 (SEC/PC fire), sec. 1.10 (flameout) - exact steps | Single-source; needs DCS test + contributor review |
| Air Restart / Relight | paraphrased | Chuck's Guide Part 7 sec. 1.10 (windmilling relight), sec. 1.8-1.9 (SEC CALC/CARB) - exact steps | Single-source; needs DCS test of RPM gates/envelope |
| Hydraulic Failure | paraphrased | Chuck's Guide Part 3 hydraulic-system feeds/indicators - systems-level, no published step list | Single-source, inferred flow; needs DCS test |
| Landing Gear Emergency | paraphrased | Chuck's Guide Part 3 Emergency Landing Gear Lever + Hyd System 2 - control-level, no published step list | Single-source, inferred flow; needs DCS test |
| Ejection | paraphrased | Chuck's Guide Part 3 zero-zero seat + Part 7 sec. 1.11 eject branch | Single-source; handle/keybind test note needed |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide - DCS Mirage 2000C (PDF) | Primary DCS switchology (from RAZBAM manual) | High for engine fire/relight; medium for hydraulic/gear (no numbered steps) |
| FLIGHT Checklist M-2000C emergency page | Intended cross-check | BLOCKED - HTTP 404 at the expected slug (2026-07-07) |

## Blockers / Gaps

- FLIGHT Checklist has no reachable M-2000C emergency page; no second independent source cross-checked yet.
- Hydraulic-failure and landing-gear-emergency lack a published numbered procedure; current pages are paraphrased from control/systems descriptions.
- No DCS-version test notes yet; ceiling remains `paraphrased`.

## Required Before Further Promotion

1. Fly/test each procedure in current DCS M-2000C and record version + observed behavior.
2. Find a second independent source (dev manual excerpt or kneeboard) for the hydraulic/gear flows.
3. Contributor review by an experienced Mirage sim pilot.
