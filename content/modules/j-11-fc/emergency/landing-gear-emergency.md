---
module: j-11-fc
title: Landing Gear Emergency
category: Emergency
status: source-located
severity: major
source_level: gap
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Placeholder for a J-11A landing-gear emergency procedure. Recognition is sourced; an emergency-extension procedure is not yet supported.

## Status

- Status: `source-located` (gap)
- Source level: `gap` - the shared Su-27 FC manual shows the gear controls/warnings but not an emergency-extension procedure
- DCS tested: no

## Recognition Cues (sourced)

- Landing-gear warning: a red lamp in the mechanical-devices indicator when the gear is not fully extended or retracted.
- Gear position not confirmed down-and-locked after normal selection.

## Source Gap

- The verified source (Su-27 Flaming Cliffs manual) documents the landing-gear control valve, the gear/flap/airbrake mechanical-devices indicator, and the gear warning lamp, but it does not publish an emergency (alternate/blowdown) gear-extension procedure.
- Flaming-Cliffs-level modules generally do not model a separate emergency-extension system, so no procedure is fabricated here.

## What Is Needed Before Authoring

- Confirmation (dedicated source or sim testing) of whether the DCS J-11A models any emergency/alternate gear extension, and the exact control if so.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: Su-27 Flaming Cliffs Flight Manual (official) | Cockpit - landing gear control valve; mechanical-devices (gear/flap/airbrake) indicator and gear warning lamp | Recognition cues only | source-located (gap) |

## Conflicts / Open Questions

- No emergency-extension procedure exists in the verified source (and the FC model may not simulate one); page left as a gap.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Added sourced gear-warning recognition cues; recorded procedure gap; left source-located. | source-located |
