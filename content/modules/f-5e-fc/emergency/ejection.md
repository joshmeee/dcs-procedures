---
module: f-5e-fc
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

The F-5E is fitted with a rocket ejection seat (SIII S-3). The flight manual does not lay out a step-by-step "how to pull the handle" drill; instead it identifies the conditions under which ejection is the correct decision. This page paraphrases those decision triggers and the cockpit controls involved.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Decide early: if the aircraft is uncontrollable or the situation is unrecoverable, commit to ejecting while you still have altitude and airspeed margin. | DCS F-5E-3 Flight Manual, Ch.12 Emergency Procedures (pp.259, 268) |
| 2 | Both hydraulic systems failed (control impossible): eject. | DCS F-5E-3 Flight Manual, Ch.12 "Hydraulic Systems Failure" (p.268) |
| 3 | Engine fire confirmed and not clearing after throttle-off / fuel-off: eject. | DCS F-5E-3 Flight Manual, Ch.12 "Engine fire" (p.259) |
| 4 | If time permits and smoke is the driver, consider jettisoning the canopy below 300 KIAS before committing. | DCS F-5E-3 Flight Manual, Ch.12 "Cockpit smoke" (p.266) |
| 5 | Pull the ejection seat handle to initiate ejection. | Chuck's Guide DCS F-5E, Part 3 Cockpit & Equipment (Ejection Seat Handle) |

## Recognition Cues

- Flight controls unresponsive or the aircraft departing beyond recovery.
- Fire that persists after the engine is shut down and fuel cut.
- Rapidly deteriorating situation with terrain, energy, or altitude running out.

## Decision Points

- Recoverable vs. unrecoverable: dual hydraulic loss and a confirmed persistent fire are the manual's explicit eject triggers.
- Eject now vs. keep troubleshooting: altitude and airspeed only decrease; a late ejection is riskier than a timely one.
- Canopy jettison for smoke (below 300 KIAS) vs. straight to ejection when control is already lost.

## DCS Notes

- Ejection seat is the SIII S-3; a canopy breaker tool is provided for a stuck canopy on the ground. (Chuck's Guide DCS F-5E, Part 3)
- In DCS the ejection command must be pressed several times (three presses) to fire the seat; the exact binding is set in the module's control options. (DCS F-5E-3 Flight Manual, key commands - "Eject (3 times)")
- Loss/jettison of the canopy: do not exceed 300 KIAS, or airflow can trip back-panel circuit breakers that cannot be reset in flight. (DCS F-5E-3 Flight Manual, p.266)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-5E-3 Flight Manual (Eagle Dynamics / Belsimtek) | Ch.12 Emergency Procedures: "Engine fire" p.259, "Cockpit smoke" p.266, "Hydraulic Systems Failure" p.268; key commands "Eject (3 times)" | Primary source for eject decision triggers and the DCS eject command. | paraphrased |
| Chuck's Guide - DCS F-5E Tiger II | Part 3 Cockpit & Equipment: Ejection Seat Handle, Canopy Breaker Tool | Secondary cross-check for the ejection control location and seat type. | paraphrased |

## Conflicts / Open Questions

- The manual gives eject *triggers*, not an ejection *technique* (posture, speed/altitude envelope). Those handling details are not sourced here and are deliberately left out rather than invented.
- Zero-zero capability of the SIII S-3 in the DCS model is not confirmed by the sources reviewed; do not assume ground-level ejection is always survivable in-sim.
- Not yet sim-tested against the current DCS build.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Control lost | Dual hydraulic loss = eject; don't wait. | DCS F-5E-3 Manual p.268 | paraphrased |
| Fire won't clear | After throttle-off / fuel-off, a confirmed persistent fire = eject. | DCS F-5E-3 Manual p.259 | paraphrased |
| Eject action | Pull ejection seat handle; in DCS press the eject command three times. | Chuck's Part 3 / DCS key commands | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from official DCS F-5E-3 Flight Manual eject triggers (pp.259, 266, 268) and Chuck's Guide Part 3; upgraded from source-located to paraphrased, scoped to sourced decision triggers only. | paraphrased |
