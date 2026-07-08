---
module: mig-21bis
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

Compact sim-use checklist for an in-flight relight after a flameout on the single-engine MiG-21bis. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Set and hold airspeed in the relight band, roughly 400-500 km/h for the best windmill relight. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |
| 2 | Zoom or trade altitude to buy time and reach the relight airspeed if needed. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |
| 3 | Throttle OFF, then to IDLE to reset before the relight attempt. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |
| 4 | Use the start system to attempt the relight. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |
| 5 | If no relight by roughly 3,000 m, eject. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |
| 6 | The MiG-21 glides poorly - decide early between relight, forced landing, and ejection. | FLIGHT Checklist, MiG-21bis Emergency (Engine Failure - Flameout) |

## Recognition Cues

- RPM and EGT decaying to windmill values, loss of thrust, silence/quieting of the engine.
- No fire indication (if fire is present, see [Engine Fire / Failure](./engine-fire-or-failure.md)).

## Decision Points

- Are you inside the relight airspeed band, and can you stay there while descending?
- Is remaining altitude enough for a relight attempt before the ejection floor?
- Relight vs. commit to a flameout landing vs. eject.

## DCS Notes

- Airspeed and altitude figures are the sim-use source's relight guidance; confirm against your current DCS build.
- Poor glide performance means the relight window closes quickly; treat ~3,000 m as a hard decision altitude.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-21bis Emergency | https://flightchecklist.app/dcs/mig-21bis/emergency - Engine Failure - Flameout card | Sim-use relight sequence with airspeed/altitude cues. | paraphrased |
| Chuck's Guide - DCS MiG-21bis | https://chucksguides.com/aircraft/dcs/mig-21bis/ - "Engine Flameout - Relight Procedure", "Compressor Surge" | Confirms relight/surge are covered topics (image-based guide; exact step text not extracted). | source-located |

## Conflicts / Open Questions

- Exact relight envelope numbers need primary-source (ED manual) confirmation.
- Needs DCS version sim-test notes for actual relight success band.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, no fire | Hold ~400-500 km/h; zoom for time; throttle OFF then IDLE; start system for relight; eject by ~3,000 m if no light. | FLIGHT Checklist, MiG-21bis Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
