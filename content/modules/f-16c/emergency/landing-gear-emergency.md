---
module: f-16c
title: Landing Gear Emergency
category: Emergency
status: source-located
severity: critical
source_level: none
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

Status is intentionally held at `source-located`. No verified source containing a DCS F-16C alternate/manual gear-extension procedure was located during this research pass. The real F-16 uses an alternate landing gear (ALT GEAR) handle for manual gear extension when normal extension fails, but the specific in-sim steps were not confirmed from an accessible, verified source. Do not treat the outline below as a checklist until a source is attached.

## What Is Known (unverified for DCS specifics)

- The F-16 has an alternate/emergency gear-extension handle intended for manual gear down when the normal system fails.
- The FLIGHT Checklist F-16C emergency page does not include a landing-gear procedure.
- Chuck's Guide F-16CM has a Landing section (Part 6), but its coverage of alternate gear extension was not verified in this pass (the guide PDF exceeded the fetch size limit and could not be read directly).

## Recognition Cues (generic, unverified)

- Gear-unsafe / gear-disagree indications after selecting gear down.
- Missing "three green" (or module-equivalent) down-and-locked indication.
- Gear handle position not matching indicated gear state.

## Decision Points (generic, unverified)

- Normal extension failed — attempt alternate/manual extension per the (not-yet-sourced) module procedure.
- Suspected unsafe gear — plan an inspection pass, divert, or prepare for an abnormal landing.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — Landing (Part 6) | Candidate source; alternate-gear content not yet verified. | source-located |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Candidate official source; landing-gear section not read directly. | source-located |

## Conflicts / Open Questions

- No verified DCS-specific alternate-gear-extension procedure was found. See [AUDIT.md](../AUDIT.md).
- Chuck's Guide PDF (over the fetch size limit) and the manuals.plus ED mirror (HTTP 403) both blocked direct reading of alternate-gear content.

## Procedure Cards

None. Cards will be added once a verified source supports the alternate gear-extension steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Held at source-located; recorded that no verified alternate-gear-extension source was located and why. | source-located |
