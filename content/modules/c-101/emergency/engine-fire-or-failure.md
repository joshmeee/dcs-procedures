---
module: c-101
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a C-101 engine fire in flight and for a damaged/failed engine, grounded in the AvioDev developer manual.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; DCS test and CC-variant confirmation required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| AvioDev DCS C-101EB Flight Manual | Section 5.5 Engine Fire in Flight (p.102) | Fire-in-flight power-lever/fuel/eject sequence. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.6 Engine Damaged in Flight (p.103) | Damaged-engine handling and no-restart caution. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.3 Engine Failure/Fire During Takeoff (p.102) | Takeoff-phase decision (reject vs continue). | paraphrased |

## Recognition Cues

- Master FUEGO (FIRE) warning and red FIRE light in the warning panel; abnormal engine indications.
- Engine damage: abnormal noise/vibration, rising ITT, falling oil pressure, or thrust loss.
- Single-engine aircraft: any confirmed fire or damage is a land-or-eject situation, not a continue case.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Engine fire in flight: close the power lever (retard toward IDLE, then STOP/CLOSE). | AvioDev Manual 5.5, p.102 | paraphrased |
| 2 | Close the fuel shutoff valve. | AvioDev Manual 5.5, p.102 | paraphrased |
| 3 | If the fire continues, eject immediately. | AvioDev Manual 5.5, p.102 | paraphrased |
| 4 | Engine damaged (no fire): set the power lever to IDLE and do not attempt a restart. | AvioDev Manual 5.6, p.103 | paraphrased |
| 5 | If flameout follows and no relight, set up for a flame-out landing or eject per altitude. | AvioDev Manual 5.12, p.105 | paraphrased |

## Decision Points

- Fire during takeoff: reject (power lever IDLE, emergency brakes) versus continue (power lever MAX) per Section 5.3.
- Fire in flight clears after shutoff versus continues (eject immediately).
- Engine damaged: glide/flame-out landing feasible versus ejection.

## Notes / Cautions

- Do not attempt a restart on a damaged engine (Section 5.6).
- ITT limit context (Section 6): 860 C for 5 min at takeoff, 795 C max continuous; use to judge engine damage.
- Confirm exact power-lever detents and fuel-shutoff placement in the DCS cockpit; validate CC-variant behavior against the C-101CC manual.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Engine fire in flight | Power lever CLOSE/STOP; fuel shutoff CLOSE; if fire continues EJECT immediately. | AvioDev Manual 5.5, p.102 | paraphrased |
| Engine damaged in flight | Power lever IDLE; do NOT attempt restart; set up flame-out landing or eject. | AvioDev Manual 5.6, p.103 | paraphrased |
| Fire/failure on takeoff | Reject: power lever IDLE + emergency brakes. Continue: power lever MAX. | AvioDev Manual 5.3, p.102 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from official AvioDev C-101EB Flight Manual Sections 5.3/5.5/5.6 with page locators. | paraphrased |
