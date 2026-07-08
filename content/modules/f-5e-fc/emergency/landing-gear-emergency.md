---
module: f-5e-fc
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

The F-5E provides a manual alternate (emergency) gear extension that mechanically unlocks the gear and door locks so the gear can free-fall and lock down when normal hydraulic extension is unavailable. There is also a documented response for gear that fails to retract after takeoff.

## Quick Checklist

### Gear Fails to Retract After Takeoff / Missed Approach

| Step | Action | Source |
|---:|---|---|
| 1 | Keep airspeed below 260 KIAS (yellow mark). | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Retraction Failure" (p.265) |
| 2 | Confirm both engines above 96% RPM when below ~9,500 ft and under 220 KIAS. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Retraction Failure" (p.265) |
| 3 | Set nose strut switch to RETRACT (dehike). | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Retraction Failure" (p.265) |
| 4 | Cycle the gear lever UP, then DOWN; set throttle to MIL. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Retraction Failure" (p.265) |
| 5 | If the lever warning light stays on, leave gear DOWN and land; if it goes out, continue. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Retraction Failure" (p.265) |

### Gear Fails to Extend Normally (Alternate Extension)

| Step | Action | Source |
|---:|---|---|
| 1 | Slow below 260 KIAS. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Alternate Extension" (p.265) |
| 2 | Set the landing gear lever to DOWN (extended). | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Alternate Extension" (p.265) |
| 3 | Pull the gear alternate release handle out to unlock the gear and door locks. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Alternate Extension" (p.265) |
| 4 | Stow the alternate release handle fully back in. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Alternate Extension" (p.265) |
| 5 | Confirm three green gear lights; allow ~35 s and use gentle positive-G / wing rock to help the locks seat. | DCS F-5E-3 Flight Manual, Ch.12 "Landing Gear Alternate Extension" (p.265) |

## Recognition Cues

- Red warning light in the gear lever remaining on after a gear command.
- Fewer than three green down-and-locked indications.
- Gear position indicator lights disagreeing with the lever position.

## Decision Points

- Retraction failure vs. extension failure: different checklists (retract path first, alternate-extension path second).
- Left-engine failure or hydraulic failure removes normal gear extension, forcing the alternate handle.
- Nose gear will not lock: landing is still possible; hold the nose up on rollout and use the drag chute.

## DCS Notes

- Maximum gear extension speed is 260 KIAS; alternate extension takes about 35 s to complete. (DCS F-5E-3 Flight Manual, p.265)
- Normal landing gear extension is inoperative with a left-engine failure or a hydraulic system failure, so the alternate release handle is the fallback. (DCS F-5E-3 Flight Manual, pp.260, 268)
- The cockpit has a dedicated Emergency Landing Gear Lever plus the normal gear lever and a downlock override button. (Chuck's Guide DCS F-5E, Part 3 Cockpit & Equipment)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-5E-3 Flight Manual (Eagle Dynamics / Belsimtek) | Ch.12 Emergency Procedures: "Landing Gear Retraction Failure after Takeoff/Missed approach" and "Landing Gear Alternate Extension" (p.265) | Primary source for both gear failure procedures and speed limits. | paraphrased |
| Chuck's Guide - DCS F-5E Tiger II | Part 3 Cockpit & Equipment: Emergency Landing Gear Lever, gear position indicator lights, gear lever | Secondary cross-check for cockpit control locations. | paraphrased |

## Conflicts / Open Questions

- No conflict between the two sources on gear speed limits or the alternate handle sequence.
- Not yet sim-tested against the current DCS build; confirm the alternate handle animation and three-green result in-module before promotion beyond `paraphrased`.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear won't extend | Below 260 KIAS; gear lever DOWN; pull alternate release handle; stow handle; confirm 3 green; ~35 s, positive-G / rock wings. | DCS F-5E-3 Manual p.265 | paraphrased |
| Gear won't retract | Below 260 KIAS; engines above 96% RPM; nose strut RETRACT; cycle lever UP then DOWN, throttle MIL; if light stays on, land gear-down. | DCS F-5E-3 Manual p.265 | paraphrased |
| Nose gear won't lock | Landing still possible; lower nose smoothly on rollout; deploy drag chute. | DCS F-5E-3 Manual p.265 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from official DCS F-5E-3 Flight Manual Ch.12 (p.265) and Chuck's Guide Part 3; upgraded from source-located to paraphrased. | paraphrased |
