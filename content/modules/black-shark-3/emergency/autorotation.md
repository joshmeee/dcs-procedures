---
module: black-shark-3
title: Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Autorotation

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a Ka-50 autorotation following loss of power to both engines.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency | "Dual Engine Failure - Autorotation" checklist | Sim-use autorotation sequence and target speeds/heights. | paraphrased |
| Chuck's Guide - DCS Ka-50 | Part 11 - Autorotation | DCS-specific autorotation context and cockpit flow. | section locator verified; body not extracted |

## Recognition Cues

- Loss of drive to the main rotor: rotor RPM decay, yaw/torque cues absent (coaxial), sink developing.
- Both engine parameters rolling back or dead; caution/warning state consistent with dual power loss.
- Rapidly increasing descent rate with reduced or no engine response to throttle.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower the collective fully and immediately to preserve rotor RPM. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 2 | Establish and hold the autorotation glide speed (roughly 120-140 km/h per the sim checklist). | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 3 | Close the throttles / engine controls once committed to the autorotation. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 4 | Begin the flare / pitch-back at roughly 50-75 m to trade speed for rotor energy. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 5 | Level the aircraft and apply collective at roughly 5-10 m to cushion touchdown. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 6 | Coaxial rotor: no anti-torque pedal correction is required through the maneuver. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |

## Decision Points

- Single engine still producing power: do not autorotate; fly on the remaining engine (see [Engine Failure](./engine-failure.md)).
- Suitable landing area reachable within the glide, versus committing to the nearest terrain.
- Rotor RPM inside limits during the descent, versus decaying toward an unrecoverable state.
- Continue the autorotation to touchdown, versus ejection criteria if control is lost.

## Notes / Cautions

- Numeric speeds/heights above are from a community sim checklist and are DCS sim-use figures, not certified values. Confirm against the module manual and DCS testing before export.
- The Ka-50 coaxial design removes the tail-rotor/anti-torque failure case, but overtorque and rotor-RPM management still apply. See [Rotor / Control Damage](./rotor-or-control-damage.md).
- Do not train exact switchology from community pages until reviewed against an authorized source.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Both engines lost | Collective full down; hold ~120-140 km/h; throttles off; flare ~50-75 m; cushion with collective ~5-10 m; no pedal correction. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| RPM decaying | Lower collective further to restore rotor RPM before the flare. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first and paraphrased from verified FLIGHT Checklist Ka-50 autorotation sequence; added Chuck's Part 11 as section locator. | paraphrased |
