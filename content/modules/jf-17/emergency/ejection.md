---
module: jf-17
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for abandoning the JF-17 when recovery is no longer viable.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official JF-17 flight manual; systems-level, no printed handle-pull list)
- DCS tested: no

## Recognition Cues

- First-level (primary) failure that is unrecoverable: total flight-control failure or a persistent engine fire (dedicated red light, "DANGER" on HUD, continuous voice alarm, LMFD emergency checklist).
- Loss of control or an unrecoverable engine-out with no safe landing option.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Decide early: a persistent primary failure (total FCS loss or engine fire that will not clear) is an eject case. | JF-17 manual, sec. 1.17 alarm levels | paraphrased |
| 2 | If time allows, wings-level and reduce speed, and point the aircraft away from friendly/populated areas. | general airmanship | paraphrased |
| 3 | Confirm the ejection-seat safety is removed (seat armed); with the safety in place the seat cannot fire. | JF-17 manual, sec. 2.3.6 ejection/oxygen | paraphrased |
| 4 | Pull the ejection handle to fire the seat; the canopy-rupture system clears the ejection path. | JF-17 manual, sec. 1.15.4 canopy rupture; 1.14 ejection support | paraphrased |
| 5 | The seat is zero-zero capable; do not delay for airspeed or altitude if the situation is critical. | JF-17 manual, sec. 1.1 (zero-zero ejection system) | paraphrased |

## Decision Points

- Recoverable emergency vs. commit-to-eject (persistent FCS/fire failure, lost control, no landing option).
- Time to slow and set attitude vs. immediate ejection.

## DCS Notes

- The JF-17 has a zero-zero ejection seat and a canopy-rupture (through-canopy penetration) system; the manual describes these rather than a numbered handle-pull sequence.
- Ensure the seat safety is off before flight/committing to eject.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official, EN) | Ch. I sec. 1.1 (zero-zero seat), 1.14 (oxygen/ejection support), 1.15.4 (canopy rupture), 1.17 (alarm levels); Ch. II sec. 2.3.6 (seat safety) | Ejection decision trigger, seat arming, zero-zero capability | paraphrased |

## Conflicts / Open Questions

- No conflict found. Exact handle/keybind behavior needs a DCS test note.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Commit to eject | Persistent FCS/fire failure or lost control -> wings level, slow if able, seat safety off, pull handle; zero-zero seat, canopy-rupture path. | JF-17 manual sec. 1.15.4 / 1.17 / 2.3.6 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from official manual seat/alarm sections; promoted to paraphrased. | paraphrased |
