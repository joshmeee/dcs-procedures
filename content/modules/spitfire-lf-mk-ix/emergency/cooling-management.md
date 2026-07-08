---
module: spitfire-lf-mk-ix
title: Cooling Management
category: Emergency
status: source-located
severity: high
source_level: single
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Cooling Management

> For DCS/simulation use only. Not for real-world aviation.

## Status

- Status: `source-located` (not upgraded to `paraphrased`).
- Reason: the FLIGHT Checklist Spitfire page has no dedicated cooling/overheat card, and Chuck's Guide's "Engine Operation & Limits" coolant-flap/temperature step wording could not be fetch-verified (PDF exceeds the WebFetch limit). Per the no-fabrication rule, no Spitfire-specific coolant-flap numbers are recorded here. The reactive overheat path is covered in [engine overheat and power loss](./engine-overheat-and-power-loss.md), where the cooling steps are drawn from the family-level shared warbird flow.

## Located Sources (Spitfire-specific step content not yet verified)

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - Spitfire LF Mk IX | https://chucksguides.com/aircraft/dcs/spitfire-lf-mk-ix/ - Engine & Fuel Management: "Engine Operation & Limits", "Engine Indications" | Intended source for Merlin coolant/oil limits and radiator-flap management. ToC verified; step text not fetch-verifiable. | source-located |
| Shared - Warbird Engine Overheat | [../../../shared/warbird-engine-overheat.md](../../../shared/warbird-engine-overheat.md) | Family-level warbird overheat flow (not Spitfire-specific). | cross-check |

## Recognition Cues

- Coolant (glycol) or oil temperature drifting toward the top of the normal range.
- Prolonged ground running or a sustained low-speed climb (classic Spitfire overheat triggers).

## Open Review Tasks

- Read Chuck's Guide "Engine Operation & Limits" (or the ED manual) to paraphrase exact Spitfire coolant/radiator settings and temperature limits.
- DCS sim-test radiator behavior and ground-overheat timing; record modeled numbers.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Replaced generic placeholder with an honest source-located record: named the Chuck's Guide lead, noted the PDF fetch block, left status source-located (no fabricated Spitfire-specific steps). | source-located |
