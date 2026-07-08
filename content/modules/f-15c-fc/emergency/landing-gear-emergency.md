---
module: f-15c-fc
title: Landing Gear Emergency
category: Emergency
status: source-located
severity: high
source_level: systems-only
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

The F-15C is a Flaming Cliffs (simplified-avionics) module. **No landing-gear emergency or alternate/emergency-extension procedure was found in the official DCS F-15C or Flaming Cliffs 3 flight manuals.** In the FC model the gear is operated by a single command with no modeled alternate-extension drill. The manuals document only normal gear operation, so this page is held at `source-located`.

## Quick Checklist (general airmanship - not module-sourced)

| Step | Action | Source |
|---:|---|---|
| 1 | Slow to a safe gear-extension speed before selecting gear down. | General airmanship (unsourced) |
| 2 | Select gear down and check for a down-and-locked indication. | DCS F-15C Flight Manual, landing tutorial (normal gear operation) |
| 3 | If indications are abnormal, keep the field in reach and manage the approach conservatively. | General airmanship (unsourced) |
| 4 | For a landing with suspect gear, plan a shallow touchdown and use aerodynamic braking. | General airmanship (unsourced) |

## Recognition Cues

- Gear position indicator not showing down-and-locked after selecting gear down.
- "Gear up" / "Gear down" advisory callouts on approach in the FC model. (DCS F-15C Flight Manual, radio/warning messages)

## Decision Points

- Normal indication vs. abnormal: with no modeled alternate extension, an unsafe indication becomes an approach-management and landing decision.
- Land vs. divert: choose the longer/into-wind runway if gear state is uncertain.

## DCS Notes

- Verified normal controls: landing gear raise/lower [G], flaps [F], wheel brakes [W], ground steering with rudder [X]/[Z]; on approach aim ~150 kt at the outer beacon and lower flaps then gear. (DCS F-15C Flight Manual, Takeoff/Landing tutorial)
- The FC F-15C does not model a separate emergency/alternate gear extension handle; there is no documented free-fall or blow-down procedure.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-15C Eagle Flight Manual (Eagle Dynamics / Belsimtek) | Takeoff/Landing tutorial; radio/warning messages ("Gear up"/"Gear down") | Confirms normal gear operation and advisory callouts. Does NOT contain a gear-emergency procedure. | source-located |
| DCS: Flaming Cliffs 3 Flight Manual (Eagle Dynamics) | Full manual | Cross-checked for an emergency-procedures chapter; none present for the F-15C. | source-located |

## Conflicts / Open Questions

- Primary gap: no official gear-emergency source for the FC F-15C, and likely no modeled alternate extension to document.
- Candidate future source: a verifiable DCS User Files F-15C emergency kneeboard, if published.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Unsafe gear indication | Slow down; reselect gear down; if still unsafe, manage a conservative approach and land shallow with aero braking. | General airmanship (unsourced) | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Verified official manuals contain no gear-emergency procedure (FC gear is single-command); rewrote page to reflect the gap; kept status source-located. | source-located |
