---
module: f-15c-fc
title: Flight Control Damage
category: Emergency
status: source-located
severity: critical
source_level: systems-only
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Flight Control Damage

> For DCS/simulation use only. Not for real-world aviation.

The F-15C is a Flaming Cliffs (simplified-avionics) module. **The official DCS F-15C and Flaming Cliffs 3 manuals contain no flight-control-damage emergency procedure.** They do document stall and tailslide/departure recovery techniques and note the flight control system's built-in redundancy. The closest verifiable content is departure/out-of-control recovery, included below; battle-damage handling itself is not module-sourced, so this page stays `source-located`.

## Quick Checklist

### Departure / Out-of-Control Recovery (verified)

| Step | Action | Source |
|---:|---|---|
| 1 | Stall: move the stick forward to break the stall; stop unwanted roll/yaw with opposite rudder. | DCS F-15C Flight Manual, "Recovery from a stall" (aerodynamics section) |
| 2 | Tailslide: initially hold controls neutral; apply ~1-2 inches aft stick to minimize unload. | DCS F-15C Flight Manual, "Tailslide" (aerodynamics section) |
| 3 | Keep lateral stick and rudder neutral until airspeed rebuilds; ailerons/rudder are ineffective at very low speed. | DCS F-15C Flight Manual, "Tailslide" |
| 4 | At roughly 70-100 KCAS, use rudder to damp yaw and lateral oscillations; add lateral stick as speed increases. | DCS F-15C Flight Manual, "Tailslide" |

### Battle Damage to Controls (general airmanship - not module-sourced)

| Step | Action | Source |
|---:|---|---|
| 1 | Reduce speed and load; find the gentlest attitude the aircraft will still hold. | General airmanship (unsourced) |
| 2 | If the aircraft will not hold controlled flight, eject. | General airmanship (unsourced) |

## Recognition Cues

- Uncommanded roll/yaw/pitch or a control input that no longer produces the expected response.
- Radio/warning callout "Hydraulics failure" indicates the flight control system hydraulics are not functional. (DCS F-15C Flight Manual, radio/warning messages)
- Very low-energy, high-AOA states (stall, tailslide) that feel like control loss but are recoverable with the techniques above.

## Decision Points

- Recoverable departure (stall/tailslide) vs. genuine structural/control damage.
- Controllable at reduced speed vs. uncontrollable: the latter is an eject decision.

## DCS Notes

- The FC flight control system is described as adaptive, redistributing input to available surfaces to keep the aircraft flyable after a single system failure "if at all possible." This is a design description, not a pilot drill. (DCS F-15C Flight Manual, development/history section)
- A "Hydraulics failure" is surfaced as a radio/warning message rather than a checklist item in the FC model. (DCS F-15C Flight Manual, warning messages)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-15C Eagle Flight Manual (Eagle Dynamics / Belsimtek) | Aerodynamics: "Recovery from a stall", "Tailslide"; radio/warning messages ("Hydraulics failure"); development/history section | Verified stall/tailslide recovery and hydraulics-failure indication. Does NOT contain a flight-control-damage procedure. | source-located |
| DCS: Flaming Cliffs 3 Flight Manual (Eagle Dynamics) | Full manual | Cross-checked for an emergency-procedures chapter; none present for the F-15C. | source-located |

## Conflicts / Open Questions

- Primary gap: no official flight-control-damage procedure for the FC F-15C. The stall/tailslide recovery content is verified but addresses aerodynamic departure, not combat damage.
- Not yet sim-tested against the current DCS build.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Stall | Stick forward to unstall; opposite rudder to stop roll/yaw. | DCS F-15C Manual (aerodynamics) | source-located |
| Tailslide | Neutral controls, slight aft stick; rebuild airspeed; rudder to damp at 70-100 KCAS. | DCS F-15C Manual (aerodynamics) | source-located |
| Control damage | Slow down, unload, find a holdable attitude; eject if uncontrollable. | General airmanship (unsourced) | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Verified manuals; added sourced stall/tailslide recovery, flagged battle-damage steps as unsourced airmanship; kept status source-located. | source-located |
