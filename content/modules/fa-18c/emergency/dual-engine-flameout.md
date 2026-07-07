---
module: fa-18c
title: Dual Engine Flameout
category: Emergency
status: paraphrased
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

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Confirms dual engine flameout is a common emergency topic. | cross-check only |
| NapaPilot81 Combat Fundamentals Guide | engine failure / emergency principles sections to locate | Topic coverage and emergency-training context. | pending exact locator |
| Authorized primary source | dual flameout / airstart section | Restart envelope, exact actions, and ejection criteria. | needed |

## Recognition Cues

- Loss or severe degradation of thrust on both engines.
- Engine instruments inconsistent with powered flight.
- Energy state becomes the controlling constraint.

## Immediate Actions

These are structural placeholders only.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Maintain controlled flight and preserve usable airspeed. | contributor-authored; primary source needed | needs-source |
| 2 | Confirm both engines are affected. | primary source needed | needs-source |
| 3 | Determine whether the aircraft is inside the source-checked restart envelope. | primary source needed | needs-source |
| 4 | Attempt only the source-checked restart path that matches the condition. | primary source needed | needs-source |
| 5 | If restart/recovery criteria are not met, transition to abandon-aircraft criteria. | primary source needed | needs-source |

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
| What is still missing? | Primary-source restart envelope and abandon-aircraft thresholds. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from topic stub and explicitly blocked unverified restart details. | paraphrased |
