---
module: l-39
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: major
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for a landing gear that will not extend normally on the L-39ZA, using the emergency extension system.

## Status

- Status: `paraphrased`
- Source level: `cross-check` (Chuck's Guide controls description; FLIGHT Checklist cross-check; a source conflict is noted)
- DCS tested: no

## Recognition Cues

- Landing Gear Extend caution light and gear indicators do not show three-down after selecting gear down.
- Hydraulic system failure indication (main system pressure low), which can prevent normal extension.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Slow to a safe extension speed and select the normal landing gear control lever down. | Chuck's Guide, Part 3 cockpit (landing gear) | paraphrased |
| 2 | If the gear does not extend/lock, use the emergency system: set the Emergency Landing Gear Hydraulic Control Lever to ON (aft). | Chuck's Guide, Part 3 cockpit (Emergency Landing Gear Hydraulic Control Lever) | paraphrased |
| 3 | If needed, arm the emergency hydraulic source (main + emergency hydraulic interconnect / RAT) so the emergency lever has pressure. | Chuck's Guide, Part 3 cockpit (hydraulic interconnect / RAT) | paraphrased |
| 4 | Confirm gear-down indication before the approach; expect degraded braking and plan a full-length runway. | FLIGHT Checklist L-39 (cross-check) | paraphrased |
| 5 | Declare the emergency and land without delay. | general airmanship | paraphrased |

## Decision Points

- Normal extension works, or fall back to the emergency hydraulic landing-gear lever.
- Whether the emergency hydraulic source (interconnect / RAT) must be armed first.
- Gear confirmed down-and-locked, or plan for a partial-gear / gear-up arrival.

## DCS Notes

- Source conflict: FLIGHT Checklist describes an emergency *pneumatic* extension; Chuck's Guide documents an emergency *hydraulic* landing-gear control lever plus a main+emergency hydraulic interconnect and a RAT. This page follows Chuck's Guide (primary); verify the modeled control in DCS.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros | Part 3, Cockpit - Emergency Landing Gear Hydraulic Control Lever; Main & Emergency Hydraulic System Interconnect; RAT hydraulic valve | Emergency extension controls and hydraulic source | paraphrased |
| FLIGHT Checklist - L-39 Albatros | Emergency page, "Hydraulic System Failure" (gear via emergency system) | Cross-check on emergency extension and braking | paraphrased |

## Conflicts / Open Questions

- Pneumatic (FLIGHT Checklist) vs. hydraulic (Chuck's) emergency extension. Needs DCS test to confirm the modeled system.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear not down/locked | Slow down; normal lever down; if no lock, Emergency Landing Gear Hydraulic Lever ON (aft); arm emergency hyd source if needed; confirm down; full-length runway. | Chuck's Guide Part 3 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide cockpit controls + FLIGHT Checklist; promoted to paraphrased; recorded pneumatic/hydraulic conflict. | paraphrased |
