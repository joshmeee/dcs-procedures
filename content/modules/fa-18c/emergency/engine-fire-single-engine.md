---
module: fa-18c
title: Engine Fire - Single Engine
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Engine Fire - Single Engine

> For DCS/simulation use only. Not for real-world aviation.

![Engine emergency flow](../images/engine-emergency-flow.svg)

## Purpose

Provide a compact simulator checklist structure for a suspected or confirmed fire on one F/A-18C engine. This file is not ready for operational export because immediate-action wording still needs an authorized primary emergency-procedure source.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Confirms engine fire is a common checklist topic and gives rough procedure scope. | cross-check only |
| Chuck's F/A-18C Guide | fire detection/suppression and engine systems sections to locate | Systems terminology and DCS cockpit context. | pending exact locator |
| Authorized primary source | engine fire emergency procedure | Final immediate-action wording and branch criteria. | needed |

## Recognition Cues

- Fire warning or engine-specific fire indication.
- Possible abnormal engine instruments, warning/caution/advisory state, or visual/smoke cue.
- Confirm the affected engine before any engine-specific action.

## Immediate Actions

These are authored placeholders showing the intended checklist shape. They must be replaced or promoted only after primary-source review.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Maintain aircraft control and stabilize the flight path before running the checklist. | contributor-authored; primary source needed | needs-source |
| 2 | Identify and confirm the affected engine. | FLIGHT Checklist topic context; primary source needed | needs-source |
| 3 | Execute source-checked fire/shutdown actions for the affected engine. | primary source needed | needs-source |
| 4 | Assess whether the fire indication clears. | primary source needed | needs-source |
| 5 | If the fire persists or controllability is lost, transition to the source-checked abandon-aircraft decision aid. | primary source needed | needs-source |

## Decision Points

- Fire indication confirmed or suspected false indication.
- Fire clears after source-checked action or persists.
- Aircraft remains controllable or requires abandon-aircraft criteria.
- Recovery field/carrier/divert selection after a single-engine emergency.

## Notes / Cautions

- Keep DCS control names separate from source-derived checklist logic.
- Do not combine single-engine fire, dual-engine flameout, and single-engine landing into one kneeboard page unless all branches are source-checked.
- Avoid training exact switchology from community pages until it has been reviewed against an authorized source.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| What is the first priority in an engine fire indication? | Control the aircraft and confirm the affected engine before engine-specific actions. | contributor-authored; primary source needed | needs-source |
| Why is this not export-ready? | The source registry has topic coverage but not an authorized primary locator for each immediate action. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from stub using cross-check sources and added blocked-action audit. | paraphrased |
