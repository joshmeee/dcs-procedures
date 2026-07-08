---
module: j-11-fc
title: Engine Fire / Failure
category: Emergency
status: source-located
severity: critical
source_level: gap
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Placeholder for a J-11A engine fire/failure procedure. Recognition is sourced; a step-by-step procedure is not yet supported.

## Status

- Status: `source-located` (gap)
- Source level: `gap` - the shared Su-27 FC manual documents indications but not a numbered engine-fire/failure procedure
- DCS tested: no

## Recognition Cues (sourced)

- Interstage (exhaust gas) turbine temperature indicators reading high or asymmetric between the two engines.
- Tachometer (percent RPM) showing an engine spooling down relative to throttle.
- Fire warning, smoke, or visible flame; asymmetric thrust/yaw on a twin-engine airframe.

## Source Gap

- The verified source (Su-27 Flaming Cliffs manual) is a simplified combat-systems manual: it shows the turbine-temperature and RPM instruments but does not print an engine-fire or single-engine-failure checklist.
- General twin-engine practice (secure the affected engine, continue on the good engine, land as soon as practical) is not written here as a numbered procedure because it is not sourced for this module (no-fabrication rule).

## What Is Needed Before Authoring

- A dedicated J-11A/FC engine-emergency source, or verified sim testing of the modeled engine-fire/failure behavior and any available shutdown/restart controls.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: Su-27 Flaming Cliffs Flight Manual (official) | Cockpit Instruments - Interstage turbine temperature indicators; Tachometer | Recognition cues only | source-located (gap) |

## Conflicts / Open Questions

- No numbered engine-fire/failure procedure exists in the verified source; page left as a gap.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Added sourced recognition cues from Su-27 FC manual; recorded procedure gap; left source-located. | source-located |
