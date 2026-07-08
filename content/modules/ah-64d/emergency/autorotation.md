---
module: ah-64d
title: Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Autorotation

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for entering and completing an autorotation in the AH-64D after a total loss of powered lift (dual engine failure, drive-train loss, or complete power loss).

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Lower the collective without delay to keep rotor RPM (NR) inside the autorotative band. | Chuck's AH-64D Guide, Autorotation |
| 2 | Trade altitude for airspeed and settle around 70-80 KIAS for the descent. | Chuck's AH-64D Guide, Autorotation |
| 3 | Move both power levers toward idle/off if the engines are failed or on fire; do not chase a restart low to the ground. | AH-64D official docs, engines/power levers |
| 4 | Pick a landing area into wind and steer toward it with cyclic; hold heading with pedals. | Chuck's AH-64D Guide, Autorotation |
| 5 | Begin the flare at roughly 100 ft to bleed airspeed and reduce sink rate. | Chuck's AH-64D Guide, Autorotation |
| 6 | Level the aircraft and cushion touchdown with the last of the collective; land with minimal forward speed. | Chuck's AH-64D Guide, Autorotation |

## Recognition Cues

- Loss of both engines or drive train: rapid NR decay, ENGINE OUT indications, yaw change, and sinking.
- Rotor RPM (NR) drifting below the normal governed range on the rotor gauge.
- If only one engine fails, the aircraft may sustain single-engine (OEI) flight at reduced weight; that is not an autorotation.

## Decision Points

- Single engine failed vs both engines failed: OEI continued flight vs committed autorotation.
- Altitude and airspeed available for a flare vs an immediate cushioned landing (low/slow entry is the worst case).
- Suitable landing area reachable now vs continuing to search and losing usable rotor energy.

## DCS Notes

- George AI does not fly autorotations; the human pilot must handle NR and the flare.
- A smooth collective axis (not a stepped keybind) makes NR management and the touchdown cushion far easier.
- Watch the rotor RPM gauge, not just engine gauges, once collective is down.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS AH-64D | Part 10 - Autorotation | Autorotation entry, descent airspeed, flare, and cushion technique. | paraphrased |
| DCS AH-64D official documentation (ED HTML mirror) | Engines / power-lever section | Twin T700 behavior and power-lever handling during power loss. | paraphrased |

## Conflicts / Open Questions

- Exact NR band and flare-height figures vary between community sources; treat the numbers here as sim-use targets pending exact manual locators and DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Both engines lost | Collective down now; 70-80 KIAS; steer to a landing spot; flare ~100 ft; cushion and land straight. | Chuck's AH-64D Guide, Autorotation | paraphrased |
| One engine lost | Do not enter autorotation; manage power/weight and land as a single-engine emergency. | AH-64D official docs | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased checklist grounded in Chuck's AH-64D Guide and ED documentation. | paraphrased |
