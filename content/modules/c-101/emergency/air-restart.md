---
module: c-101
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a C-101 in-flight engine restart after a flameout, with the glide/flame-out-landing fallback if the relight fails.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; DCS test and CC-variant confirmation required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| AvioDev DCS C-101EB Flight Manual | Section 5.7 In-Flight Restart (p.103) | Relight sequence (power lever, ignition). | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 6 Operating Limitations - Airstart Cycles (p.109) | Minimum interval between airstart attempts. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.9 Maximum Glide Distance (p.103); 5.12 Flame-Out Landing (p.105) | Glide speeds and flame-out landing fallback. | paraphrased |

## Recognition Cues

- Engine flameout: RPM/ITT rollback, thrust loss, associated warnings.
- Confirm the engine is not damaged before attempting a restart (a damaged engine is a no-restart case; see [Engine Fire / Failure](./engine-fire-or-failure.md)).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Set the power lever to IDLE, then to the START position for the relight. | AvioDev Manual 5.7, p.103 | paraphrased |
| 2 | Select IGNITION. | AvioDev Manual 5.7, p.103 | paraphrased |
| 3 | Allow at least 10 seconds between airstart attempts (lets accumulated fuel drain). | AvioDev Manual 6, Airstart Cycles, p.109 | paraphrased |
| 4 | If no relight, fly best-glide speed (clean config), roughly 2 NM per 1000 ft. | AvioDev Manual 5.9, p.103 | paraphrased |
| 5 | Set up a flame-out landing using the flame-out approach speeds, or eject if unable. | AvioDev Manual 5.12, p.105 | paraphrased |

## Decision Points

- Engine spooled/relit versus repeated failed attempts (transition to glide/flame-out landing).
- Altitude/energy sufficient for a flame-out landing versus ejection.
- Suitable field within glide range (2 NM per 1000 ft, clean) versus off-field/eject.

## Notes / Cautions

- Do not attempt a restart on a damaged engine (Manual 5.6).
- Best-glide is achieved clean (gear, flaps, speed brake retracted); glide speed rises with fuel weight (about 125 KCAS at ~350 lb up to ~150 KCAS at ~3600 lb, per Figure 5-1).
- Confirm ignition/START switch names in the DCS cockpit and CC-variant behavior before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| In-flight restart | Power lever IDLE then START; IGNITION; wait >=10 s between attempts. | AvioDev Manual 5.7, p.103 | paraphrased |
| Restart fails | Clean config; best glide (~2 NM/1000 ft); flame-out landing per speed table, or eject. | AvioDev Manual 5.9 / 5.12 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from official AvioDev C-101EB Flight Manual Sections 5.7/5.9/5.12 and airstart-cycle limits with page locators. | paraphrased |
