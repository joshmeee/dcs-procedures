---
module: mirage-f1
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for a fire indication or engine failure on the single-engine Mirage F1. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Reduce throttle to idle and assess the indication. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |
| 2 | Close the LP fuel cock (coupe-feu) on the affected side. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |
| 3 | Discharge the fire extinguisher. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |
| 4 | Turn the fuel pumps off. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |
| 5 | Trade speed for altitude to establish a glide. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |
| 6 | If the fire continues or control is lost, eject. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Fire) |

For a flameout without fire, treat it as an air restart: see [Air Restart](./air-restart.md).

## Recognition Cues

- Fire warning/light, visible flame or smoke, or engine-bay overheat indication.
- Thrust loss, RPM/temperature divergence, or abnormal engine noise.
- Confirm the fire before shutting fuel and discharging the bottle.

## Decision Points

- Confirmed fire vs. suspected false warning.
- Fire clears after fuel cut and extinguisher vs. continues.
- Control retained (glide to a field) vs. control lost or fire spreading (eject).

## DCS Notes

- Single-engine airframe: cutting the LP fuel cock (coupe-feu) makes the jet a glider - manage energy immediately.
- Bind the coupe-feu / LP cock and fire extinguisher before flying so they are reachable under stress.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mirage F1CE Emergency | https://flightchecklist.app/dcs/mirage-f1ce/emergency - Engine Fire card | Sim-use immediate-action sequence. | paraphrased |
| Chuck's Guide - DCS Mirage F1 | https://chucksguides.com/aircraft/dcs/mirage-f1/ - Part 10 Engine & Fuel Management, "1.12 - Engine Fire" | Confirms engine-fire is a covered topic (image-based guide; exact step text not extracted). | source-located |

## Conflicts / Open Questions

- Exact primary-source (ED Mirage F1 manual) switchology locators not yet extracted; image/PDF sources not machine-readable this pass.
- Needs DCS version sim-test notes.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Throttle idle; close LP fuel cock (coupe-feu); discharge extinguisher; fuel pumps off; zoom to glide; eject if fire persists. | FLIGHT Checklist, Mirage F1CE Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
