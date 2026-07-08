---
module: fa-18c
title: Engine Fire - Single Engine
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Codex"]
---

# Engine Fire - Single Engine

> For DCS/simulation use only. Not for real-world aviation.

![Engine emergency flow](../images/engine-emergency-flow.svg)

## Purpose

Provide a compact simulator checklist for a suspected or confirmed fire on one F/A-18C engine.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Engine Fire - Single Engine | Sim-use sequence cross-check. | paraphrased |
| Chuck's Guide - DCS F/A-18C Hornet | Part 7 Engine & Fuel Management: "Fire Detection & Suppression System" (section verified in TOC) | Systems terminology, fire-handle/extinguisher context, DCS cockpit flow. | cross-check (section located; exact page pending) |
| ED DCS F/A-18C Early Access Guide | fire detection / engine emergency section | Official cockpit/systems context. | secondary |
| VBF-12 "Emergency of the Day" thread | single-engine fire scenarios | Training emphasis and common failure cases. | cross-check |
| Authorized primary source | engine fire emergency procedure | Final immediate-action wording and branch criteria. | needed |

## Recognition Cues

- Fire warning or engine-specific fire indication.
- Possible abnormal engine instruments, warning/caution/advisory state, or visual/smoke cue.
- Confirm the affected engine before any engine-specific action.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Retard the affected engine throttle fully to the shutoff/off position. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 2 | Do not try to restart or crank the affected engine while treating the fire. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 3 | Verify the fire indication before committing to fire-handle/extinguisher actions. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 4 | If the fire indication remains, use the affected side fire handle/T-handle path. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 5 | Discharge the fire-extinguishing agent. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 6 | Recover as a single-engine emergency and land without delay. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |

## Decision Points

- Fire indication confirmed or suspected false indication.
- Fire clears after the paraphrased action sequence or persists.
- Aircraft remains controllable or requires abandon-aircraft criteria.
- Recovery field/carrier/divert selection after a single-engine emergency.

## Notes / Cautions

- Keep DCS control names separate from source-derived checklist logic.
- Do not combine single-engine fire, dual-engine flameout, and single-engine landing into one kneeboard page until all branches are primary-source-checked.
- Avoid training exact switchology from community pages until it has been reviewed against an authorized source.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Single engine fire | Affected throttle off; no crank/restart; confirm fire; pull affected fire handle if fire persists; discharge agent; land immediately. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| Fire persists | Treat as critical; continue single-engine recovery or transition to ejection criteria if control is lost. | `AUDIT.md` | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Codex | Downgraded status because cross-check sequence lacks primary-source locators and DCS test notes. | paraphrased |
