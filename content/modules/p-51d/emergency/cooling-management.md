---
module: p-51d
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
- Reason: the FLIGHT Checklist P-51D emergency page has no dedicated cooling/overheat card, and Chuck's Guide's "Engine Operation & Limits" coolant/radiator step wording could not be fetch-verified (PDF exceeds the WebFetch limit). Per the no-fabrication rule, no paraphrased Merlin-specific cooling steps are recorded here yet. The reactive overheat path is covered and corroborated in [engine overheat and power loss](./engine-overheat-and-power-loss.md).

## Located Sources (step content not yet verified)

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - P-51D | https://chucksguides.com/aircraft/dcs/p-51d/ - Engine & Fuel Management: "Engine Operation & Limits", "Engine Indications" | Intended source for coolant/oil temperature limits and radiator-flap management. ToC verified; step text not fetch-verifiable. | source-located |
| ED official P-51D flight manual PDF | https://www.digitalcombatsimulator.com/upload/iblock/aa2/DCS-P-51D_Flight_Manual_EN.pdf | Primary manual with engine-limits/cooling; PDF exceeds WebFetch limit. | blocked |
| Shared - Warbird Engine Overheat | [../../../shared/warbird-engine-overheat.md](../../../shared/warbird-engine-overheat.md) | Generic warbird overheat flow (family-level, not P-51D specific). | cross-check |

## Recognition Cues

- Coolant (glycol) or oil temperature drifting toward the top of the normal range.
- Sustained high power at low airspeed, especially in a climb or prolonged combat.

## Open Review Tasks

- Read Chuck's Guide "Engine Operation & Limits" (or the ED manual) to paraphrase exact coolant/radiator-flap settings and temperature limits.
- DCS sim-test the automatic vs manual radiator behavior and record the modeled numbers.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Replaced generic placeholder with an honest source-located record: named the Chuck's Guide / ED manual leads, noted the PDF fetch block, and left status source-located (no fabricated steps). | source-located |
