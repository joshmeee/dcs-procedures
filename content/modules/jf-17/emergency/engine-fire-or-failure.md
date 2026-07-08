---
module: jf-17
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a JF-17 engine fire/misfire, surge, or a failed engine leading to a forced landing.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official JF-17 flight manual)
- DCS tested: no

## Recognition Cues

- Engine fire / misfire: FIRE light flashing with a "Fire" voice alarm. An engine fire is a first-level (primary) failure - dedicated red light flashes, "DANGER" on the HUD, continuous voice alarm, and the left MFD auto-displays the emergency checklist.
- Engine surge: M.WARNING and SURGE lights, N2 dropping and T4 rising, possible popping/longitudinal shock, START light at high altitude/Mach.
- Inlet surge: continuous rattling at the intake with steady RPM/temperature.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; on a FIRE indication, first confirm it is real - if all systems are normal it may be a false fire-signal alarm. | JF-17 manual, sec. 3.1.17 Engine misfire | paraphrased |
| 2 | Confirmed misfire/fire: pull the throttle to STOP and set the FEED VALVE switch (fuel control box) to OFF; do not turn the FEED VALVE back on. | JF-17 manual, sec. 3.1.17 | paraphrased |
| 3 | Engine surge: if boosting, cut the boost; if M < 1.2 set throttle to "slow" and get into the air-start range. | JF-17 manual, sec. 3.1.18 Engine surge | paraphrased |
| 4 | If the surge will not clear (repeated START light or heavy vibration), throttle to STOP, then air-start within range (see [air-restart.md](./air-restart.md)). | JF-17 manual, sec. 3.1.18 | paraphrased |
| 5 | Inlet surge: cut the "power up"/boost, throttle down to slow at M < 1.35, and slow into the engine air-start range. | JF-17 manual, sec. 3.1.14 Inlet surge | paraphrased |
| 6 | Engine will not run: fly a forced ("parking") landing. Keep flaps and gear up until committed - both cut the glide ratio (roughly 7-14 depending on weight). | JF-17 manual, sec. 3.1.24 stop-and-land | paraphrased |

## Decision Points

- Real fire vs. false fire-signal alarm (systems check).
- Surge that clears with boost-off/throttle vs. one requiring a STOP and air-start.
- Restartable engine vs. commit to forced landing or ejection.

## DCS Notes

- Fire is a first-level alarm: the LMFD auto-shows the CHKLST; pressing the dedicated warning light stops the flashing/voice but the light stays lit.
- Single-engine airframe with no APU/EPU: a dead engine means a glide-managed forced landing or ejection, not a systems fallback.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official, EN) | Ch. III sec. 3.1.17 (misfire/fire), 3.1.18 (surge), 3.1.14 (inlet surge), 3.1.24 (forced landing); Ch. I sec. 1.17 alarm levels | Recognition cues, throttle/FEED VALVE shutdown, surge handling, forced-landing glide | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of fire/misfire indications and forced-landing glide ratio.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| FIRE light + voice | Confirm real; if misfire, throttle STOP + FEED VALVE OFF (leave off). | JF-17 manual sec. 3.1.17 | paraphrased |
| SURGE | Boost off; M<1.2 throttle slow into air-start range; if persistent, STOP + air-start. | JF-17 manual sec. 3.1.18 | paraphrased |
| Engine out | Forced landing; flaps/gear up until committed; manage glide (~7-14). | JF-17 manual sec. 3.1.24 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from official manual sec. 3.1.14-3.1.24 + 1.17; promoted to paraphrased. | paraphrased |
