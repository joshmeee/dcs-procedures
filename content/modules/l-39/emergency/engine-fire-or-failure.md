---
module: l-39
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for an engine fire or failure on the single-engine L-39ZA.

## Status

- Status: `paraphrased`
- Source level: `cross-check` (Chuck's Guide primary, FLIGHT Checklist cross-check)
- DCS tested: no

## Recognition Cues

- FIRE signal light illuminated (fed by six DTBG thermal sensors in the engine nacelle) plus Master Caution.
- JPT 700 and JPT 730 deg C exceedance lights illuminated.
- Smoke trail visible behind the aircraft, most easily seen in turns.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and confirm the fire indication (FIRE light, master caution, JPT lights, visible smoke). | Chuck's Guide, Part 7 Engine Fire | paraphrased |
| 2 | Set throttle to STOP. | Chuck's Guide, Part 7 Engine Fire | paraphrased |
| 3 | Close the fuel shut-off valve lever (aft). | Chuck's Guide, Part 7 Engine Fire | paraphrased |
| 4 | Flip the EXT (fire extinguisher) button cover and press it to discharge the extinguishing agent. | Chuck's Guide, Part 7 Engine Fire | paraphrased |
| 5 | Once the fire is out, decide between an emergency forced landing and ejection if a landing is impractical. | Chuck's Guide, Part 7 Engine Fire | paraphrased |
| 6 | Engine failure without fire: jettison external stores as needed, keep best glide, and attempt a relight if within envelope (see [air-restart.md](./air-restart.md)). | FLIGHT Checklist L-39 (cross-check) | paraphrased |

## Decision Points

- Fire vs. failure: a fire drives throttle-STOP, fuel-off, and extinguisher; a clean failure drives glide and possible relight.
- Fire extinguished after agent discharge, or persists (persistent = ejection case).
- Forced landing achievable vs. eject (below ~8,000 m per FLIGHT Checklist cross-check).

## DCS Notes

- The fire warning triggers when engine-bay temperature reaches ~200 deg C or rises faster than ~4 deg C/s; it rearms when the bay cools.
- One extinguisher bottle with two pyrotechnic charges feeds a spray ring/bar; at least one charge must fire for the system to work.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros | Part 7, Fire Detection & Suppression System; Engine Fire | Recognition cues and extinguish sequence | paraphrased |
| FLIGHT Checklist - L-39 Albatros | Emergency page, "Engine Fire - In Flight" | Stores jettison, speed reduction, eject-altitude branch cross-check | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of light behavior and extinguisher effect.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Confirm FIRE/JPT/smoke; throttle STOP; fuel shut-off aft; EXT cover up + press; if out, land or eject. | Chuck's Guide Part 7 Engine Fire | paraphrased |
| Engine failure, no fire | Jettison stores as needed; best glide; relight if in envelope; else forced landing/eject. | FLIGHT Checklist L-39 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 fire section + FLIGHT Checklist; promoted to paraphrased. | paraphrased |
