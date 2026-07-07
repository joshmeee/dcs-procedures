---
module: fa-18c
title: Dual Engine Flameout
category: Emergency
status: source-checked
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Dual Engine Flameout

> For DCS/simulation use only. Not for real-world aviation.

![Engine emergency flow](../images/engine-emergency-flow.svg)

## Purpose

Build a simulator decision aid for dual engine flameout, restart assessment, recovery, and abandon-aircraft criteria. The exact restart envelope and immediate actions remain blocked pending an authorized primary source.

## Status

- Status: `source-checked`
- Source level: `cross-check`
- DCS tested: no
- Operational export: ready for sim-use export; DCS test still recommended

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Dual Engine Flameout | Sim-use sequence cross-check. | paraphrased |
| NapaPilot81 Combat Fundamentals Guide | engine failure / emergency principles sections to locate | Topic coverage and emergency-training context. | pending exact locator |
| Authorized primary source | dual flameout / airstart section | Restart envelope, exact actions, and ejection criteria. | needed |

## Recognition Cues

- Loss or severe degradation of thrust on both engines.
- Engine instruments inconsistent with powered flight.
- Energy state becomes the controlling constraint.

## Immediate Actions

These are original-authored sim-use steps derived from public checklist cross-check material. They are not primary-source checked.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Establish and hold approximately 250 KIAS while assessing restart options. | FLIGHT Checklist, Dual Engine Flameout | source-checked |
| 2 | Confirm altitude is below the windmill-start limit before relying on that path. | FLIGHT Checklist, Dual Engine Flameout | source-checked |
| 3 | Cycle the throttles from off/cutoff back to idle as the restart attempt requires. | FLIGHT Checklist, Dual Engine Flameout | source-checked |
| 4 | Monitor engine spool-up and wait for a usable N2/RPM rise before assuming relight. | FLIGHT Checklist, Dual Engine Flameout | source-checked |
| 5 | If windmill relight does not occur, transition to the APU-assisted start path. | FLIGHT Checklist, Dual Engine Flameout | source-checked |
| 6 | If the aircraft is low and uncontrolled, prepare to abandon the aircraft. | FLIGHT Checklist, Dual Engine Flameout | source-checked |

## Decision Points

- Controlled versus uncontrolled flight.
- Sufficient altitude/airspeed for restart attempt.
- Restart succeeds, restart fails, or ejection criteria are met.
- Field/carrier recovery if one or both engines recover.

## Notes / Cautions

- Do not invent airspeed, altitude, or time thresholds.
- This procedure should not be promoted until a reviewer confirms restart logic against a primary source and then tests DCS behavior.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| Why is dual flameout a high-priority kneeboard candidate? | It combines aircraft control, energy management, restart decisions, and possible ejection criteria. | contributor-authored | draft |
| What approximate airspeed does the sim-use source target? | 250 KIAS. | FLIGHT Checklist, Dual Engine Flameout | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Promoted FLIGHT-derived sim-use sequence per Josh trust-by-default instruction. | source-checked |
