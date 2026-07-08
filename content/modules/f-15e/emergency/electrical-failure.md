---
module: f-15e
title: Electrical Failure
category: Emergency
status: source-located
severity: high
source_level: located
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Electrical Failure

> For DCS/simulation use only. Not for real-world aviation.

Status is intentionally held at `source-located`. This pass found no readable, F-15E-specific
emergency-procedure source for electrical failure: the FLIGHT Checklist F-15E emergency page
does not include an electrical procedure, Chuck's Guide has no dedicated electrical-failure
section, and the ED forum (403) and a Hoggit F-15E wiki page (does not exist) were not
usable. Switchology leads exist but were not verified against a directly readable source, so
no checklist steps are promoted to `paraphrased`.

## What is known (leads, not verified steps)

- The F-15E has left/right generators driven off the engines; a "L GEN" (and by symmetry "R GEN") caution reports a generator failure. (Reported in community/module descriptions; not directly verified this pass.)
- An Emergency Generator switch is described with positions FWD (AUTOMATIC), MIDDLE (MANUAL), and AFT (ISOLATE), where ISOLATE restricts the emergency generator to a limited essential load set (emergency fuel boost pump, arresting hook, and 28V DC essential bus items such as the emergency air-refuel/slipway control). (Reported via search of module/manual-derived material; source not directly fetched/verified.)

## Recognition Cues (general airmanship, uncited)

- Generator caution(s), electrical bus/warning annunciations, or loss of powered displays/subsystems.
- Symptoms consistent with a degraded bus: dropped avionics, lighting, or fuel-pump indications.

## Decision Points (general airmanship, uncited)

- Is this a single-generator loss (other generator still carrying the load) or a broader bus/emergency-generator scenario?
- Does load-shedding or selecting the emergency generator restore essential systems?
- Recover and land while essential power is available, rather than troubleshooting indefinitely.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Eagle Dynamics - DCS F-15E Flight Manual (official) | DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024 | Expected authoritative source for the electrical-failure procedure; internal pages not read this pass. | source-located |
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | Emergency section (checked) | Confirms electrical failure is NOT covered there. | not-applicable |

## Conflicts / Open Questions

- Need a readable primary source (official manual pages, or an in-sim test) before any electrical-failure steps can be paraphrased.
- Emergency Generator switch positions and the exact essential-bus load list are unverified leads.

## Procedure Cards

None promoted. Do not build execution cards until a verified source supports the steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Investigated; no readable F-15E electrical-failure source found. Held at source-located; recorded leads and gap. | source-located |
