---
module: fw-190-d-9
title: Engine Failure Forced Landing
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure Forced Landing

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a dead-stick / forced landing in the Fw 190 D-9 after an engine failure.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide landing/gear sections; no printed dead-stick procedure)
- DCS tested: no

## Recognition Cues

- Power loss / seizure with rising or abnormal engine temperatures, or a fire; the propeller no longer producing usable thrust.
- Descent that cannot be arrested with available power.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the airplane and trade altitude for a stable glide toward a suitable field. | general airmanship | paraphrased |
| 2 | Pick a landing area early; a taildragger dead-stick has no go-around, so commit before altitude is spent. | Chuck's Guide, Part 6 Landing | paraphrased |
| 3 | If the gear cannot extend normally, use the Landing Gear Emergency Release handle. | Chuck's Guide, Part 3 cockpit (Landing Gear Emergency Release handle) | paraphrased |
| 4 | Fly the approach on the D-9's normal numbers: about 220 km/h on approach, ~200 km/h over the threshold, touchdown ~160-180 km/h in a three-point attitude. | Chuck's Guide, Part 6 Landing | paraphrased |
| 5 | Flaps as required (30 deg reduces aft-stick force; some pilots land flapless to avoid bouncing); do not add power expecting a bounce recovery. | Chuck's Guide, Part 6 Landing | paraphrased |
| 6 | After touchdown, keep straight with small rudder, tap brakes gently as rudder authority fades, and declare the emergency if able. | Chuck's Guide, Part 6 Landing | paraphrased |

## Decision Points

- Restartable/partial power vs. committed dead-stick (no go-around).
- Normal gear extension vs. emergency release; gear-down vs. gear-up field arrival.
- Flaps vs. flapless based on field length and bounce risk.

## DCS Notes

- This is paraphrased from Chuck's Guide landing technique and the emergency gear-release handle; Chuck's does not publish a dedicated dead-stick procedure, so treat the numbers as normal-landing references adapted to a power-off arrival.
- The D-9 is a taildragger - directional control on rollout relies on rudder, then gentle braking.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora | Part 6 Landing (approach/threshold/touchdown speeds, flap and rollout technique); Part 3 cockpit (Landing Gear Emergency Release handle) | Approach numbers, emergency gear, rollout | paraphrased |

## Conflicts / Open Questions

- No dedicated engine-out procedure in Chuck's Guide; needs DCS test of glide performance and emergency gear behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine out | Glide to a field (no go-around); emergency gear release if needed; approach ~220, threshold ~200, touchdown ~160-180 km/h three-point; rudder then gentle brakes. | Chuck's Guide Part 6 / Part 3 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide landing + emergency gear-release; promoted to paraphrased (single-source, adapted from normal-landing numbers). | paraphrased |
