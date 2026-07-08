---
module: fw-190-d-9
title: Spin Recovery
category: Emergency
status: source-located
severity: critical
source_level: gap
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Spin Recovery

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Placeholder for an Fw 190 D-9 spin/departure recovery procedure. Not yet supported by a verified source.

## Status

- Status: `source-located` (gap)
- Source level: `gap` - no in-air stall/spin recovery procedure found in the verified source
- DCS tested: no

## Source Gap

- The verified source (Chuck's Guide - DCS Fw 190 D-9 Dora) covers ground handling in "Taming Taildraggers" (takeoff/landing directional control) but does NOT publish an in-air stall or spin recovery procedure with control inputs.
- No authoritative DCS-specific spin-recovery steps for this module were located during this pass, so no procedure is written here (per the no-fabrication rule).

## Recognition Cues (general, unsourced for this module)

- Departure from controlled flight: uncommanded roll/yaw, nose drop, rotation, and high sink at low airspeed.

## What Is Needed Before Authoring

- An authoritative DCS source (official/dev note, a reputable community tutorial with timestamped inputs, or verified sim testing) documenting the D-9's stall/spin behavior and the recovery control sequence.
- DCS-version test notes confirming the modeled recovery inputs and altitude loss.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora | Part 13 Taming Taildraggers (ground handling only) | Confirms the guide has no in-air spin recovery procedure | source-located (gap) |

## Conflicts / Open Questions

- No spin-recovery procedure exists in the verified source; this page intentionally remains a gap rather than fabricating steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Verified Chuck's Guide has no in-air spin recovery; recorded gap; left source-located. | source-located |
