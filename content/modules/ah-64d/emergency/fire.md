---
module: ah-64d
title: Fire
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Fire

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for an engine or APU compartment fire in the AH-64D.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Confirm the fire location from the voice warning and the illuminated fire warning/discharge indication. | AH-64D official docs, fire detection |
| 2 | Reduce/secure the affected engine or APU as required for the fire location. | Chuck's AH-64D Guide, engines |
| 3 | Press the indicated fire-suppression discharge button to release agent into the affected compartment. | AH-64D official docs, fire suppression |
| 4 | Verify the fire indication clears; a reserve discharge may be available if it persists. | AH-64D official docs, fire suppression |
| 5 | If the fire persists or the aircraft becomes hard to control, land immediately (running or autorotative landing as conditions allow). | Chuck's AH-64D Guide, autorotation |

## Recognition Cues

- Voice warning announcing the fire location (engine 1/2 or APU) plus a fire warning light.
- Fire warning lights indicate which discharge button to press.
- Secondary cues: rising TGT, torque loss, smoke, or vibration on the affected side.

## Decision Points

- Single-compartment fire that clears after discharge vs a persistent/spreading fire.
- Affected engine still usable at reduced power vs shut down and continue OEI.
- Continue to a field vs immediate landing if the fire does not go out.

## DCS Notes

- Fire warning presents as both an audio callout and lit buttons; press the lit discharge button rather than hunting through menus.
- Confirm which engine before securing power so the good engine is not shut down by mistake.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS AH-64D official documentation (ED HTML mirror) | Fire detection & suppression | Voice-warning behavior, fire lights, and discharge-button logic. | paraphrased |
| Chuck's Guide - DCS AH-64D | Part 8 - Engines; Part 10 - Autorotation | Engine securing and immediate-landing options if the fire persists. | paraphrased |

## Conflicts / Open Questions

- Number of available agent discharges and reserve behavior need exact manual locators and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Fire warning | Confirm location by voice/lights; secure affected engine/APU; press the lit discharge button. | AH-64D official docs, fire | paraphrased |
| Fire persists | Land immediately; running or autorotative landing as control allows. | Chuck's AH-64D Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased checklist grounded in ED documentation fire-suppression behavior and Chuck's AH-64D Guide. | paraphrased |
