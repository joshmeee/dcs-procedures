---
module: fa-18c
title: F/A-18C Procedure Audit
status: source-located
retrieved: 2026-07-07
---

# F/A-18C Procedure Audit

This audit records what is actually confirmed, what is only cross-checked, and what remains blocked.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites sources, but source coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.
- `needs-source`: no adequate source yet.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire - Single Engine | paraphrased | Public sim-use procedure sequence located and paraphrased; fire detection/suppression is a Hornet systems topic in secondary guides. | Needs exact locators, DCS version test, and contributor review. |
| Dual Engine Flameout | paraphrased | Public sim-use sequence includes airspeed, altitude, restart, APU fallback, and abandon criteria. | Needs exact locators, DCS version test, and contributor review. |
| Ejection / Abandon Aircraft | paraphrased | Public sim-use sequence includes posture, handle pull, zero-zero note, and optional distress communication. | Needs exact locators, DCS version test, and contributor review. |
| Hydraulic Failure | paraphrased | Public sim-use sequence distinguishes HYD 1, HYD 2, dual failure, speed reduction, and landing urgency. | Needs exact locators, DCS version test, and contributor review. |
| Stores Jettison | paraphrased | Public sim-use sequence and cockpit-control reference identify arm state, station selection, emergency jettison, release confirmation, and safe state. | Needs exact locators, DCS version test, and contributor review. |
| Bolter / Wave-Off | paraphrased | Public sim-use sequence includes power, pitch, gear/flaps, pattern altitude, and downwind re-entry. | Needs exact locators, DCS version test, and contributor review. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| ED F/A-18C Early Access Guide | Official module/cockpit context | Medium for systems terminology; low for emergency procedures. |
| DCS User Files F/A-18C Kneeboard Suite | Kneeboard and recovery/stores cross-check | Medium for formatting and normal/combat context. |
| Chuck's F/A-18C Guide | Systems explanation; emergency sections located (Fire Detection & Suppression System, Engine Relight Procedure, Selective Ordnance Jettison) | Medium as secondary; section locators added 2026-07-07, exact page numbers still pending. |
| FLIGHT Checklist emergency page | Topic discovery and sequence cross-check | Low-to-medium; not used as final source text. |
| NapaPilot81 Combat Fundamentals Guide | Emergency topic coverage and training concepts | Low-to-medium; license unclear, use as cross-check only. |

## Required Before Export

1. Add exact source locators for each quick-checklist row.
2. Fly/test each procedure in current DCS F/A-18C.
3. Add DCS version-tested notes where simulator behavior differs from the public sim-use checklist source.
4. Ask contributors to flag conflicts with other trusted sim sources.
5. Promote exact-locator procedures to `source-checked`, then tested procedures to `sim-tested`.
