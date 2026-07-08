---
module: m-2000c
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a landing gear that will not extend normally on the M-2000C, using the emergency landing-gear system.

## Status

- Status: `paraphrased`
- Source level: `single-source` (Chuck's Guide cockpit/systems description; no numbered abnormal procedure published)
- DCS tested: no

## Recognition Cues

- Gear does not indicate three green (down) after selecting the landing gear lever down.
- Hydraulic System 1 failure/advisory: System 1 normally feeds the landing gear, so a System 1 problem can prevent normal extension.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Slow to a safe gear-extension speed and confirm the normal Landing Gear Lever is selected DOWN. | Chuck's Guide, Part 3 cockpit (landing gear) | paraphrased |
| 2 | If the gear does not lock down and green indication is missing, use the Emergency Landing Gear Lever. | Chuck's Guide, Part 3 cockpit (Emergency Landing Gear Lever) | paraphrased |
| 3 | The emergency extension is powered by Hydraulic System 2, which feeds the emergency landing-gear actuators, nosewheel steering, and emergency/parking brakes. | Chuck's Guide, Part 3 cockpit (hydraulic systems) | paraphrased |
| 4 | Confirm gear-down indication (green) before committing to the approach; expect degraded nosewheel steering / braking if System 1 is lost. | Chuck's Guide, Part 3 cockpit | paraphrased |
| 5 | Plan a full-length runway, declare the emergency, and land without delay. | general airmanship | paraphrased |

## Decision Points

- Normal extension works, or fall back to the Emergency Landing Gear Lever (Hydraulic System 2).
- Which hydraulic system is affected (System 1 = normal gear/brakes; System 2 = emergency gear/brakes).
- Gear confirmed down-and-locked, or plan for a gear-up / partial-gear arrival.

## DCS Notes

- Hydraulic System 1 feeds airbrakes, slats (becs), shock cones, gear and wheel brakes; Hydraulic System 2 feeds emergency gear actuators, nosewheel steering, emergency brakes and parking brakes.
- Chuck's Guide documents the emergency landing-gear control and the two hydraulic systems but does not publish a numbered emergency-extension checklist; steps above are paraphrased from those control descriptions.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Mirage 2000C | Part 3, Cockpit & Equipment - Emergency Landing Gear Lever; Hydraulic System 1/2 feed descriptions | Emergency extension control and hydraulic source | paraphrased |

## Conflicts / Open Questions

- No dedicated step-by-step emergency-extension procedure found in Chuck's Guide; needs DCS test to confirm the exact emergency-lever behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear not down/locked | Slow down; normal lever DOWN; if no green, use Emergency Landing Gear Lever (Hyd 2); confirm green; full-length runway. | Chuck's Guide Part 3 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide cockpit/hydraulic descriptions; promoted to paraphrased (single-source, no published step list). | paraphrased |
