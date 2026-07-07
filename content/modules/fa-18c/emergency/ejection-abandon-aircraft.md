---
module: fa-18c
title: Ejection / Abandon Aircraft
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Ejection / Abandon Aircraft

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Create a compact decision aid for when a DCS F/A-18C emergency should transition from recovery attempts to abandoning the aircraft. Exact decision criteria must come from an authorized primary source and DCS testing.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Confirms ejection is a common emergency topic. | cross-check only |
| NapaPilot81 Combat Fundamentals Guide | emergency decision principles sections to locate | Topic coverage and training context. | pending exact locator |
| Authorized primary source | abandon-aircraft/ejection section | Final decision criteria and immediate actions. | needed |

## Recognition Cues

- Uncontrolled flight or no viable recovery path.
- Structural/control/engine condition that prevents safe recovery.
- Time, altitude, attitude, and terrain/sea state leave insufficient margin.

## Immediate Actions

These are decision-aid placeholders only.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Assess controllability and recovery margin. | contributor-authored; primary source needed | needs-source |
| 2 | Compare condition against source-checked abandon-aircraft criteria. | primary source needed | needs-source |
| 3 | Stop troubleshooting when criteria require immediate ejection. | primary source needed | needs-source |
| 4 | Execute source-checked ejection/abandon-aircraft action. | primary source needed | needs-source |

## Decision Points

- Controlled flight versus uncontrolled flight.
- Recoverable altitude/attitude/airspeed versus insufficient margin.
- Overwater, terrain, multiplayer mission, and server rules as DCS-specific notes after primary criteria are satisfied.

## Notes / Cautions

- This procedure is particularly sensitive to invented thresholds. Do not add numbers without source locators.
- Separate real-world ejection-seat procedure text from DCS keybind/control notes.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| What is the point of an ejection decision aid? | To stop troubleshooting when the aircraft is outside recovery criteria. | contributor-authored; primary source needed | needs-source |
| Why are numeric thresholds blocked? | They must be source-checked and DCS-tested before training use. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from topic stub and blocked unverified thresholds. | paraphrased |
