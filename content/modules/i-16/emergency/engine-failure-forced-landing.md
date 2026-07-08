---
module: i-16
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

Compact sim checklist for a dead-stick / forced landing in the I-16 after an engine failure.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide landing/gear sections; no printed dead-stick procedure)
- DCS tested: no

## Recognition Cues

- Power loss / seizure, often after a temperature or overboost excursion; propeller no longer producing usable thrust.
- Descent that cannot be arrested with available power.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the airplane and set up a stable glide toward a suitable field. | general airmanship | paraphrased |
| 2 | Commit early - a taildragger dead-stick has no go-around; the I-16 gear is a slow manual crank, so decide with altitude in hand. | Chuck's Guide, Part 6 Landing (gear crank) | paraphrased |
| 3 | If landing gear-down, start the manual gear crank well out (about 43 turns; begin at least ~60 s from the field) with the Emergency Gear Lock unlocked (forward); many pilots instead land gear-up off-field. | Chuck's Guide, Part 6 Landing | paraphrased |
| 4 | If gear is extended, set the Emergency Gear Lock aft (locked) once the gear is down. | Chuck's Guide, Part 6 Landing | paraphrased |
| 5 | Fly the approach on the I-16's numbers: about 180-200 km/h with gear extension, touchdown near 140 km/h in a three-point attitude. | Chuck's Guide, Part 6 Landing | paraphrased |
| 6 | Flaps as required (often landed flapless to avoid bouncing); keep straight with rudder and use minimal braking. | Chuck's Guide, Part 6 Landing | paraphrased |

## Decision Points

- Restartable/partial power vs. committed dead-stick.
- Gear-down (long manual crank, needs altitude) vs. gear-up off-field arrival.
- Flaps vs. flapless based on surface and bounce risk.

## DCS Notes

- The manual gear crank (~43 turns) is slow - it is not a last-second action; a gear-up landing is often the realistic dead-stick choice off-airport.
- This page is paraphrased from Chuck's Guide landing technique and gear controls; Chuck's does not publish a dedicated dead-stick procedure.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS I-16 Ishak Series 24 | Part 6 Landing (approach/touchdown speeds, manual gear crank, Emergency Gear Lock, three-point technique) | Approach numbers, gear handling, rollout | paraphrased |

## Conflicts / Open Questions

- No dedicated engine-out procedure in Chuck's Guide; needs DCS test of glide performance and gear-crank timing.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine out | Glide to a field (no go-around); gear-up unless altitude allows the ~43-turn crank; approach ~180-200, touchdown ~140 km/h three-point; rudder + minimal brakes. | Chuck's Guide Part 6 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide landing + gear controls; promoted to paraphrased (single-source, adapted from normal-landing numbers). | paraphrased |
