---
module: m-2000c
title: Air Restart / In-Flight Relight
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Air Restart / In-Flight Relight

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist to relight the M-2000C engine in flight after a flameout, using the windmilling relight flow.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- Sudden loss of RPM (N), Tt7 turbine temperature, and fuel flow.
- Common triggers: sustained inverted flight (fuel starvation after ~15 s), throttling below MIL above ~Mach 1.4, or engine malfunction.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Set throttle to IDLE, then press ENGINE SHUTDOWN to move the throttle to OFF/STOP. | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 2 | Confirm the starter fuel pump is ON (right) and the ignition selector is set to G or D. | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 3 | Establish about a 20-degree dive to build airspeed (target roughly 300 KIAS) and windmill the engine. | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 4 | When RPM (N) rises past ~13% from windmilling, set the ENGINE RELIGHT switch ON (forward). | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 5 | Advance the throttle slowly until RPM reaches ~50% N or more. | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 6 | When lit, the ENGINE RELIGHT switch resets to OFF on its own; at ~54% N, add power and recover from the dive. | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |
| 7 | If normal relight fails, consider SEC CALC then SEC CARB emergency modes; keep Tt7 below the ~950 deg C relight limit. | Chuck's Guide, Part 7 sec. 1.8-1.10 | paraphrased |

## Decision Points

- Inside vs. outside the published speed/altitude relight envelope (dive to get inside it).
- Normal relight succeeds, or escalate to SEC CALC / SEC CARB.
- Altitude remaining to keep trying vs. commit to forced landing or ejection.

## DCS Notes

- Relight envelope is a speed-vs-altitude placard; low and slow may require trading altitude for airspeed first.
- SEC CALC bypasses the FADEC (less linear throttle, no afterburner); SEC CARB uses the emergency throttle directly and needs careful RPM/temperature monitoring.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C | Part 7, sec. 1.10 Engine Flameout - Relight Procedure; sec. 1.8-1.9 SEC CALC / SEC CARB | Windmilling relight sequence, RPM/temperature gates, emergency-mode fallbacks | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS version test of relight RPM gates and envelope.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, restart | Throttle OFF; fuel pump ON, ignition G/D; 20 deg dive to ~300 KIAS; at N>13% set RELIGHT ON; throttle up to ~50% N; recover at ~54%. | Chuck's Guide Part 7 sec. 1.10 | paraphrased |
| Normal relight fails | Try SEC CALC, then SEC CARB emergency fuel mode; watch Tt7 < ~950 C. | Chuck's Guide Part 7 sec. 1.8-1.10 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 sec. 1.10; promoted to paraphrased. | paraphrased |
