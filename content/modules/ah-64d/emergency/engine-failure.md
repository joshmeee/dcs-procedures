---
module: ah-64d
title: Engine Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Engine Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for single- or dual-engine failure in the twin-engine AH-64D.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Maintain rotor RPM: if NR decays, lower the collective to reduce demand on the good engine. | Chuck's AH-64D Guide, engines / autorotation |
| 2 | Identify the failed engine from ENGINE OUT indication, NP/NR split, and torque loss. | AH-64D official docs, engines |
| 3 | Single engine failed: reduce total power demand and continue on the remaining engine (OEI) at a lower performance ceiling. | AH-64D official docs, engines |
| 4 | If the fault is a governing/limit problem (not fire), the power lever LOCKOUT position lets the pilot control that engine's RPM manually. | AH-64D official docs, power lever LOCKOUT |
| 5 | Both engines failed: enter autorotation immediately (see Autorotation). | Chuck's AH-64D Guide, Autorotation |
| 6 | Land as soon as practical; on OEI plan a running/low-hover landing rather than an out-of-ground-effect hover. | Chuck's AH-64D Guide, engines |

## Recognition Cues

- ENGINE OUT audio/warning and a drop in torque on the affected engine.
- NR sagging under collective load when only one engine is producing power.
- Rising TGT or abnormal engine gauges preceding a flameout.

## Decision Points

- One engine vs both engines: OEI continued flight vs committed autorotation.
- Governing fault recoverable with LOCKOUT manual control vs a hard mechanical failure or fire.
- Heavy / high-hot conditions may make an OEI hover impossible; plan a running landing.

## DCS Notes

- LOCKOUT disables that engine's automatic TGT limiting; after selecting it, return the lever to a mid position and control RPM by hand or the engine can overspeed/overtemp.
- George AI will not manage a compound engine emergency well; take manual control of collective and power levers.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AH-64D | Part 8 - Engines & Ancillary Systems; Part 10 - Autorotation | Engine handling, single-engine limits, transition to autorotation. | paraphrased |
| DCS AH-64D official documentation (ED HTML mirror) | Engines / power lever (IDLE, FLY, LOCKOUT) | T700 twin-engine behavior and LOCKOUT manual-RPM control. | paraphrased |

## Conflicts / Open Questions

- OEI performance depends heavily on weight/density altitude; exact modeled limits need DCS testing and manual locators.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| One engine out | Collective as needed for NR; confirm failed engine; fly OEI; plan a running landing. | AH-64D official docs | paraphrased |
| Governing fault | Consider power lever LOCKOUT, then set a mid position and control RPM manually. | AH-64D official docs, LOCKOUT | paraphrased |
| Both engines out | Autorotate now. | Chuck's AH-64D Guide, Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased checklist grounded in Chuck's AH-64D Guide and ED documentation. | paraphrased |
