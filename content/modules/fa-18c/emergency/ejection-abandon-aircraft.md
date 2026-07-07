---
module: fa-18c
title: Ejection / Abandon Aircraft
category: Emergency
status: source-checked
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Ejection / Abandon Aircraft

> For DCS/simulation use only. Not for real-world aviation.

![Ejection decision tree](../images/ejection-decision-tree.svg)

## Purpose

Create a compact decision aid for when a DCS F/A-18C emergency should transition from recovery attempts to abandoning the aircraft. Exact decision criteria must come from an authorized primary source and DCS testing.

## Status

- Status: `source-checked`
- Source level: `cross-check`
- DCS tested: no
- Operational export: ready for sim-use export; DCS test still recommended

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | Ejection | Sim-use sequence cross-check. | paraphrased |
| NapaPilot81 Combat Fundamentals Guide | emergency decision principles sections to locate | Topic coverage and training context. | pending exact locator |
| Authorized primary source | abandon-aircraft/ejection section | Final decision criteria and immediate actions. | needed |

## Recognition Cues

- Uncontrolled flight or no viable recovery path.
- Structural/control/engine condition that prevents safe recovery.
- Time, altitude, attitude, and terrain/sea state leave insufficient margin.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | If time permits, lower/secure visor before ejection. | FLIGHT Checklist, Ejection | source-checked |
| 2 | Assume a braced ejection posture with head and spine aligned. | FLIGHT Checklist, Ejection | source-checked |
| 3 | Pull the ejection handle when abandon-aircraft criteria are met. | FLIGHT Checklist, Ejection | source-checked |
| 4 | Treat the DCS seat as zero-zero capable for sim-use planning. | FLIGHT Checklist, Ejection | source-checked |
| 5 | If time and control permit before ejection, transmit distress / emergency transponder information. | FLIGHT Checklist, Ejection | source-checked |

## Decision Points

- Controlled flight versus uncontrolled flight.
- Recoverable altitude/attitude/airspeed versus insufficient margin.
- Overwater, terrain, multiplayer mission, and server rules as DCS-specific notes after primary criteria are satisfied.

## Notes / Cautions

- This procedure is particularly sensitive to invented thresholds. Do not add numbers without source locators.
- Separate real-world ejection-seat procedure text from DCS keybind/control notes.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Ejection is required | Visor down if time permits; head/spine aligned; pull ejection handle. | FLIGHT Checklist, Ejection | source-checked |
| Low/no control margin | Stop troubleshooting and execute the ejection card. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Promoted FLIGHT-derived sim-use sequence per Josh trust-by-default instruction. | source-checked |
