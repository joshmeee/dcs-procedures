---
module: fa-18c
title: Engine Fire - Single Engine
category: Emergency
status: source-checked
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

- Status: `source-checked`
- Source level: `cross-check`
- DCS tested: no
- Operational export: ready for sim-use export; DCS test still recommended

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Engine Fire - Single Engine | Sim-use sequence cross-check. | paraphrased |
| Chuck's F/A-18C Guide | fire detection/suppression and engine systems sections to locate | Systems terminology and DCS cockpit context. | pending exact locator |
| Authorized primary source | engine fire emergency procedure | Final immediate-action wording and branch criteria. | needed |

## Recognition Cues

- Fire warning or engine-specific fire indication.
- Possible abnormal engine instruments, warning/caution/advisory state, or visual/smoke cue.
- Confirm the affected engine before any engine-specific action.

## Immediate Actions

These are original-authored sim-use steps derived from public checklist cross-check material. They are not primary-source checked.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Retard the affected engine throttle fully to the shutoff/off position. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| 2 | Do not try to restart or crank the affected engine while treating the fire. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| 3 | Verify the fire indication before committing to fire-handle/extinguisher actions. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| 4 | If the fire indication remains, use the affected side fire handle/T-handle path. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| 5 | Discharge the fire-extinguishing agent. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| 6 | Recover as a single-engine emergency and land without delay. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |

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
| What is the first engine-specific action? | Shut down the affected engine by retarding its throttle to the off/shutoff position. | FLIGHT Checklist, Engine Fire - Single Engine | source-checked |
| Why is this not export-ready? | The source registry has topic coverage but not an authorized primary locator for each immediate action. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Promoted FLIGHT-derived sim-use sequence per Josh trust-by-default instruction. | source-checked |
