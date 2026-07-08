---
module: jf-17
title: Air Restart / Aerial Parking Recovery
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Air Restart / Aerial Parking Recovery

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist to restart the JF-17's RD-93 in flight after an in-air shutdown ("aerial parking"), using the automatic or manual air-start path.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official JF-17 flight manual)
- DCS tested: no

## Recognition Cues

- N2 and T4 drop well below the values expected for the current throttle position.
- If N2 is at or above ~50% (throttle at "slow" or above), the engine attempts an automatic relight and the START light comes on.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; note N2/T4 and confirm the in-air shutdown. | JF-17 manual, sec. 3.1.23 Aerial Parking | paraphrased |
| 2 | Auto-start: with the throttle at "slow" or above and N2 ~50% (+/-2%), let the engine restart automatically (START light on). | JF-17 manual, sec. 3.1.23 | paraphrased |
| 3 | If auto-start fails, maneuver into the air-start range (trade altitude for speed) and restart manually with the throttle. | JF-17 manual, sec. 3.1.23 | paraphrased |
| 4 | Manual start: place the throttle above "slow"; if the START light is on but there is no ignition after ~20 s, or N2 grows slowly / T4 trends past ~800, pull throttle to STOP ~2-3 s, dive to build speed, and retry. | JF-17 manual, sec. 3.1.23 | paraphrased |
| 5 | If the START light does not come on at all, set throttle to STOP, turn the AIR (air start) switch ON, and when START lights, move the throttle to "slow" or above to repeat the air start. | JF-17 manual, sec. 3.1.23 | paraphrased |
| 6 | If the engine will not restart, fly a forced ("parking") landing - do not lower flaps or gear early, since both reduce glide ratio (see [engine-fire-or-failure.md](./engine-fire-or-failure.md)). | JF-17 manual, sec. 3.1.24 | paraphrased |

## Decision Points

- Auto-start (N2 ~50%, throttle slow+) vs. manual air-start.
- Inside vs. outside the air-start range (dive to gain speed).
- Restart succeeds, or commit to a forced landing / ejection.

## DCS Notes

- The JF-17 has no APU/EPU for restart assist; battery power is limited, so do not dwell on repeated attempts.
- Watch T4 during manual attempts - a rising T4 (toward ~800) with slow N2 growth means abort and retry after building speed.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official, EN) | Ch. III, sec. 3.1.23 Aerial Parking (air start); sec. 3.1.24 stop-and-land forced landing | Auto/manual air-start sequence, T4 abort cue, forced-landing branch | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of air-start range and N2/T4 thresholds.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| In-air shutdown | Throttle slow+, N2 ~50% = auto-start (START light); else dive into air-start range and manual start. | JF-17 manual sec. 3.1.23 | paraphrased |
| Manual start hangs | START on but no light-off in 20 s, or T4 -> 800 with slow N2: throttle STOP 2-3 s, dive for speed, retry; if no START, AIR switch ON. | JF-17 manual sec. 3.1.23 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from official manual sec. 3.1.23/3.1.24; promoted to paraphrased. | paraphrased |
