---
module: black-shark-3
title: Engine Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Engine Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a Ka-50 engine failure, covering single-engine loss and the transition to autorotation if both engines fail.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency | "Dual Engine Failure - Autorotation" checklist | Dual-engine loss sequence and glide/land logic. | paraphrased |
| Chuck's Guide - DCS Ka-50 | Part 8 - Engines & Ancillary Systems; Part 11 - Autorotation | Engine-system context and autorotation flow. | section locator verified; body not extracted |

## Recognition Cues

- One engine rolling back or dead: asymmetric engine parameters, caution/warning indication, reduced available power.
- Rotor RPM sagging under load if remaining power is insufficient for the current collective demand.
- Both engines failing: rapid RPM decay and developing sink (transition to autorotation).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Identify and confirm the failed engine from engine instruments and warnings. | Chuck's Guide, Engines & Ancillary Systems | section locator |
| 2 | If one engine remains, reduce collective demand to what the good engine can sustain and preserve rotor RPM. | Chuck's Guide, Engines & Ancillary Systems | paraphrased (systems-grounded) |
| 3 | Fly the aircraft on the remaining engine; the coaxial design needs no anti-torque correction for the asymmetry. | FLIGHT Checklist, Ka-50 Emergency | paraphrased |
| 4 | If both engines fail, lower the collective fully and enter autorotation. | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |
| 5 | Choose the nearest suitable landing area and land as soon as practical. | FLIGHT Checklist, Ka-50 Emergency | paraphrased |

## Decision Points

- Single-engine power available versus total power loss (drives fly-on versus autorotate).
- Restart attempt worth the altitude/workload, versus committing to a landing.
- Nearest suitable landing option versus continuing the mission on one engine.
- Continued recovery versus ejection if the aircraft becomes uncontrollable.

## Notes / Cautions

- A dedicated single-engine-failure (non-fire) checklist was not separately located; the single-engine steps here are grounded in the engine-system reference and general Ka-50 sim behavior, and are marked accordingly. The dual-engine path is grounded in the FLIGHT Checklist autorotation sequence.
- For a fire on one engine, use [Fire](./fire.md) rather than this page.
- Confirm all steps against the module manual and DCS testing before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| One engine failed | Confirm affected engine; reduce collective to sustainable power; fly on remaining engine; land as soon as practical. | Chuck's Guide, Engines section | paraphrased |
| Both engines failed | Collective full down; autorotate (see Autorotation card). | FLIGHT Checklist, Dual Engine Failure - Autorotation | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased dual-engine path from FLIGHT Checklist, single-engine path grounded in Chuck's engine-system section (locator verified). | paraphrased |
