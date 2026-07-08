---
module: jf-17
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a JF-17 Hydraulic System 1 or System 2 failure, and the landing consequences of each.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official JF-17 flight manual)
- DCS tested: no

## Recognition Cues

- HYD LOW red warning light (warning light box 2) at low system pressure (about < 2000 PSI), with a "HYDRAULIC LOW" voice cue on a System 1 loss.
- The emergency electro-hydraulic pump starts automatically and the EMER HYD green light illuminates.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; identify System 1 vs. System 2 from the pressure indication (P1/P2) and warning lights. | JF-17 manual, sec. 3.1.3 / 3.1.4 | paraphrased |
| 2 | Cease the mission, minimize maneuvering, and return immediately. | JF-17 manual, sec. 3.1.3 / 3.1.4 | paraphrased |
| 3 | Confirm the EMER HYD (emergency electro-hydraulic pump) green light - it should auto-start and back up flight controls (aileron, stabilator, rudder). | JF-17 manual, sec. 1.4 hydraulic system; 3.1.3/3.1.4 | paraphrased |
| 4 | System 2 failure: lower the landing gear on the emergency system (see [landing-gear-emergency.md](./landing-gear-emergency.md)), fly without the decelerator, and land at ~160 knots. | JF-17 manual, sec. 3.1.3 | paraphrased |
| 5 | System 2 failure: after landing, brake sharply (normal wheel braking is degraded). | JF-17 manual, sec. 3.1.3 | paraphrased |
| 6 | System 1 failure: verify System 2 pressure is normal, then extend gear and flaps normally and brake normally after landing. | JF-17 manual, sec. 3.1.4 | paraphrased |

## Decision Points

- System 1 vs. System 2 - System 2 loss drives emergency gear extension and a fast, sharp-braking landing; System 1 loss usually allows normal gear/flaps if System 2 is healthy.
- Confirm the emergency pump carried the flight controls before continuing.

## DCS Notes

- The EMG HYD switch should already be ON before takeoff so the emergency pump can auto-cover a failure.
- System 2 normally powers the landing gear; its loss is why emergency gear extension is part of the System 2 flow.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official, EN) | Ch. III sec. 3.1.3 (HYD 2 failure), 3.1.4 (HYD 1 failure); Ch. I sec. 1.4 hydraulic system | Recognition, emergency-pump behavior, per-system landing consequences | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of pressure thresholds and landing behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| HYD 2 low | Cease mission, minimize maneuvers, RTB; emergency gear extension; no decelerator; land ~160 kt; brake sharply. | JF-17 manual sec. 3.1.3 | paraphrased |
| HYD 1 low | Confirm EMER HYD green; check System 2 normal; gear/flaps normal; brake normally. | JF-17 manual sec. 3.1.4 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from official manual sec. 1.4 + 3.1.3/3.1.4; promoted to paraphrased. | paraphrased |
