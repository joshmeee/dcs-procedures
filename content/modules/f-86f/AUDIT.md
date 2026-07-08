---
module: f-86f
title: F-86F Sabre Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-86F Sabre Audit

## Audit Standard

- `source-checked`: every action/note/branch backed by exact source locators.
- `paraphrased`: authored wording cites sources with locators, but exact-locator + DCS test not fully complete for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Chuck's Guide: Fire Detection & Emergency (p.81-82), Compressor Stall (p.79), Relight (p.80). | Official ED manual cross-check; DCS test. |
| Air Restart | paraphrased | Chuck's Guide Engine Relight (Air Start) 8-step procedure (p.80) with switch names/keybinds. | Official manual airspeed-band confirmation; DCS test. |
| Hydraulic Failure | paraphrased | Chuck's Guide Flight Control Switch booster hydraulics NORMAL/ALTERNATE/RESET (p.37, p.55-56). | Exact failure indications need official-manual/DCS confirmation. |
| Landing Gear Emergency | paraphrased | Chuck's Guide Emergency Landing Gear Deployment 5-step (p.99), <175 kt limit. | Official manual cross-check; DCS lock-down test. |
| Ejection | paraphrased | Eject criteria from fire procedure (p.81-82) + early-seat ground-level caveat (p.99). | Criteria only, no seat sequence; DCS seat/keybind test. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide - DCS F-86F Sabre | Primary paraphrase source for all procedures | High as secondary |

## Known Conflicts

- None found within Chuck's Guide.

## Required Before Export (source-checked / sim-tested)

1. Locate an official ED F-86F manual for primary cross-check of fire-light logic and hydraulic failure indications.
2. Add DCS-version test notes (relight, alternate hydraulic handling, emergency gear lock-down, seat sequence).
3. Contributor review from experienced F-86F sim pilots.
