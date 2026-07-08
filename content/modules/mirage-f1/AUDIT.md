---
module: mirage-f1
title: Mirage F1 Audit
status: source-located
last_reviewed: 2026-07-07
---

# Mirage F1 Audit

## Audit Standard

- `source-checked`: every action/branch supported by exact primary-source locators.
- `paraphrased`: authored wording cites a verified DCS-specific source; coverage not yet strong enough for export.
- `source-located`: topic/source candidates found; operational detail not ready.

## Procedure Matrix

| Procedure | Status | Basis | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist Engine Fire card (throttle idle, close LP fuel cock/coupe-feu, extinguisher, pumps off, glide, eject). | No extractable primary-source switchology; needs sim-test. |
| Air Restart | paraphrased | FLIGHT Checklist Flameout card (zoom, best glide, throttle idle, ignition/airstart relight, hydraulics/RAT, eject at min altitude). | Relight envelope needs primary-source/sim-test confirmation. |
| Ejection | paraphrased | FLIGHT Checklist Ejection card (slow/descend, posture head-back/feet-on-rests, pull handle, hold firm, steer clear, prep releases). | Seat envelope needs sim-test. |
| Hydraulic Failure | paraphrased | FLIGHT Checklist Hydraulic Failure card (identify system, reduce speed, standby/emergency hydraulics, emergency gear, no high-G, straight-in). | Per-system control loss + extension mechanism need confirmation. |
| Landing Gear Emergency | source-located | Emergency gear extension appears only inside the Hydraulic Failure card; no standalone sourced procedure. | GAP: needs ED manual locator for standalone alternate/gravity extension. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist Mirage F1CE Emergency | Paraphrase basis for 4 procedures | Medium |
| Chuck's Guide DCS Mirage F1 | Topic/systems context only (image-based, steps not extracted) | Low-Medium |

## Blockers

- Official ED Mirage F1CE manual PDF mirror refused connection; Chuck's Guide is image-based; no PDF-render/OCR available this pass, so exact primary-source locators could not be captured.
- No verified standalone landing-gear emergency source.

## Required Before Export

1. Capture exact ED-manual locators for each checklist row.
2. Sim-test each procedure in the current DCS build; record version + observed result.
3. Source or sim-test the standalone landing-gear emergency (gravity/alternate extension).
