---
module: ajs-37
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for restarting the AJS-37 Viggen's RM8 engine in flight after a flameout.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and trade altitude for a controlled glide; set the throttle to ground idle. | Chuck's AJS-37 Guide, engine flameout / air restart |
| 2 | Descend into the relight envelope (below roughly 12 km). | Chuck's AJS-37 Guide, air restart |
| 3 | Press and hold the engine restart (ATERSTART) button for about 2 seconds. | Chuck's AJS-37 Guide, air restart |
| 4 | When below roughly 9 km, set the fuel regulator (BRANSLEREGULATOR) to MANUAL. | Chuck's AJS-37 Guide, air restart |
| 5 | If there is no RPM or EGT rise within about 20 seconds, use the normal engine start switch (ON) as for a ground start. | Chuck's AJS-37 Guide, air restart |
| 6 | If the engine will not relight, eject while you still have altitude and control. | Chuck's AJS-37 Guide, air restart |

## Recognition Cues

- RPM and EGT winding down toward zero after a flameout or compressor stall.
- Loss of thrust, generator/hydraulic warnings as the engine spools down.
- Flameout commonly follows rapid throttle movement, high AoA, or high-altitude operation.

## Decision Points

- Inside the relight envelope (attempt restart) vs too high/too slow (descend first).
- Restart succeeding vs no light-off within the expected time (move to the normal-start switch, then ejection).
- Altitude remaining for restart attempts vs committing to ejection.

## DCS Notes

- The RM8 is prone to compressor stalls and surges from rapid throttle inputs and high AoA (18+ degrees); move the throttle smoothly during and after the restart.
- Do not burn all your altitude chasing repeated relights - set a hard floor for ejection.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AJS-37 Viggen | Engine Flameout - Air Engine Restart Procedure | Restart envelope, ATERSTART button, manual fuel regulator, and fallback to normal start. | paraphrased |

## Conflicts / Open Questions

- Exact altitude figures (12 km / 9 km) and timing are community-sourced sim-use values; confirm against the installed module and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout | Idle throttle; descend below ~12 km; ATERSTART ~2 s; below ~9 km fuel regulator MANUAL. | Chuck's AJS-37 Guide | paraphrased |
| No relight | Try the normal engine start switch; if still dead, eject with altitude in hand. | Chuck's AJS-37 Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased air-restart checklist grounded in Chuck's AJS-37 Guide. | paraphrased |
