---
module: f-15c-fc
title: Engine Fire / Failure
category: Emergency
status: source-located
severity: critical
source_level: systems-only
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

The F-15C is a Flaming Cliffs (simplified-avionics) module. It is twin-engine (two Pratt & Whitney F100 turbofans). **No dedicated engine-fire or engine-failure emergency procedure was found in the official DCS F-15C or Flaming Cliffs 3 flight manuals** — those manuals are systems/tactics references and do not include an emergency-procedures chapter. The checklist below is general twin-engine airmanship, not module-sourced switchology, so this page is held at `source-located`.

## Quick Checklist (general airmanship - not module-sourced)

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first; on an asymmetry, use rudder to hold heading. | General airmanship (unsourced) |
| 2 | Retard or shut the affected engine if fire/failure is identified. | General airmanship (unsourced) |
| 3 | Jettison stores if you cannot hold airspeed/altitude single-engine. | General airmanship (unsourced) |
| 4 | Recover to the nearest suitable field, or eject if control is lost. | General airmanship (unsourced) |

## Recognition Cues

- Thrust asymmetry, RPM/temperature rollback, or fire on one engine.
- The F-15 is historically noted as difficult to fly on a single engine because both engines sit close together; expect a strong yaw/roll couple. (DCS F-15C Flight Manual, history section)

## Decision Points

- Controllable single-engine vs. departing: hold with rudder or commit to ejection.
- Recover vs. continue: with simplified FC systems there is no modeled restart drill, so treat a failed engine as a recovery/land decision.

## DCS Notes

- Verified F-15C DCS controls: landing gear raise/lower [G], flaps [F], wheel brakes [W], ground steering with rudder [X]/[Z]. (DCS F-15C Flight Manual, Takeoff/Landing tutorial)
- The FC flight model redistributes control to available surfaces to stay flyable after a system failure "if at all possible"; this is described for the airframe generally, not as a pilot procedure. (DCS F-15C Flight Manual, development/history section)
- No modeled engine fire handle, fire-extinguisher step, or documented airstart procedure exists in the FC manuals; do not invent one.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-15C Eagle Flight Manual (Eagle Dynamics / Belsimtek) | Systems, Takeoff/Landing tutorial, history/development sections | Confirms twin-F100 layout, single-engine difficulty note, and normal gear/flap/brake controls. Does NOT contain an engine-fire or engine-failure procedure. | source-located |
| DCS: Flaming Cliffs 3 Flight Manual (Eagle Dynamics) | Full manual | Cross-checked for an emergency-procedures chapter; none present for the F-15C. | source-located |

## Conflicts / Open Questions

- Primary gap: no official emergency-procedure source for F-15C engine fire or failure. A widely quoted airstart figure ("~40 s / lose ~1,200 ft at 125 KIAS / not above 20,000 ft") was searched for and could NOT be verified in either official manual, so it is deliberately excluded.
- Candidate future sources: a DCS User Files F-15C emergency kneeboard, if one is published and verifiable, or developer notes on the FC engine model.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire/failure | Fly first; rudder for asymmetry; shut affected engine; stores as needed; recover or eject. | General airmanship (unsourced) | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Verified official F-15C and FC3 manuals contain no engine-fire/failure procedure; rewrote page to reflect the real gap; kept status source-located. | source-located |
