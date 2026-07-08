---
module: f-4e
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for restarting a flamed-out J79 in flight, and the double-engine-failure fallbacks, in the F-4E.

## Recognition Cues

- Engine rundown, RPM/EGT decay, or a flameout with no fire indication.
- With both engines out, plan an immediate glide: about 6 NM per 5,000 ft AGL at roughly 215 knots optimal glide (Heatblur F-4E, In-Flight, "Double Engine Failure").

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Confirm the engine master switch is ON for the affected engine. | Heatblur F-4E, In-Flight, "Airstart" | paraphrased |
| 2 | Throttle OFF, then hold the ignition button depressed. | Heatblur F-4E, In-Flight, "Airstart" | paraphrased |
| 3 | Advance the throttle to IDLE. | Heatblur F-4E, In-Flight, "Airstart" | paraphrased |
| 4 | Monitor RPM, EGT, oil pressure, and fuel flow for a successful light-off. | Heatblur F-4E, In-Flight, "Airstart" | paraphrased |
| 5 | Double failure: attempt an airstart on either engine and select the reference system to STANDBY; check fuel and that engine masters are ON. | Heatblur F-4E, In-Flight, "Double Engine Failure" | paraphrased |
| 6 | If no engine restarts, eject. | Heatblur F-4E, In-Flight, "Double Engine Failure" | paraphrased |

## Decision Points

- Single failure with altitude/airspeed available -> attempt the airstart before setting up a flame-out approach.
- Double failure -> fly 215 knots for max glide range while working sequential airstarts; commit to eject if unsuccessful with no landing option.

## DCS Notes

- The airstart sequence (master ON, throttle OFF, ignition held, throttle to IDLE) is modeled around the J79 ignition system.
- The manual notes deeper double-failure fallbacks (main fuel control circuit breakers on the H3/J1 panels); treat those as advanced/last-resort and verify in-sim before relying on them.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-4E Manual | Emergency Procedures > In-Flight: "Airstart", "Double Engine Failure" | Restart sequence, glide performance, and eject decision. | paraphrased |

## Conflicts / Open Questions

- Exact circuit-breaker fallback steps for double failure are noted but not fully captured here; needs a DCS sim-test and closer read before promotion.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Airstart (single) | Master ON; throttle OFF; hold ignition; throttle IDLE; monitor RPM/EGT/oil/fuel flow. | Heatblur F-4E, In-Flight | paraphrased |
| Double failure | ~215 kt glide (~6 NM/5,000 ft); airstart either engine, reference STANDBY, check fuel/masters; eject if none relight. | Heatblur F-4E, In-Flight | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-4E manual (In-Flight). Status paraphrased; DCS sim-test pending.
