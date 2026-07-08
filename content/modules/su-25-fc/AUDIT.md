---
module: su-25-fc
title: Su-25 FC Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Su-25 FC Audit

## Current Coverage

| Procedure | Status | Primary Source |
|---|---|---|
| Engine Fire / Failure | paraphrased | FLIGHT Checklist Su-25A (Engine Fire + Single Engine + Dual Flameout cards) |
| Flight Control Damage | paraphrased | FLIGHT Checklist Su-25A (Hydraulic Failure + Battle Damage cards) |
| Landing Gear Emergency | paraphrased | FLIGHT Checklist Su-25A (Hydraulic Failure card - emergency gear extension) |
| Ejection | paraphrased | FLIGHT Checklist Su-25A (Ejection card) |

## Verified Sources

- FLIGHT Checklist Su-25A Frogfoot emergency page (https://flightchecklist.app/dcs/su-25a/emergency) - live, six DCS-specific emergency cards. Cross-check reliability. Same airframe as this repo's `su-25-fc` module.

## Blockers / Gaps

- ED Su-25 Flaming Cliffs and FC3 flight manual PDFs exceed the WebFetch 10MB limit; content not fetch-verifiable this pass. Kept as blocked primary leads.
- No Chuck's Guide exists for the Su-25 FC module.
- Landing gear: the FLIGHT Checklist folds gear emergencies into the Hydraulic Failure card; there is no standalone gear card, so that page relies on the hydraulic-failure gear-extension steps.
- All four procedures rest on a single verified source (FLIGHT Checklist). A DCS sim-test or an ED-manual locator would strengthen them.

## Known Conflicts

- None recorded.

## Open Review Tasks

- Obtain a readable ED Su-25/FC3 manual to add primary-source locators (especially exact restart and ejection envelopes).
- DCS sim-test single-engine handling speed, dual-flameout restart altitude, emergency gear/brake behavior, and ejection parameters.
- Add module-specific keybind reference (fuel cocks, emergency gear, ejection).
