---
module: mig-29a
title: MiG-29A / MiG-29 family Audit
status: source-located
last_reviewed: 2026-07-07
---

# MiG-29A / MiG-29 family Audit

## Audit Standard

- `source-checked`: every action/branch supported by exact primary-source locators.
- `paraphrased`: authored wording cites a verified DCS-specific source; coverage not yet strong enough for export.
- `source-located`: topic/source candidates found; operational detail not ready.

## Procedure Matrix

| Procedure | Status | Basis | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist MiG-29S cards: single-engine fire (affected throttle OFF, extinguisher, 200+ kt, eject/land on good engine) + dual flameout (250 kt windmill, restart, eject ~10,000 ft, squawk 7700). | No extractable primary-source switchology; needs sim-test. |
| Ejection | paraphrased | FLIGHT Checklist MiG-29S Ejection card (K-36DM zero-zero, both handles, into wind, eject immediately uncontrolled <6,000 ft). | K-36DM modeled envelope needs sim-test. |
| Flight Control Damage | source-located | No verified standalone source; hydraulic-failure control-degradation guidance exists but combat control damage is not covered. | GAP: needs ED manual locator or sim-test. |
| Landing Gear Emergency | source-located | No verified source with a dedicated gear-emergency sequence. | GAP: needs ED manual locator for emergency/alternate extension. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-29S Emergency | Paraphrase basis for engine-fire + ejection | Medium |
| ED DCS MiG-29 Flight Manual (official) | Primary switchology (existence verified only; not extracted) | Existence verified |

## Blockers

- Official ED MiG-29/MiG-29A manual PDFs are oversized/image-based; no PDF-render/OCR available this pass, so exact primary-source locators could not be captured.
- No verified source for flight-control-damage or landing-gear emergency procedures.

## Required Before Export

1. Capture exact ED-manual locators for each checklist row.
2. Sim-test each procedure in the current DCS build; record version + observed result.
3. Source or sim-test the flight-control-damage and landing-gear emergency procedures.
