---
module: f-16c
title: Electrical Failure (EPU)
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Electrical Failure (EPU)

> For DCS/simulation use only. Not for real-world aviation.

The F-16C's emergency electrical (and hydraulic) backup is the Emergency Power Unit (EPU). When main and standby generator power is lost, the EPU is designed to activate (AUTO) and carry essential loads using hydrazine — a limited, hazardous fuel supply. This page covers the EPU-centered response; a dedicated total-electrical-failure checklist beyond EPU was not located in a verified source.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Confirm the EPU is on / running (EPU light CHECK ON). | FLIGHT Checklist, F-16C Emergency — EPU Activation |
| 2 | Recognize the EPU runs on hydrazine with a limited duration (source-cited about 10 minutes max). | FLIGHT Checklist, F-16C Emergency — EPU Activation |
| 3 | Do not shut the EPU down in flight while it is carrying emergency loads. | FLIGHT Checklist, F-16C Emergency — EPU Activation |
| 4 | Land immediately at the nearest suitable runway. | FLIGHT Checklist, F-16C Emergency — EPU Activation |
| 5 | After landing, notify ground crew because hydrazine is a hazmat concern. | FLIGHT Checklist, F-16C Emergency — EPU Activation |

## Recognition Cues

- Electrical warnings/cautions; loss of main and/or standby generator.
- EPU / GEN or EPU PMG indications; EPU running.
- Avionics/systems dropping to essential-bus behavior.

## Decision Points

- EPU activated and holding, or failing to carry loads — plan the landing accordingly.
- Nearest suitable runway within the EPU's limited hydrazine duration.
- Whether the electrical loss is also affecting hydraulics/flight controls (cross-check hydraulic failure).

## DCS Notes

- The DCS F-16C models the EPU panel with EPU GEN and EPU PMG lights; per the ED manual, illumination indicates the criteria for EPU activation are met. Confirm the current build's auto-activation logic in-sim.
- The EPU can also supply emergency hydraulic power; if flight controls are affected, cross-check the [Hydraulic Failure](./hydraulic-failure.md) page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist — F-16C Viper Emergency | flightchecklist.app/dcs/f-16c-viper/emergency — "EPU Activation" | EPU response sequence, hydrazine duration, land-immediately guidance. | paraphrased |
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — "EPU (Emergency Power Unit)" | EPU system explanation and DCS panel context. | paraphrased |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ — EPU panel (EPU GEN / EPU PMG lights) | Official EPU panel behavior context (page verified; full emergency section not read directly). | paraphrased |

## Conflicts / Open Questions

- Sources cover EPU activation but not a distinct "total electrical failure" immediate-action checklist (main + standby generator loss steps); that gap remains open.
- The ~10 minute hydrazine duration comes from the FLIGHT Checklist page and was not confirmed against the official ED manual or in-sim testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Electrical loss / EPU running | Confirm EPU ON; do not shut it off in flight; land immediately (hydrazine ~10 min); tell ground crew (hazmat). | FLIGHT Checklist — EPU Activation | paraphrased |
| EPU fails to hold loads | Treat as a worsening emergency; plan nearest-field recovery or ejection per control state. | AUDIT.md (gap) | source-located |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from starter to checklist-first around verified EPU content; noted missing dedicated electrical-failure checklist. | paraphrased |
