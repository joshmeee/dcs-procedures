---
module: mig-15bis-fc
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

![Generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)

## Purpose

Abandon the Flaming Cliffs MiG-15bis when unrecoverable (persistent fire, no relight, loss of control). Same early-seat limits as the full-fidelity airframe; executed via the FC ejection keybind.

## Recognition Cues

- Fire that will not go out, or a failed relight with no landing option.
- Loss of control or structural failure.
- Approaching the minimum safe ejection altitude unresolved.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Declare a MAYDAY before leaving the aircraft, if time permits. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 2 | Eject (FC ejection keybind; canopy jettison and seat fire in sequence). | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 3 | Minimum altitude about 200 m AGL, wings-level where possible. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |

## Decision Points

- Eject vs. keep trying: below the ~200 m floor with the situation unresolved, ejecting late is worse than now.
- Controlled ejection (wings-level) preferable to ejecting mid-departure if control still exists.

## DCS Notes

- FC variant: ejection is a single keybind; there is no separate clickable canopy-jettison then seat-fire.
- The ~200 m AGL minimum is a community sim-use value; the historic seat had no zero-zero capability. Not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | "Bailout / Ejection" card | Primary paraphrase source for the shared-airframe sequence and ~200 m floor. | paraphrased |
| Shared - Emergency Radio Calls | MAYDAY format | Distress-call structure. | source-checked |

## Conflicts / Open Questions

- Confirm the modeled minimum ejection altitude/attitude in the current DCS FC MiG-15bis before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Abandon aircraft | MAYDAY if time; eject (keybind); min ~200 m AGL, wings-level. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified MiG-15bis FLIGHT sequence with FC-keybind framing. | paraphrased |
