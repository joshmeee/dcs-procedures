---
module: a-10c-ii
title: Manual Reversion
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Manual Reversion

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for flying and landing the A-10C II in Manual Reversion Flight Control System (MRFCS) after loss of both hydraulic systems.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Recognize manual reversion: with both hydraulic systems lost, pitch and roll are driven mechanically through cables, so controls feel heavy and sluggish. | Chuck's A-10C Guide, MRFCS |
| 2 | Fly smoothly and lead every input; the jet responds slowly, especially in roll. | Chuck's A-10C Guide, MRFCS |
| 3 | Jettison stores and flares to lighten the aircraft and reduce control loads. | A-10C II Flight Manual, emergency landing |
| 4 | Extend the landing gear normally, or use the auxiliary/emergency gear extension (AUX LG EXT) if normal extension is unavailable. | A-10C II Flight Manual, landing gear |
| 5 | Use the emergency brake (accumulator) for braking, since normal anti-skid braking may be gone. | A-10C II Flight Manual, emergency landing |
| 6 | Fly a long, straight-in approach at a shallow 1.5-2 degree path with a low sink rate; roll out on final early because roll response is slow. | Chuck's A-10C Guide, MRFCS |
| 7 | Cross the fence wings-level; keep it stable and avoid a go-around, which is marginal in manual reversion. | Chuck's A-10C Guide, MRFCS |

## Recognition Cues

- Total hydraulic loss (both systems) with heavy, laggy pitch and roll.
- Controls still move but with large stick displacement and slow aircraft response.
- Flight-control caution indications for hydraulic pressure loss.

## Decision Points

- Controllable enough for a straight-in manual-reversion landing vs uncontrollable (consider ejection).
- Weight/config: jettison to reduce control forces before committing to the approach.
- Airfield choice: pick the longest, straightest runway and set up early.

## DCS Notes

- Sim-use approach references: roughly 150 KIAS wings-level above 500 ft AGL, a gentle flare near 120 KIAS at about 200-300 ft AGL, then a very shallow 1.5-2 degree path over the threshold. Treat these as targets pending in-sim testing.
- Roll authority is the limiting factor; start corrections early and keep bank angles small.
- Do not plan a go-around: single-attempt, stabilized straight-in is the safe plan.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS A-10C | MRFCS / Manual Reversion Flight Control System section | Control feel, approach geometry, and roll-out-early technique. | paraphrased |
| DCS A-10C II Tank Killer Flight Manual (ED) | Emergency procedures - landing gear / emergency landing | Jettison, gear/AUX extension, and emergency brake sequence. | paraphrased (PDF not fetch-verified; from vetted source lead) |

## Conflicts / Open Questions

- Exact page locators in the ED manual are pending (PDF exceeds automated fetch size). Airspeed figures are community-sourced sim-use values needing DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Both hydraulics lost | Fly smooth and lead inputs; jettison stores; gear down (or AUX LG EXT); emergency brake ready. | Chuck's A-10C Guide, MRFCS | paraphrased |
| Manual-reversion approach | Long straight-in, shallow 1.5-2 deg, roll out early, wings-level, no go-around. | Chuck's A-10C Guide, MRFCS | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased MRFCS checklist grounded in Chuck's A-10C Guide and the ED A-10C II manual. | paraphrased |
