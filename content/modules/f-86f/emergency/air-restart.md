---
module: f-86f
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Engine relight (air start) of a flamed-out F-86F Sabre (J47) using the emergency in-air ignition and emergency fuel systems.

## Recognition Cues

- In-flight engine failure/flameout with the engine free to spool (not seized, not on fire).
- Airspeed available to build windmill RPM.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Stay calm; lower the nose and increase speed to roughly 185-225 kts. | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 2 | Set throttle to OFF (press END twice). | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 3 | Confirm Master Switch and Battery Switch are both ON. | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 4 | Lift the red safety cover and switch ON the Emergency In-Air Ignition Switch (FWD). | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 5 | Switch ON the Emergency Fuel Switch (UP). | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 6 | Set throttle to IDLE (press HOME twice). | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 7 | Once the engine is spooling up (about 90%+ RPM), switch OFF (AFT) the Emergency In-Air Ignition Switch. | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |
| 8 | Once smooth engine operation is established, switch OFF the Emergency Fuel Switch. | Chuck's Guide, Engine Relight (Air Start) (p.80) | paraphrased |

## Decision Points

- Enough airspeed/altitude to sustain relight, or trade altitude for airspeed first?
- Relight succeeds and stabilizes, or plan a flameout/forced landing (or ejection if low/uncontrollable).

## DCS Notes

- Throttle OFF = END twice; throttle IDLE = HOME twice (defaults).
- The Emergency In-Air Ignition Switch has a red safety cover that must be lifted before use.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS F-86F Sabre (Series 35) | Part 7: Engine Relight (Air Start) Procedure (p.80) | Primary step-by-step relight procedure and switch names. | paraphrased |

## Conflicts / Open Questions

- None found. Official ED F-86F manual cross-check still welcome for exact airspeed band.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Flameout, engine free | Nose down 185-225 kts; throttle OFF; Master+Battery ON; Emergency In-Air Ignition ON (lift cover); Emergency Fuel ON; throttle IDLE; ignition OFF at ~90% RPM; fuel switch OFF when smooth. | Chuck's Guide p.80 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from Chuck's F-86F Guide Engine Relight (Air Start) procedure with page locator. | paraphrased |
