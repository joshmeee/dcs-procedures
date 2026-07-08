---
module: ajs-37
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for an engine fire, flameout, or compressor stall on the AJS-37 Viggen's single RM8 engine.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and establish a controlled glide/attitude; a single-engine loss means energy is now your fuel. | Chuck's AJS-37 Guide, engine management |
| 2 | Compressor stall/surge: reduce the throttle smoothly and lower the AoA to let the engine recover. | Chuck's AJS-37 Guide, compressor stall |
| 3 | Fire indication: reduce the throttle and, if the fire persists, shut the engine down rather than nurse it. | Chuck's AJS-37 Guide, engine management |
| 4 | Flameout without fire: attempt an air restart within the relight envelope (see Air Restart). | Chuck's AJS-37 Guide, air restart |
| 5 | If the engine cannot be recovered, set up a forced landing if a field is reachable, otherwise eject with altitude in hand. | Chuck's AJS-37 Guide, engine management |

## Recognition Cues

- Fire warning, or RPM/EGT abnormality with thrust loss.
- Compressor stall/surge: banging, EGT spikes, and thrust fluctuation, often after abrupt throttle or high AoA.
- Complete flameout: RPM and EGT falling to zero.

## Decision Points

- Recoverable compressor stall (ease throttle, reduce AoA) vs a fire (shut down) vs a flameout (attempt restart).
- Air restart vs forced landing vs ejection, based on altitude and whether a field is reachable.
- Fire that persists after throttle reduction: commit to shutdown and recovery/ejection, do not chase a restart on a burning engine.

## DCS Notes

- The RM8 stalls/surges with rapid throttle inputs and high AoA (18+ degrees); smooth throttle handling both prevents and helps recover a stall.
- With only one engine there is no single-engine cruise home - plan early for restart, forced landing, or ejection.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AJS-37 Viggen | Engine & Fuel Management; compressor stall; air-restart procedure | Compressor-stall recovery, fire handling, and the restart-or-eject decision. | paraphrased |

## Conflicts / Open Questions

- Exact fire-handling switchology (fire warning behavior, shutdown steps) needs confirmation against the installed module manual and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Compressor stall | Ease throttle; reduce AoA; let RPM/EGT recover. | Chuck's AJS-37 Guide | paraphrased |
| Fire | Throttle back; if it persists, shut down; recover or eject. | Chuck's AJS-37 Guide | paraphrased |
| Flameout | Attempt air restart in the envelope; else forced landing or eject. | Chuck's AJS-37 Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased engine fire/failure checklist grounded in Chuck's AJS-37 Guide. | paraphrased |
