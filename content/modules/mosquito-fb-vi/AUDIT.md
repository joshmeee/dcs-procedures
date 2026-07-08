---
module: mosquito-fb-vi
title: Mosquito FB VI Audit
status: source-located
last_reviewed: 2026-07-07
---

# Mosquito FB VI Audit

## Audit Standard

- `source-checked`: every action/branch supported by exact primary-source locators.
- `paraphrased`: authored wording cites a verified DCS-specific source; coverage not yet strong enough for export.
- `source-located`: topic/source candidates found; operational detail not ready.

## Procedure Matrix

| Procedure | Status | Basis | Blockers |
|---|---|---|---|
| Engine Failure / Forced Landing | source-located | Official ED manual + Chuck's Guide confirmed to cover this; feathering = full coarse pitch (general fact). | GAP: exact forced-landing/single-engine speeds + feathering sequence not extractable (image PDFs; forums 403). |
| Engine Overheat and Power Loss | source-located | Official ED manual + Chuck's Guide cover engine limits/coolant. | GAP: exact temperature limits and power-reduction steps not extractable. |
| Cooling Management | source-located | Coolant = thermostat + pilot radiator flap (general fact); ED manual + Chuck's cover the system. | GAP: exact flap positions/temperature targets not extractable. |
| Spin Recovery | source-located | Chuck's "Part 13 - Emergency Procedures" confirmed to exist. | GAP: no extractable stall/spin recovery inputs; asymmetric departure case unsourced. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| ED DCS DH Mosquito FB VI Flight Manual (official) | Primary switchology/limits | Existence verified; content not extracted (scanned PDF) |
| Chuck's Guide DH.98 Mosquito | Topic/systems context | Existence + topic coverage verified; steps not extracted (image-based) |

## Blockers

- No PDF renderer/OCR available this pass (poppler unavailable); official Mosquito manual and Chuck's Guide are both image/scanned, so no primary-source procedure text could be captured.
- ED forum threads returned 403 to automated fetch.
- Net result: sources are verified to EXIST and to COVER these topics, but exact steps could not be responsibly paraphrased. No procedure was upgraded rather than risk fabricating numbers.

## Required Before Export

1. OCR or manually transcribe the ED Mosquito manual emergency/engine sections to capture exact locators.
2. Sim-test forced landing, feathering, cooling, and spin recovery in the current DCS build; record version + observed values.
3. Only then upgrade procedures to `paraphrased`, then `source-checked`.
