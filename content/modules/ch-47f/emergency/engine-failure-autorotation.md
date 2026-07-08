---
module: ch-47f
title: Engine Failure / Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Engine Failure / Autorotation

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a CH-47F engine failure: fly on the remaining engine for a single failure, or autorotate the tandem-rotor aircraft if both engines fail.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - CH-47F Chinook Emergency | "Single Engine Failure" checklist | Single-engine securing and single-engine flight. | paraphrased |
| FLIGHT Checklist - CH-47F Chinook Emergency | "Dual Engine Failure (Autorotation)" checklist | Autorotation entry, Nr management, flare, touchdown. | paraphrased |
| ED CH-47F Early Access Guide (official) | emergency/abnormal procedures section | Authoritative confirmation; exact locators to be added. | official; body unread |

## Recognition Cues

- One engine rolling back or failing: engine-parameter split, torque shift to the good engine, caution/warning.
- Both engines failed: rotor RPM (Nr) decay and developing sink with no thrust response.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Single engine failure: adjust thrust (collective) to maintain Nr. | FLIGHT Checklist, Single Engine Failure | paraphrased |
| 2 | Establish single-engine best airspeed and monitor the remaining engine's torque. | FLIGHT Checklist, Single Engine Failure | paraphrased |
| 3 | Identify and confirm the failed engine; move its ENG COND lever to GND, then STOP. | FLIGHT Checklist, Single Engine Failure | paraphrased |
| 4 | Land as soon as practical on the remaining engine. | FLIGHT Checklist, Single Engine Failure | paraphrased |
| 5 | Dual engine failure: lower thrust (collective) immediately and establish autorotation airspeed. | FLIGHT Checklist, Dual Engine Failure (Autorotation) | paraphrased |
| 6 | Keep Nr (rotor RPM) in the green through the descent. | FLIGHT Checklist, Dual Engine Failure (Autorotation) | paraphrased |
| 7 | Flare at the appropriate altitude, apply thrust to cushion, touch down level with aft gear first, then ENG COND levers STOP. | FLIGHT Checklist, Dual Engine Failure (Autorotation) | paraphrased |

## Decision Points

- Single-engine power available (fly on) versus total power loss (autorotate).
- Nearest suitable landing area within the single-engine or autorotative range.
- Continue recovery versus committing to a run-on/flared touchdown at the best available site.

## Notes / Cautions

- The CH-47F is a tandem-rotor helicopter with no tail rotor; there is no anti-torque failure case (see [Tail Rotor / Control Failure](./tail-rotor-or-control-failure.md) for the drive/control-failure handling instead).
- Confirm ENG COND lever detents (GND/STOP) and single-engine speeds against the ED Early Access Guide and DCS testing before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Single engine failure | Thrust to hold Nr; single-engine best speed; monitor good engine; failed ENG COND lever GND then STOP; land as soon as practical. | FLIGHT Checklist, Single Engine Failure | paraphrased |
| Dual engine failure | Thrust DOWN immediately; autorotation speed; keep Nr green; flare; cushion with thrust; level, aft gear first; ENG COND levers STOP. | FLIGHT Checklist, Dual Engine Failure (Autorotation) | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist CH-47F single- and dual-engine sequences; noted tandem-rotor has no tail rotor. | paraphrased |
