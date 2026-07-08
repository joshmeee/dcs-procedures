---
module: f-5e
title: F-5E Tiger II Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-5E Tiger II Audit

## Audit Standard

- `source-checked`: every action/note/branch backed by exact source locators.
- `paraphrased`: authored wording exists and cites sources with locators, but exact-locator + DCS test not fully complete for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Official manual Engine Fire (p.259) + In-Flight Engine Failure (p.260) + Single-Engine flight (p.261); Chuck's Guide p.119-120 for keybinds/speeds. | DCS version test note. |
| Air Restart | paraphrased | Official manual Airstart envelope + procedure (p.261-262); Chuck's Guide relight (p.121-123). | DCS version test note. |
| Hydraulic Failure | paraphrased | Official manual Hydraulic Systems Failure (p.268): malfunction types, inop list, dual-failure eject. | Single source; community cross-check + test. |
| Landing Gear Emergency | paraphrased | Official manual Landing Gear Alternate Extension (p.99/265): D-handle, positive-G, doors-open note. | DCS test of lock-down behavior. |
| Ejection | paraphrased | Official manual eject criteria (fire p.259, dual hydraulic p.268); SIII S-3 seat. | Manual gives criteria not a switch sequence; DCS seat/keybind test. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Official DCS F-5E-3 Flight Manual | Primary emergency wording and limits | High |
| Chuck's Guide - DCS F-5E3 | DCS keybinds, cockpit flow, single-engine speeds | High as secondary |

## Known Conflicts

- None. Official manual and Chuck's Guide are consistent on the covered procedures.

## Required Before Export (source-checked / sim-tested)

1. Add DCS-version test notes for each procedure (relight envelope behavior, alternate gear lock-down, seat sequence).
2. Confirm current keybind defaults against the installed module.
3. Contributor review from experienced F-5E sim pilots.
