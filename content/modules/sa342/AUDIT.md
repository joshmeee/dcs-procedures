---
module: sa342
title: SA342 Gazelle Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# SA342 Gazelle Audit

## Current Coverage

| Procedure | Status | Primary Source |
|---|---|---|
| Engine Failure Autorotation | paraphrased | FLIGHT Checklist SA342 page + Chuck's Guide Part 10 |
| Fire | paraphrased | FLIGHT Checklist SA342 page + Chuck's Guide 1.5 |
| Hydraulic / SAS Failure | paraphrased | FLIGHT Checklist SA342 page |
| Tail Rotor / Control Failure | paraphrased | FLIGHT Checklist SA342 page |

## Verified Sources

- FLIGHT Checklist SA342 Gazelle emergency page (https://flightchecklist.app/dcs/sa342-gazelle/emergency) - live, DCS-specific, six emergency cards. Cross-check reliability.
- Chuck's Guide SA-342 (https://chucksguides.com/aircraft/dcs/sa-342/) - ToC verified: Part 8 Engine & Fuel Management (1.5 Engine Fire), Part 9 Principles of Helicopter Flight, Part 10 Autorotation. Secondary corroboration.

## Blockers / Gaps

- Chuck's Guide full PDF exceeds WebFetch 10MB limit; only the HTML ToC was verifiable, so Chuck's supports the autorotation/fire topics but not exact per-step wording (wording taken from FLIGHT Checklist).
- No official ED SA-342 emergency-procedure PDF text was fetch-verifiable.

## Known Conflicts

- None recorded.

## Open Review Tasks

- DCS sim-test the metric speeds, flare heights, and control-force cues before any promotion to `sim-tested`.
- Add module-specific fenestron/cockpit locator visuals.
