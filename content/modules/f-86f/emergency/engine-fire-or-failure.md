---
module: f-86f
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

Handle a fire warning, compressor stall, or engine failure on the single-engine F-86F Sabre (J47). The Sabre has no fire-extinguishing system.

## Recognition Cues

- Forward fire warning light (fire in forward compressor/gearbox section) or aft fire warning light (overheat/possible fire in combustion/tailpipe section).
- Compressor stall: sudden RPM loss / hang, RPM unresponsive to throttle, engine overheat (often from moving the throttle too quickly; the J47 is slow to respond).
- Fire cues: another aircraft's report, abnormal instruments, loss of control response, explosions, unusual noise/vibration, fumes, heat, cockpit smoke, or trailing smoke in a turn.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Compressor stall: pull throttle back to IDLE, wait for normal temperature/RPM, then advance the throttle smoothly. | Chuck's Guide, Engine Compressor Stall (p.79) | paraphrased |
| 2 | Fire warning while airborne (with runway/overrun available to abort, otherwise continue): jettison external stores. | Chuck's Guide, Fire Detection & Emergency (p.81-82) | paraphrased |
| 3 | If clearly ON fire: EJECT. There is no extinguisher; do not try to save the aircraft. | Chuck's Guide, Fire Detection & Emergency (p.82) | paraphrased |
| 4 | Fire warning during flight, not confirmed on fire: set throttle to IDLE, maintain a safe ejection altitude, seek confirmation from wingmen, and land as soon as possible at minimum practical power. | Chuck's Guide, Fire Detection & Emergency (p.82) | paraphrased |
| 5 | Engine failure/flameout (engine not seized): attempt an air start (see Air Restart). | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |

## Decision Points

- Compressor stall (recoverable with throttle discipline) vs. full flameout vs. confirmed fire.
- Confirmed fire = eject; unconfirmed fire = hold ejection altitude, get confirmation, land ASAP.
- Flameout with a free-spinning engine = attempt relight; seized/damaged = plan forced landing or ejection.

## DCS Notes

- Throttle OFF default: press END twice; throttle IDLE: press HOME twice.
- Fire detectors cover forward and aft engine sections separated by a firewall; aft light can mean overheat rather than open flame.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 7 Engine & Fuel Management: Engine Compressor Stall (p.79), Engine Relight (Air Start) (p.80), Fire Detection & Emergency Procedure (p.81-82) | Primary paraphrase source for fire, stall, and relight handling. | paraphrased |

## Conflicts / Open Questions

- Need an official ED F-86F manual cross-check for exact fire-light logic; none conflicting found.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Compressor stall | Throttle to IDLE; wait for normal temp/RPM; advance smoothly. | Chuck's Guide p.79 | paraphrased |
| Fire, confirmed | Jettison stores; EJECT (no extinguisher). | Chuck's Guide p.82 | paraphrased |
| Fire, unconfirmed | Throttle IDLE; hold ejection altitude; get confirmation; land ASAP min power. | Chuck's Guide p.82 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote checklist-first from Chuck's F-86F Guide (fire/stall/relight) with page locators. | paraphrased |
