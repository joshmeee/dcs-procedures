---
module: mig-21bis
title: MiG-21bis Audit
status: source-located
last_reviewed: 2026-07-07
---

# MiG-21bis Audit

## Audit Standard

- `source-checked`: every action and branch supported by exact primary-source locators.
- `paraphrased`: authored wording cites a verified DCS-specific source; coverage not yet strong enough for export.
- `source-located`: topic/source candidates found; operational detail not ready.

## Procedure Matrix

| Procedure | Status | Basis | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist Engine Fire card (throttle off, fuel shutoff, extinguisher, eject, squawk 7700). | No extractable primary-source switchology; needs sim-test. |
| Air Restart | paraphrased | FLIGHT Checklist Flameout card (400-500 km/h band, zoom, throttle OFF/IDLE, start system, eject ~3,000 m). | Relight envelope needs primary-source/sim-test confirmation. |
| Ejection | paraphrased | FLIGHT Checklist Ejection card (KM-1, ~100 m/200 km/h floor, into wind, eject immediately uncontrolled <2,000 m). | KM-1 modeled envelope needs sim-test. |
| Hydraulic Failure | paraphrased | FLIGHT Checklist Hydraulic Failure card (check both systems, reduced control, <=500 km/h, straight-in). | Single vs. dual behavior + manual reversion authority need confirmation. |
| Landing Gear Emergency | source-located | No verified source with a dedicated gear-emergency sequence. | GAP: needs ED manual locator for emergency/alternate extension. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-21bis Emergency | Paraphrase basis for 4 procedures | Medium |
| Chuck's Guide DCS MiG-21bis | Topic/systems context only (image-based, steps not extracted) | Low-Medium |

## Blockers

- Chuck's Guide and any ED manual PDF are image-based; no OCR/PDF-render available this pass, so exact primary-source locators could not be captured.
- No verified source for the landing-gear emergency procedure.

## Required Before Export

1. Capture exact ED-manual locators for each checklist row.
2. Sim-test each procedure in the current DCS build; record version + observed result.
3. Source or sim-test the landing-gear emergency procedure before authoring steps.
