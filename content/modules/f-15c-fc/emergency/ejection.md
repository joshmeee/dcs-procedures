---
module: f-15c-fc
title: Ejection
category: Emergency
status: source-located
severity: critical
source_level: systems-only
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

The F-15C is a Flaming Cliffs (simplified-avionics) module. **The official DCS F-15C and Flaming Cliffs 3 manuals do not include an ejection procedure** (no ejection technique, seat description, or envelope). In the FC model, ejection is performed with the DCS eject command. This page captures the sourced decision context only and stays `source-located`.

## Quick Checklist (general airmanship - not module-sourced)

| Step | Action | Source |
|---:|---|---|
| 1 | Decide early: if the aircraft is uncontrollable or unrecoverable, commit to ejecting while you still have altitude/airspeed margin. | General airmanship (unsourced) |
| 2 | Wings level and nose near or above the horizon if attitude allows. | General airmanship (unsourced) |
| 3 | Initiate ejection with the DCS eject command (pressed three times). | DCS FC eject command convention (see DCS Notes) |

## Recognition Cues

- Flight controls unresponsive or the aircraft departing beyond recovery.
- Fire or damage that cannot be contained with the simplified FC systems.
- A wingman/AI "Ejecting" / "punching out" callout exists in the comms set, confirming ejection is a modeled event. (DCS F-15C Flight Manual, radio/comms messages)

## Decision Points

- Recoverable vs. unrecoverable: with no modeled restart or damage-control drills, loss of control is a straightforward eject decision.
- Eject now vs. keep troubleshooting: altitude and airspeed only decrease.

## DCS Notes

- The FC F-15C manual documents no ejection seat, envelope, or technique; do not invent zero-zero capability or specific speed/altitude limits.
- In DCS, Flaming Cliffs aircraft eject via the eject command pressed three times; the exact key binding is set in the module's control options (the F-5E FC manual, a sibling FC module, lists "Eject (3 times)"). Verify the binding in-module for the F-15C.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-15C Eagle Flight Manual (Eagle Dynamics / Belsimtek) | Radio/comms messages ("Ejecting" / "punching out") | Confirms ejection is a modeled event. Does NOT contain an ejection procedure, seat, or envelope. | source-located |
| DCS: Flaming Cliffs 3 Flight Manual (Eagle Dynamics) | Full manual | Cross-checked for an emergency-procedures chapter; none present for the F-15C. | source-located |

## Conflicts / Open Questions

- Primary gap: no official ejection procedure or envelope for the FC F-15C. Only the decision context and the fact that ejection is modeled are sourced.
- The exact F-15C eject key binding was not confirmed from the F-15C manual itself; the "three presses" convention is carried from the sibling FC F-5E manual and should be verified in-module.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Control lost / unrecoverable | Wings level if possible; press the DCS eject command three times. | General airmanship + DCS FC convention | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Verified manuals contain no ejection procedure; rewrote to sourced decision context + DCS eject command only; kept status source-located. | source-located |
