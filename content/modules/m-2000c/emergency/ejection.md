---
module: m-2000c
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for abandoning the M-2000C when recovery is no longer viable.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide; ejection is the escape branch of the fire procedures)
- DCS tested: no

## Recognition Cues

- Persistent engine or afterburner fire (SEC or PC fire light stays lit after fuel shutoff).
- Loss of controllability, unrecoverable flameout at low altitude, or structural/flight-control failure.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Decide early: if the fire light stays illuminated or control is lost, commit to ejection rather than continuing. | Chuck's Guide, Part 7 sec. 1.11 (eject as soon as possible) | paraphrased |
| 2 | If time allows, reduce speed and wings-level the aircraft, and point it away from friendly/populated areas. | general airmanship | paraphrased |
| 3 | Assume a good posture (upright, head back) and pull the ejection handle. | Chuck's Guide, Part 3 cockpit (ejection seat) | paraphrased |
| 4 | The Mirage's zero-zero seat is designed to work at zero altitude and zero airspeed; do not delay for airspeed if the situation is critical. | Chuck's Guide, Part 3 cockpit (zero-zero seat) | paraphrased |
| 5 | If workload allows, make a MAYDAY call with position and intentions before ejecting. | general airmanship | paraphrased |

## Decision Points

- Recoverable emergency vs. commit-to-eject (persistent fire, lost control, ground rush).
- Time available for a distress call and aircraft heading vs. immediate ejection.

## DCS Notes

- Zero-zero capability means a successful ejection does not depend on minimum speed/altitude, but a stable, upright attitude improves the outcome.
- The ejection procedures here are the escape branch referenced by the engine-fire procedure; Chuck's Guide describes the seat rather than a numbered handle-pull checklist.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C | Part 3, Cockpit & Equipment - Zero-Zero Ejection Seat; Part 7 sec. 1.11 "eject as soon as possible" branch | Ejection decision trigger and seat capability | paraphrased |

## Conflicts / Open Questions

- No conflict found. Exact handle mechanism and DCS keybind behavior need a test note.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Commit to eject | Persistent fire or lost control -> wings level, decelerate if able, upright posture, pull handle; zero-zero seat. | Chuck's Guide Part 3 / Part 7 sec. 1.11 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide ejection-seat and fire-procedure branch; promoted to paraphrased. | paraphrased |
