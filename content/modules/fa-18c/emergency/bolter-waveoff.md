---
module: fa-18c
title: Bolter / Wave-Off
category: Carrier Recovery
status: source-checked
severity: urgent
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Bolter / Wave-Off

> For DCS/simulation use only. Not for real-world aviation.

![Bolter / wave-off pattern map](../images/bolter-waveoff-pattern.svg)

## Purpose

Build a carrier-recovery abnormal procedure for DCS F/A-18C bolter and wave-off scenarios. This belongs near emergency procedures because it is time-critical, but it should stay separate from aircraft-system failures.

## Status

- Status: `source-checked`
- Source level: `cross-check`
- DCS tested: no
- Operational export: ready for sim-use export; DCS test still recommended

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Bolter / Wave-Off | Sim-use sequence cross-check. | paraphrased |
| Minsky F/A-18C Kneeboard Suite | CASE recovery package references | Carrier recovery formatting/context. | cross-check |
| DCS Supercarrier guide | carrier recovery context to locate | DCS-specific carrier environment. | pending locator |
| Authorized carrier procedure source | bolter/wave-off section | Final action sequence and pattern re-entry. | needed |

## Recognition Cues

- Missed arrestment/bolter.
- LSO-directed wave-off.
- Unsafe approach state requiring immediate climb-away.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Advance power to military or afterburner as needed for climb-away. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |
| 2 | Set a positive climb attitude near the published sim-use pitch target. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |
| 3 | Maintain landing gear and flap configuration during the initial bolter/wave-off. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |
| 4 | Climb back to the carrier pattern altitude used by the recovery case. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |
| 5 | Re-enter downwind/pattern per the applicable CASE procedure. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |

## Decision Points

- Bolter versus wave-off.
- Day/night and CASE recovery differences.
- Fuel state and divert decision.
- Supercarrier ATC/LSO behavior versus non-Supercarrier carrier ops.

## Notes / Cautions

- Keep this categorized as `Carrier Recovery`, not `Aircraft Systems`.
- Future app views should let users include/exclude carrier-abnormal procedures from emergency exports.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Bolter or wave-off | MIL/AB as needed; pitch up; maintain gear/flaps; climb to pattern altitude; re-enter downwind. | FLIGHT Checklist, Bolter / Wave-Off | source-checked |
| Carrier recovery abnormal | Keep separate from aircraft-system emergencies. | contributor-authored | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Promoted FLIGHT-derived sim-use sequence per Josh trust-by-default instruction. | source-checked |
