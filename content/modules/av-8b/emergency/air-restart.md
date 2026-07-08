---
module: av-8b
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

Compact simulator checklist for relighting the AV-8B's single Pegasus engine in flight after a flameout.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and set up a controlled glide; with one engine, energy management is critical. | Chuck's AV-8B Guide, Emergencies |
| 2 | Position the throttle for a restart and initiate the engine start (airstart) sequence used for a normal start. | Chuck's AV-8B Guide, startup / airstart |
| 3 | Select normal or manual fuel control appropriate to the airstart envelope. | Chuck's AV-8B Guide, engine / airstart |
| 4 | Watch JPT closely during light-off; it must stay within limits (do not exceed the 545 C limit). | Chuck's AV-8B Guide, engine limits |
| 5 | If manual fuel is used, the pilot must keep the engine within limits since the automatic limiters are overridden. | Chuck's AV-8B Guide, engine / fuel control |
| 6 | If the engine will not relight, eject while you still have altitude and control. | Chuck's AV-8B Guide, Emergencies |

## Recognition Cues

- RPM and JPT decaying to zero after a flameout.
- Loss of thrust with hydraulic/electrical warnings as the engine spools down.
- OT (overtemperature) warning indicating a prior JPT exceedance.

## Decision Points

- Inside the airstart envelope (attempt restart) vs out of envelope (adjust speed/altitude first).
- Normal fuel control vs manual fuel control for the current airstart conditions.
- Continue restart attempts vs commit to ejection at a preset altitude floor.

## DCS Notes

- Under manual fuel the engine limiters are off, so a careless throttle push can blow past the 545 C JPT limit; advance power slowly and watch JPT.
- The Harrier glides poorly and has one engine only; set a hard ejection altitude and do not fixate on the restart.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AV-8B | Part 17 - Emergencies; startup / engine limits | Airstart sequence, fuel-control selection, JPT limit, and restart-or-eject decision. | paraphrased |

## Conflicts / Open Questions

- Exact airstart envelope (speed/altitude/windmill vs assisted) and step order need confirmation against the module manual and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout | Glide; set throttle; run the engine start/airstart; pick fuel control for the envelope. | Chuck's AV-8B Guide | paraphrased |
| Restarting | Keep JPT under 545 C; on manual fuel the pilot holds the limits; advance power slowly. | Chuck's AV-8B Guide | paraphrased |
| No relight | Eject with altitude in hand. | Chuck's AV-8B Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased airstart checklist grounded in Chuck's AV-8B Guide. | paraphrased |
