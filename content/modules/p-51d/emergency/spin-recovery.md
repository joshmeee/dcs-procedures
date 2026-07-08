---
module: p-51d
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
- Reason: no fetch-verifiable source with P-51D-specific spin-recovery steps was found. The FLIGHT Checklist P-51D emergency page has no spin card, and Chuck's Guide P-51D ToC shows "Taming Taildraggers" and "Aircraft Limitations" but its step content is in a PDF that exceeds the WebFetch limit. Per the no-fabrication rule, no paraphrased steps are recorded here yet.

## Located Sources (step content not yet verified)

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - P-51D | https://chucksguides.com/aircraft/dcs/p-51d/ - "Aircraft Limitations", "Taming Taildraggers" | Intended source for DCS stall/spin behavior and recovery inputs. ToC verified; step text not fetch-verifiable. | source-located |
| ED official P-51D flight manual PDF | https://www.digitalcombatsimulator.com/upload/iblock/aa2/DCS-P-51D_Flight_Manual_EN.pdf | Primary manual; PDF exceeds WebFetch limit. | blocked |

## Recognition Cues

- Departure from controlled flight with autorotative yaw/roll (nose drops, aircraft rotates).
- Stabilized rotation with high sink and low, stalled airspeed.

## Open Review Tasks

- Obtain a readable copy of Chuck's Guide P-51D limitations/spin section (or the ED manual) and paraphrase exact control inputs and altitude loss.
- DCS sim-test spin entry/recovery to confirm modeled behavior before recording steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Replaced generic placeholder with an honest source-located record: named the Chuck's Guide / ED manual leads, noted the PDF fetch block, and left status source-located (no fabricated steps). | source-located |
