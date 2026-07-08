---
module: ch-47f
title: Tail Rotor / Control Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Tail Rotor / Control Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for drive-system stress (overtorque) and control-failure handling on the CH-47F, plus a forced landing when the aircraft cannot reach a prepared site.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - CH-47F Chinook Emergency | "Overtorque / Drive System" checklist | Sim-use overtorque/drive-system response. | paraphrased |
| FLIGHT Checklist - CH-47F Chinook Emergency | "Forced Landing" checklist | Forced-landing sequence when a prepared site is unreachable. | paraphrased |
| ED CH-47F Early Access Guide (official) | drive-system/flight-control section | Authoritative confirmation; exact locators to be added. | official; body unread |

## Recognition Cues

- Torque exceedance indication; abnormal transmission/drive noise or vibration.
- Degraded or unusual control response after damage; developing control difficulty.
- Note: the CH-47F is tandem-rotor with no tail rotor, so there is no anti-torque (tail-rotor) failure case; the relevant failures are drive-system and flight-control.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Overtorque: reduce thrust (collective) to lower torque. | FLIGHT Checklist, Overtorque / Drive System | paraphrased |
| 2 | Confirm torque is below 100%. | FLIGHT Checklist, Overtorque / Drive System | paraphrased |
| 3 | Monitor transmission oil; note any abnormal noise or vibration. | FLIGHT Checklist, Overtorque / Drive System | paraphrased |
| 4 | Land as soon as possible and record the exceedance. | FLIGHT Checklist, Overtorque / Drive System | paraphrased |
| 5 | If a prepared site is unreachable: establish and hold airspeed/Nr, select a landing area into wind, transmit MAYDAY, plan the approach. | FLIGHT Checklist, Forced Landing | paraphrased |
| 6 | Brief and secure crew/passengers; after touchdown move ENG COND levers to STOP. | FLIGHT Checklist, Forced Landing | paraphrased |

## Decision Points

- Torque recoverable below limit versus continued exceedance / drive-system distress (land immediately).
- Prepared site reachable versus forced landing at the best available area.
- Controllability retained versus degrading control (commit to the nearest safe touchdown).

## Notes / Cautions

- The 100% torque reference is a community sim-use figure; confirm the modeled transmission/torque limits against the ED Early Access Guide and DCS testing before export.
- There is no tail-rotor procedure for this aircraft; retitle-worthy but retained as the module's control-failure page.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Overtorque / drive system | Reduce thrust; confirm torque <100%; monitor transmission oil; note noise/vibration; land as soon as possible; record exceedance. | FLIGHT Checklist, Overtorque / Drive System | paraphrased |
| Forced landing | Hold airspeed/Nr; pick area into wind; MAYDAY; plan approach; brief/secure crew; ENG COND levers STOP after touchdown. | FLIGHT Checklist, Forced Landing | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist CH-47F overtorque/drive-system and forced-landing sequences; noted no tail rotor. | paraphrased |
