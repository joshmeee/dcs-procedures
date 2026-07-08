---
module: a-10c-ii
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for loss of one or both A-10C II hydraulic systems.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and identify which system is affected from the hydraulic pressure gauges and cautions. | Chuck's A-10C Guide, hydraulics |
| 2 | Single system lost: flight controls remain powered by the other system; expect some services on the failed side to be gone. | Chuck's A-10C Guide, hydraulics |
| 3 | Protect what remains: reduce aggressive maneuvering and plan for degraded braking/gear/flaps depending on the failed side. | A-10C II Flight Manual, hydraulics |
| 4 | Plan the landing early: use emergency brake (accumulator) for braking and auxiliary gear extension if the failed system drives them. | A-10C II Flight Manual, emergency landing |
| 5 | Both systems lost: the flight controls revert to Manual Reversion (MRFCS) - see Manual Reversion. | Chuck's A-10C Guide, MRFCS |

## Recognition Cues

- Hydraulic pressure gauge low/zero on the affected system and a hydraulic caution.
- Loss of a service tied to that system (nosewheel steering, speed brakes, flaps, anti-skid, or normal gear).
- Heavy, mechanical control feel if both systems are lost (manual reversion).

## Decision Points

- One system vs both: degraded-but-normal control vs full manual reversion.
- Which side failed determines what you lose (brakes vs gear vs flaps) and how you plan the landing.
- Land soon with a stable straight-in vs continue if the failure is isolated and controllable.

## DCS Notes

- Emergency brake uses a reserve accumulator; pump/hold as needed and do not expect anti-skid.
- If both systems fail, do not fight the jet - transition to the manual-reversion plan and set up a long straight-in.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS A-10C | Hydraulic systems / MRFCS sections | System split, degraded services, and the manual-reversion path on dual failure. | paraphrased |
| DCS A-10C II Tank Killer Flight Manual (ED) | Emergency procedures - hydraulics / emergency landing | Emergency brake, auxiliary gear extension, and landing planning. | paraphrased (PDF not fetch-verified; from vetted source lead) |

## Conflicts / Open Questions

- Exact per-system service list and ED-manual page locators are pending (PDF exceeds automated fetch size); confirm in-sim which services drop with each side.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| One hydraulic system lost | Fly on the other system; plan for lost brakes/gear/flaps on the failed side; emergency brake and AUX gear as needed. | Chuck's A-10C Guide | paraphrased |
| Both systems lost | Manual reversion: fly smooth, long straight-in, no go-around. | Chuck's A-10C Guide, MRFCS | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased hydraulic-failure checklist grounded in Chuck's A-10C Guide and the ED A-10C II manual. | paraphrased |
