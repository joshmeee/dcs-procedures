---
module: ch-47f
title: CH-47F Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# CH-47F Audit

For DCS/simulation use only. Not for real-world aviation.

The DCS CH-47F is an official Eagle Dynamics module (Early Access). An official ED Early Access Guide exists but its emergency-procedure body text was not machine-extractable this pass; FLIGHT Checklist CH-47F provided the readable sim-use sequences used for paraphrasing.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Failure / Autorotation | paraphrased | Paraphrased from FLIGHT Checklist "Single Engine Failure" and "Dual Engine Failure (Autorotation)" (hold Nr, ENG COND GND/STOP, autorotate, flare, aft gear first). | Confirm lever detents and speeds vs ED Early Access Guide + DCS test. |
| Fire | paraphrased | Paraphrased from FLIGHT Checklist "Engine Fire" (ENG COND STOP, FIRE PULL, extinguisher, confirm out, land, brief). | Confirm fire-handle/extinguisher names vs ED guide + DCS test. |
| Hydraulic / SAS Failure | paraphrased | Paraphrased from FLIGHT Checklist "Hydraulic Failure" (identify system, PTU backup, check controls, monitor AFCS/SAS, reduce speed). | Confirm PTU/AFCS names vs ED guide + DCS test. |
| Tail Rotor / Control Failure | paraphrased | Paraphrased from FLIGHT Checklist "Overtorque / Drive System" and "Forced Landing". Noted tandem-rotor has no tail rotor. | Confirm torque limits vs ED guide + DCS test; page is drive/control failure, not tail rotor. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist - CH-47F Chinook Emergency page | Primary paraphrase source (sim-use sequences) | Medium; community checklist, cross-check reliability. |
| ED CH-47F Early Access Guide (official) | Authoritative confirmation; exact locators to be added | High for authority; body text unread this pass. |
| ED CH-47F Simple/Quick Checklist user files | Cross-check | Low-Medium; download-gated, listings verified. |

## Known Conflicts

None recorded. FLIGHT Checklist numeric values (torque <100%, speeds) are treated as sim-use figures pending confirmation against the ED Early Access Guide.

## Required Before Further Promotion

1. Extract exact emergency-procedure locators from the official ED Early Access Guide PDF (not machine-readable this pass) and attach them to each checklist row.
2. Fly/test each procedure in the current DCS CH-47F and record results.
3. Confirm ENG COND lever logic, PTU/AFCS behavior, and torque limits against the official guide.
