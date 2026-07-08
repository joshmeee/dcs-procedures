---
module: p-47d
title: Spin Recovery
category: Emergency
status: source-located
severity: critical
source_level: single
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Spin Recovery

> For DCS/simulation use only. Not for real-world aviation.

## Status

- Status: `source-located` (not upgraded to `paraphrased`).
- Reason: the only located source with spin content, Chuck's Guide P-47D, lists a "Spins" and "Prohibited Maneuvers" subsection in its verified table of contents, but the step-by-step text sits in a PDF that exceeds the WebFetch content limit and could not be fetch-verified. The FLIGHT Checklist P-47D emergency page has no spin-recovery card. Per the no-fabrication rule, no paraphrased steps are recorded here yet.

## Located Sources (content not yet verified)

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - P-47D | https://chucksguides.com/aircraft/dcs/p-47d/ - Aerodynamics & Limitations: "Stalls", "Spins", "Prohibited Maneuvers" | Intended source for DCS-specific spin behavior and recovery. ToC verified; step content not fetch-verifiable (PDF too large). | source-located |
| ED official P-47D flight manual PDF | https://www.digitalcombatsimulator.com/upload/iblock/ea1/DCS_P-47D_Flight_Manual_EN.pdf | Primary manual; PDF exceeds WebFetch limit. | blocked |

## Recognition Cues

- Departure from controlled flight with autorotative yaw/roll (nose drops, aircraft rotates).
- Rapid, stabilized rotation with high sink and low, stalled airspeed.

## Open Review Tasks

- Obtain a readable copy of Chuck's Guide P-47D "Spins" section (or the ED manual spin section) and paraphrase exact control inputs and altitude loss.
- DCS sim-test spin entry and recovery to confirm the modeled behavior before recording steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Replaced generic placeholder with an honest source-located record: named the Chuck's Guide "Spins" lead, noted PDF fetch block, and left status source-located (no fabricated steps). | source-located |
