---
module: l-39
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for abandoning the L-39ZA when recovery is no longer viable.

## Status

- Status: `paraphrased`
- Source level: `cross-check` (Chuck's Guide seat controls; FLIGHT Checklist sequence cross-check)
- DCS tested: no

## Recognition Cues

- Engine fire that will not extinguish after the fire procedure.
- Loss of control, unrecoverable failure, or an impractical forced landing.

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Decide early: if the fire persists or a safe landing is impractical, commit to ejection. | Chuck's Guide, Part 7 Engine Fire (eject branch) | paraphrased |
| 2 | If time allows, reduce airspeed and wings-level, and confirm the seat is armed. | FLIGHT Checklist L-39 (Ejection) | paraphrased |
| 3 | Tighten and lock the harness. | FLIGHT Checklist L-39 (Ejection) | paraphrased |
| 4 | Pull the ejection seat handles firmly to initiate the escape sequence. | Chuck's Guide, Part 3 cockpit (Ejection Seat Handles) | paraphrased |
| 5 | If workload allows, make a MAYDAY call with position before ejecting. | general airmanship | paraphrased |

## Decision Points

- Recoverable emergency vs. commit-to-eject (persistent fire, lost control, no landing option).
- Time to slow down and set attitude vs. immediate ejection.

## DCS Notes

- The L-39 uses the KL-39 ejection system; the cockpit "Ejection Unlock Switch" is noted as not functional in the module.
- Chuck's Guide documents the seat handles; the pre-ejection sequence (slow, harness, arm) is a FLIGHT Checklist cross-check.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS L-39ZA Albatros | Part 3, Cockpit - Ejection Seat Handles; KL-39 ejection system | Ejection initiation control | paraphrased |
| FLIGHT Checklist - L-39 Albatros | Emergency page, "Canopy Jettison / Ejection" | Pre-ejection sequence cross-check | paraphrased |

## Conflicts / Open Questions

- No conflict found. Exact handle/keybind behavior needs a DCS test note.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Commit to eject | Persistent fire or no safe landing -> slow, wings level, harness locked, seat armed, pull handles. | Chuck's Guide Part 3 / FLIGHT Checklist | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote from Chuck's Guide seat controls + FLIGHT Checklist sequence; promoted to paraphrased. | paraphrased |
