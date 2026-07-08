---
module: mig-29-fc
title: MiG-29 FC Audit
status: source-located
last_reviewed: 2026-07-07
---

# MiG-29 FC Audit

## Audit Standard

- `source-checked`: every action/branch supported by exact primary-source locators.
- `paraphrased`: authored wording cites a verified DCS-specific source; coverage not yet strong enough for export.
- `source-located`: topic/source candidates found; operational detail not ready.

## FC Overlap

Flaming Cliffs MiG-29 with simplified systems. Emergency procedures are shared with the wider DCS MiG-29 family and are paraphrased from FLIGHT Checklist's MiG-29S emergency page. No FC-unique verified source was needed or found for these items.

## Procedure Matrix

| Procedure | Status | Basis | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist MiG-29S single-engine fire + dual flameout cards. | Primary-source switchology not extracted; FC simplifications need sim-test. |
| Ejection | paraphrased | FLIGHT Checklist MiG-29S Ejection card (K-36DM zero-zero, eject <6,000 ft uncontrolled). | K-36DM modeled envelope needs sim-test. |
| Flight Control Damage | source-located | No verified standalone source. | GAP: needs ED manual locator or sim-test. |
| Landing Gear Emergency | source-located | No verified source with a dedicated gear-emergency sequence. | GAP: needs ED manual locator for emergency/alternate extension. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-29S Emergency | Paraphrase basis for engine-fire + ejection | Medium |
| ED DCS MiG-29 Flight Manual (official) | Primary switchology (existence verified only; not extracted) | Existence verified |

## Blockers

- Official ED MiG-29 manual PDFs are oversized/image-based; no OCR available this pass.
- No verified source for flight-control-damage or landing-gear emergency procedures.

## Required Before Export

1. Capture exact ED-manual locators for each checklist row.
2. Sim-test each procedure in the current DCS build; record version + observed result.
3. Confirm FC simplifications against full-fidelity procedure assumptions.
