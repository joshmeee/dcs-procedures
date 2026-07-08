---
module: f-86f-fc
title: F-86F FC Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-86F FC Audit

## Audit Standard

- `source-checked`: every action/note/branch backed by exact source locators.
- `paraphrased`: authored wording cites sources with locators, but exact-locator + DCS test not fully complete for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Chuck's F-86F Guide fire/stall/relight (p.79-82), same airframe. | FC systems simplified; FC-module test note. |
| Flight Control Damage | paraphrased | Chuck's F-86F Guide Flight Control Switch booster hydraulics (p.37, p.55-56). | FC damage/boost modeling test note. |
| Landing Gear Emergency | paraphrased | Chuck's F-86F Guide Emergency Landing Gear Deployment (p.99), <175 kt. | FC gear-control mapping test note. |
| Ejection | paraphrased | Eject criteria from fire procedure (p.81-82) + early-seat caveat (p.99). | Criteria only; FC eject keybind/behavior test. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide - DCS F-86F Sabre | Same-airframe primary paraphrase source | High for content; Medium for FC switchology |

## Known Conflicts

- None found; the open item is FC-vs-full-fidelity systems modeling, not a source conflict.

## Required Before Export (source-checked / sim-tested)

1. Test each procedure in the FC F-86F to confirm which switch-level steps are modeled vs. simplified.
2. Locate an official ED F-86F manual for primary cross-check.
3. Contributor review from FC F-86F sim pilots.
