---
module: mig-15bis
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

Abandon the MiG-15bis when the aircraft is unrecoverable (persistent fire, no relight, loss of control). The early ejection seat has limited performance, so altitude and timing matter.

## Recognition Cues

- Fire that will not go out, or a failed relight with no landing option.
- Loss of control or structural failure.
- Approaching the minimum safe ejection altitude with the situation unresolved.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Declare a MAYDAY before leaving the aircraft, if time permits. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 2 | Jettison the canopy (pull the canopy jettison handle). | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 3 | Eject; minimum altitude about 200 m AGL. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 4 | If the seat is unavailable, release the harness and bail out manually. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |
| 5 | After separating from the aircraft, pull the parachute ripcord. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |

## Decision Points

- Eject vs. keep trying: below the ~200 m floor with the situation unresolved, ejecting late is worse than ejecting now.
- Seat available vs. manual bailout: a failed seat means release harness and go over the side.
- Wings-level, controlled ejection is preferable to ejecting mid-departure if control still exists.

## DCS Notes

- The ~200 m AGL minimum is a community sim-use value; the historic seat had no zero-zero capability, so low/inverted ejections are unreliable.
- Not DCS-version tested on this page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | "Bailout / Ejection" card | Primary paraphrase source for the sequence and the ~200 m floor. | paraphrased |
| Shared - Emergency Radio Calls | MAYDAY format | Distress-call structure. | source-checked |

## Conflicts / Open Questions

- Confirm the modeled minimum ejection altitude/attitude in the current DCS MiG-15bis before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Abandon aircraft | MAYDAY (if time); jettison canopy; eject (>~200 m AGL); manual bailout if seat fails; ripcord after clear. | FLIGHT Checklist, MiG-15bis Bailout / Ejection | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence. | paraphrased |
