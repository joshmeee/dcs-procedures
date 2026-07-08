---
module: fa-18c
title: Dual Engine Flameout
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Codex"]
---

# Dual Engine Flameout

> For DCS/simulation use only. Not for real-world aviation.

![Engine emergency flow](../images/engine-emergency-flow.svg)

## Purpose

Build a simulator decision aid for dual engine flameout, restart assessment, recovery, and abandon-aircraft criteria. The exact restart envelope and immediate actions remain blocked pending an authorized primary source.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Dual Engine Flameout | Sim-use sequence cross-check. | paraphrased |
| Chuck's Guide - DCS F/A-18C Hornet | Part 7 Engine & Fuel Management: "Engine Relight Procedure" (section verified in TOC) | Airstart/relight sequence and restart-envelope cross-check. | cross-check (section located; exact page pending) |
| NapaPilot81 Combat Fundamentals Guide | engine failure / emergency principles sections to locate | Topic coverage and emergency-training context. | pending exact locator |
| VBF-12 "Emergency of the Day" thread | flameout / restart scenarios | Training emphasis and common failure cases. | cross-check |
| Authorized primary source | dual flameout / airstart section | Restart envelope, exact actions, and ejection criteria. | needed |

## Recognition Cues

- Loss or severe degradation of thrust on both engines.
- Engine instruments inconsistent with powered flight.
- Energy state becomes the controlling constraint.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Establish and hold approximately 250 KIAS while assessing restart options. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 2 | Confirm altitude is below the windmill-start limit before relying on that path. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 3 | Cycle the throttles from off/cutoff back to idle as the restart attempt requires. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 4 | Monitor engine spool-up and wait for a usable N2/RPM rise before assuming relight. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 5 | If windmill relight does not occur, transition to the APU-assisted start path. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 6 | If the aircraft is low and uncontrolled, prepare to abandon the aircraft. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |

## Decision Points

- Controlled versus uncontrolled flight.
- Sufficient altitude/airspeed for restart attempt.
- Restart succeeds, restart fails, or ejection criteria are met.
- Field/carrier recovery if one or both engines recover.

## Notes / Cautions

- Do not invent airspeed, altitude, or time thresholds.
- This procedure should not be promoted until a reviewer confirms restart logic against a primary source and then tests DCS behavior.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Dual engine flameout | Hold 250 KIAS; confirm windmill-start altitude window; throttle off then idle; monitor N2/RPM; use APU start if no relight. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| Low and uncontrolled | Prepare for ejection. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Codex | Downgraded status because restart logic lacks primary-source locator and DCS test notes. | paraphrased |
