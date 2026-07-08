---
module: c-130j
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a C-130J in-flight engine fire or engine failure. The C-130J flies on its remaining engines; the priority is to secure the affected engine and continue.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - C-130J Emergency | "Engine Fire - In Flight" checklist | Sim-use engine-fire securing sequence. | paraphrased |
| FLIGHT Checklist - C-130J Emergency | "Engine Failure - In Flight" checklist | Sim-use engine-failure securing and asymmetry handling. | paraphrased |

## Recognition Cues

- Engine fire warning/indication, abnormal engine parameters, or visible flame/smoke on one nacelle.
- Engine rollback or flameout: loss of thrust and yaw toward the failed side.
- Asymmetric thrust requiring rudder input to hold heading.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Retard the affected engine throttle to idle. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 2 | Close the affected engine fuel cutoff. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 3 | For fire: pull the affected engine fire handle and discharge extinguisher agent 1; if the fire persists, wait ~30 s and discharge agent 2. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 4 | For failure without fire: feather the affected propeller. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 5 | Trim rudder for the asymmetry and add power on the remaining engines. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 6 | Turn off bleed air from the affected engine (fire case). | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 7 | Confirm the fire is out; declare the emergency and land at the nearest suitable airfield. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |

## Decision Points

- Fire present (fire-handle/extinguisher path) versus failure only (feather and secure).
- Able to hold altitude on remaining engines versus declaring an emergency descent/diversion.
- Continue to nearest airfield versus forced landing (see [Engine Out Landing](./engine-out-landing.md)).

## Notes / Cautions

- Confirm the exact fire-handle, fuel-cutoff, feather, and bleed-air control names against the mod's checklist/manual before export.
- Extinguisher agent count and 30 s interval are community sim-use figures; validate in DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Engine fire | Affected throttle idle; fuel cutoff; fire handle PULL; agent 1 DISCHARGE; if persists wait ~30 s, agent 2; bleed air OFF; confirm out; land nearest. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| Engine failure (no fire) | Affected throttle idle; fuel cutoff; propeller FEATHER; rudder trim; add power remaining engines; land as soon as practical. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist C-130J engine-fire and engine-failure sequences. | paraphrased |
