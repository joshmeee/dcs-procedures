---
module: j-11-fc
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

Compact sim checklist for abandoning the J-11A (shared Su-27 flight model) when recovery is no longer viable.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official Su-27 Flaming Cliffs manual; K-36DM seat)
- DCS tested: no

## Recognition Cues

- Loss of control, unrecoverable engine/flight-control damage, or ground rush with no landing option.
- Persistent fire or a failure that cannot be flown to a safe field.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Decide early: if the aircraft is not controllable or cannot reach a safe landing, commit to ejection. | general airmanship | paraphrased |
| 2 | If time allows, wings-level, reduce speed, and point away from friendly/populated areas. | general airmanship | paraphrased |
| 3 | Pull the ejection handle (default DCS ejection command is pressing the eject key three times) to fire the K-36DM seat. | Su-27 FC manual, cockpit (K-36DM ejection seat) | paraphrased |
| 4 | The K-36DM is a zero-zero seat, so a successful ejection does not depend on minimum speed/altitude - do not delay if the situation is critical. | Su-27 FC manual, cockpit (K-36DM ejection seat) | paraphrased |
| 5 | If workload allows, make a MAYDAY call with position before ejecting. | general airmanship | paraphrased |

## Decision Points

- Recoverable emergency vs. commit-to-eject (lost control, no landing option, persistent fire).
- Time to set attitude/speed vs. immediate ejection.

## DCS Notes

- The Flanker uses the K-36DM Series 2 seat (zero-zero capable); an upright, stable attitude improves the outcome.
- In DCS the ejection command typically requires pressing the eject key three times as a safeguard against accidental ejection.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: Su-27 Flaming Cliffs Flight Manual (official) | Cockpit - K-36DM Series 2 ejection seat | Seat capability and ejection decision | paraphrased |

## Conflicts / Open Questions

- No conflict found. Exact keybind behavior needs a DCS test note.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Commit to eject | Lost control / no safe landing -> wings level, slow if able, pull handle (eject x3); zero-zero K-36DM seat. | Su-27 FC manual (K-36DM) | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Su-27 FC manual K-36DM seat; promoted to paraphrased (shared FM). | paraphrased |
