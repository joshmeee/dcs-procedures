---
module: m-2000c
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

Compact sim checklist for an engine fire (chamber or afterburner) or a flameout/power loss on the single-engine M-2000C.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide, DCS-derived)
- DCS tested: no

## Recognition Cues

- SEC fire warning light illuminates for a fire in the main (secondary chamber) engine section.
- PC (Post-Combustion / afterburner) fire warning light illuminates for a fire in the afterburner section.
- Flameout shows a sudden drop in RPM (N), Tt7 turbine temperature, and fuel flow (for example after sustained inverted flight or throttling below MIL above ~Mach 1.4).

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft first; identify whether the SEC (engine chamber) or PC (afterburner) fire light is lit. | Chuck's Guide, Part 7 sec. 1.11 | paraphrased |
| 2 | SEC fire: throttle to CUTOFF/STOP, then set the Main Fuel Cock / Fuel Shutoff Valve to CLOSED (left). | Chuck's Guide, Part 7 sec. 1.11 Case 1 | paraphrased |
| 3 | SEC fire: if the SEC fire light goes out, you may re-open the fuel shutoff valve (right) and attempt a relight. | Chuck's Guide, Part 7 sec. 1.11 Case 1 | paraphrased |
| 4 | PC fire: throttle back out of afterburner and confirm the PC indicator is out; set the Afterburner Shutdown switch AFT (afterburner fuel valve closed) and stay off afterburner. | Chuck's Guide, Part 7 sec. 1.11 Case 2 | paraphrased |
| 5 | If either fire light stays illuminated, eject as soon as possible. | Chuck's Guide, Part 7 sec. 1.11 | paraphrased |
| 6 | Flameout without fire: run the air restart / relight procedure (see [air-restart.md](./air-restart.md)). | Chuck's Guide, Part 7 sec. 1.10 | paraphrased |

## Decision Points

- Fire vs. flameout: a fire warning drives fuel-shutoff and possible ejection; a clean flameout drives the relight flow.
- SEC fire clears after fuel shutoff, or persists (persistent = eject).
- PC fire clears when afterburner fuel is cut, or persists (persistent = eject).
- Enough altitude/airspeed to attempt relight, or commit to forced landing / ejection.

## DCS Notes

- Single-engine airframe: there is no "good engine" to fall back on; a persistent fire is an ejection case.
- Afterburner cannot be re-engaged while in SEC CALC mode; watch mode state when troubleshooting power loss.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C | Part 7, sec. 1.11 Engine Fire (Case 1 SEC, Case 2 PC); sec. 1.10 Flameout/Relight | Fire recognition, fuel-shutoff sequence, ejection branch, flameout cues | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS version test of exact light behavior and a contributor review.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| SEC fire light | Throttle CUTOFF; fuel shutoff CLOSED; if out, reopen + relight; if it stays lit, eject. | Chuck's Guide Part 7 sec. 1.11 | paraphrased |
| PC fire light | Throttle out of afterburner; Afterburner Shutdown AFT; stay off AB; if it stays lit, eject. | Chuck's Guide Part 7 sec. 1.11 | paraphrased |
| Flameout, no fire | Go to air restart / relight flow. | Chuck's Guide Part 7 sec. 1.10 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from Chuck's Guide Part 7 sec. 1.10-1.11; promoted to paraphrased. | paraphrased |
