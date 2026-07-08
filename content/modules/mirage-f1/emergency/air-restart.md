---
module: mirage-f1
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for an in-flight relight after a flameout on the single-engine Mirage F1. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Trade speed for altitude via a zoom to buy time. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |
| 2 | Establish best glide speed. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |
| 3 | Set the throttle to idle. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |
| 4 | Attempt an engine relight via ignition/airstart within the relight envelope. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |
| 5 | Confirm control power via hydraulics / RAT. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |
| 6 | If no relight by the minimum altitude, eject. | FLIGHT Checklist, Mirage F1CE Emergency (Engine Flameout / Failure) |

## Recognition Cues

- RPM and temperature decaying to windmill values, thrust loss, engine spooling down.
- No fire indication (if fire is present, see [Engine Fire / Failure](./engine-fire-or-failure.md)).

## Decision Points

- Are you inside the relight envelope, and can you hold best glide while descending?
- Is hydraulic/RAT power adequate to keep flying controls while you attempt the relight?
- Relight vs. flameout landing vs. eject at the minimum altitude.

## DCS Notes

- With the engine out, hydraulic pressure and control authority depend on windmill/RAT; verify controls before committing to a long relight attempt.
- Relight envelope numbers come from the sim-use source; confirm against your current DCS build.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mirage F1CE Emergency | https://flightchecklist.app/dcs/mirage-f1ce/emergency - Engine Flameout / Failure card | Sim-use relight sequence. | paraphrased |
| Chuck's Guide - DCS Mirage F1 | https://chucksguides.com/aircraft/dcs/mirage-f1/ - Part 10, "1.11 - Engine Flameout - Relight Procedure", "1.10 - Compressor Surge/Stall" | Confirms relight/surge are covered topics (image-based guide; exact step text not extracted). | source-located |

## Conflicts / Open Questions

- Exact relight envelope (airspeed/altitude/windmill RPM) needs primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, no fire | Zoom for time; best glide; throttle idle; ignition/airstart relight; confirm hydraulics/RAT; eject at min altitude if no light. | FLIGHT Checklist, Mirage F1CE Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
