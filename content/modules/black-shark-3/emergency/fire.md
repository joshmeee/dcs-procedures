---
module: black-shark-3
title: Fire
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Fire

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a suspected or confirmed engine fire on the Ka-50.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency | "Engine Fire - Single Engine" checklist | Sim-use fire response sequence. | paraphrased |
| Chuck's Guide - DCS Ka-50 | Part 8 (Engines & Ancillary Systems) Section 7 - Fire Protection | Fire-protection system description and cockpit controls. | section locator verified; body not extracted |

## Recognition Cues

- Fire warning/indication for a specific engine, possibly with abnormal engine parameters.
- Visible flame, smoke, or rising temperature associated with the affected engine bay.
- Confirm which engine is affected before any engine-specific shutoff action.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Move the affected engine throttle to OFF / shutoff. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 2 | Shut off fuel to the affected engine. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 3 | Activate the fire-suppression / extinguisher system for the affected side. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 4 | Confirm the fire is out; if flames persist, prepare for ejection. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| 5 | Recover on the remaining engine and land as soon as possible. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |

## Decision Points

- Fire confirmed versus a suspected false indication before committing to shutoff.
- Fire clears after suppression, versus persists (drives the ejection decision).
- Land on the remaining engine, versus abandon-aircraft criteria if fire spreads or control is lost.

## Notes / Cautions

- Do not attempt to restart or crank the affected engine while treating the fire.
- Locate the exact fire-suppression control names against Chuck's Fire Protection section (Part 8 §7) and the module manual before export.
- Confirm all steps against DCS testing; suppression modeling may differ from the community checklist.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Engine fire | Affected throttle OFF; fuel OFF (affected); fire suppression DISCHARGE; confirm out; if flames persist prepare ejection; land on remaining engine. | FLIGHT Checklist, Engine Fire - Single Engine | paraphrased |
| Fire persists | Treat as critical; continue single-engine recovery or transition to ejection if control is lost. | FLIGHT Checklist, Ka-50 Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist Ka-50 engine-fire sequence; added Chuck's Fire Protection section as locator. | paraphrased |
