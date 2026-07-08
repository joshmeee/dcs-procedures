---
module: f-5e
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Alternate (gravity/airload) extension of the F-5E landing gear when the normal extension system fails.

## Recognition Cues

- Gear fails to extend or lock via the normal landing gear lever.
- Missing/incomplete down-and-locked indications, or a known hydraulic/electrical failure affecting normal extension.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Slow to a safe gear-extension speed and confirm the normal system has actually failed. | Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99 / p.265) | paraphrased |
| 2 | Pull the landing gear alternate release D-handle (left of the instrument panel). | Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99) | paraphrased |
| 3 | This deenergizes the gear hydraulic/electrical systems and releases the main gear uplocks, inboard door locks, nose gear, and nose gear forward door so the gear falls under gravity and airloads. | Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99) | paraphrased |
| 4 | Apply a positive-G maneuver to help the gear lock down. | Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99, WARNING) | paraphrased |
| 5 | Check for down-and-locked; expect gear doors to remain open and nosewheel steering to be inoperative after landing. | Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99, NOTE) | paraphrased |

## Decision Points

- Normal extension truly failed vs. an indication fault.
- After alternate extension, plan a no-nosewheel-steering rollout and possibly degraded/no normal braking.
- If gear will not lock down, weigh a controlled landing configuration against divert/ejection criteria.

## DCS Notes

- Alternate release D-handle default keybind per the manual: LCtrl+LShift+8.
- Caution: an improperly stowed handle (not fully in) can block normal retraction/extension or cause loss of nosewheel steering.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS F-5E-3 Flight Manual (Eagle Dynamics) | Landing Gear Alternate Extension p.99 (systems) and p.265 (emergency section) | Primary alternate-extension procedure, keybind, warnings, and post-landing notes. | paraphrased |

## Conflicts / Open Questions

- None. Single procedure source (official manual).

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Gear won't extend normally | Slow down; pull alternate release D-handle; positive-G to lock; check down-and-locked; expect doors open + no nosewheel steering. | Official F-5E Manual p.99 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official DCS F-5E manual Landing Gear Alternate Extension section with page locators. | paraphrased |
