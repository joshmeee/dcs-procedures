---
module: fa-18c
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: urgent
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Build a source-backed simulator checklist for hydraulic-system failure indications, affected systems, flight-control implications, and recovery planning.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Confirms hydraulic failure is a common emergency topic. | cross-check only |
| Chuck's F/A-18C Guide | flight control / hydraulic system sections to locate | Systems context and terminology. | pending exact locator |
| Authorized primary source | hydraulic failure emergency section | Final indications, actions, and recovery limits. | needed |

## Recognition Cues

- Hydraulic pressure or caution/advisory indication.
- Flight-control, landing-gear, brake, nosewheel steering, or other subsystem effects, depending on failure scope.
- Control feel or response that differs from normal DCS behavior.

## Immediate Actions

These are authored structure, not a final checklist.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Identify which hydraulic system or subsystem is affected. | primary source needed | needs-source |
| 2 | Confirm aircraft controllability. | contributor-authored; primary source needed | needs-source |
| 3 | Review source-checked landing, gear, brake, and steering implications. | primary source needed | needs-source |
| 4 | Plan recovery using the source-checked degraded-system constraints. | primary source needed | needs-source |

## Decision Points

- Single-system versus multi-system failure.
- Flight controls normal enough to continue versus immediate recovery/divert.
- Gear/brake/steering limitations for landing.
- Carrier recovery versus field recovery.

## Notes / Cautions

- Separate real F/A-18C system design from DCS-modeled behavior when they differ.
- Add a DCS version note after testing because damage modeling and systems depth can change.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| What should a hydraulic failure checklist separate? | Indications, affected subsystems, aircraft controllability, and recovery constraints. | contributor-authored; primary source needed | needs-source |
| What is the main current blocker? | Primary-source detail on affected systems and recovery constraints. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from topic stub and separated indication/action/recovery categories. | paraphrased |
