---
module: mig-19p
title: MiG-19P Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-19P Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Verified FLIGHT sequences: single-engine fire (affected throttle off, extinguisher, ~350 km/h, land/eject) and dual failure (glide ~400, restart one at a time, eject below ~2,000 m). | Exact switchology + floors need official-manual locators. |
| Air Restart | paraphrased | Verified FLIGHT restart-one-at-a-time logic + Chuck's In-Air Engine Restart section. | Exact relight envelope/switchology need Chuck's/manual locators. |
| Ejection | paraphrased | Verified FLIGHT sequence: ~150 m level min, eject if uncontrolled below ~2,000 m. | Confirm modeled min altitude/attitude in DCS. |
| Hydraulic Failure | paraphrased | Verified FLIGHT sequence: manual-reversion heavy controls, ~400 km/h max, straight-in landing. | Confirm reverting axes and speed against manual. |
| Landing Gear Emergency | source-located | No verified emergency gear-extension source found; FLIGHT MiG-19P page does not cover it. | Needs official-manual emergency-gear-extension procedure. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-19P Emergency | Primary sim-use sequences (readable) | High for sequence shape; medium for exact values. |
| Chuck's Guide DCS MiG-19P | Secondary engine-restart/systems cross-check | Medium; procedure text in page images, topics verified. |
| Official DCS: MiG-19P manual | Located authority (not fetched) | Medium; add exact locators once read. |

## Known Conflicts

- None recorded. FLIGHT and Chuck's agree at the concept level; exact numbers not yet reconciled to the official manual.

## Blockers / Required Before Export

1. Read the official DCS: MiG-19P manual emergency chapter and add exact page locators per checklist row (incl. gear emergency extension).
2. Read Chuck's In-Air Engine Restart section offline for exact switch positions.
3. Fly/test each paraphrased procedure and record DCS version + observed values.
