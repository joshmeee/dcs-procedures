---
module: f-86f-fc
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Handle a fire warning, compressor stall, or engine failure on the F-86F Sabre (Flaming Cliffs / simplified-systems variant, same J47 airframe). The Sabre has no fire-extinguishing system.

## Recognition Cues

- Forward fire warning light (forward compressor/gearbox section) or aft fire warning light (overheat/possible fire in combustion/tailpipe section).
- Compressor stall: sudden RPM loss/hang and RPM unresponsive to throttle, often from moving the throttle too quickly (the J47 responds slowly).
- Fire cues: wingman report, abnormal instruments, loss of control response, unusual noise/vibration, fumes, heat, cockpit smoke, or trailing smoke in a turn.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Compressor stall: pull throttle to IDLE, wait for normal temperature/RPM, then advance the throttle smoothly. | Chuck's Guide (F-86F), Engine Compressor Stall (p.79) | paraphrased |
| 2 | Fire warning while airborne: jettison external stores. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82) | paraphrased |
| 3 | If clearly ON fire: EJECT. There is no extinguisher. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.82) | paraphrased |
| 4 | Fire warning not confirmed on fire: set throttle to IDLE, maintain a safe ejection altitude, seek wingman confirmation, and land as soon as possible at minimum practical power. | Chuck's Guide (F-86F), Fire Detection & Emergency (p.82) | paraphrased |
| 5 | Flameout with a free-spinning engine: attempt a relight (increase speed, use the emergency ignition/fuel path). | Chuck's Guide (F-86F), Engine Relight (Air Start) (p.80) | paraphrased |

## Decision Points

- Compressor stall (recoverable with throttle discipline) vs. flameout vs. confirmed fire.
- Confirmed fire = eject; unconfirmed = hold ejection altitude, confirm, land ASAP.

## DCS Notes

- FC (Flaming Cliffs) simplifies Sabre systems; some switch-level relight steps in the full-fidelity guide may be automated or absent in the FC module. Verify against the FC module's controls.
- Full-fidelity keybinds: throttle OFF = END twice; throttle IDLE = HOME twice.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 7: Compressor Stall (p.79), Engine Relight/Air Start (p.80), Fire Detection & Emergency (p.81-82) | Same-airframe primary paraphrase source; FC systems simplified. | paraphrased |

## Conflicts / Open Questions

- FC-specific systems modeling may differ from the full-fidelity F-86F; needs an FC-module test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Compressor stall | Throttle IDLE; wait for normal temp/RPM; advance smoothly. | Chuck's Guide p.79 | paraphrased |
| Fire confirmed | Jettison stores; EJECT (no extinguisher). | Chuck's Guide p.82 | paraphrased |
| Fire unconfirmed | Throttle IDLE; hold ejection altitude; confirm; land ASAP. | Chuck's Guide p.82 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote checklist-first from Chuck's F-86F Guide (same airframe) with FC-simplification caveat and page locators. | paraphrased |
