---
module: mirage-f1
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for abandoning the Mirage F1. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | If able, reduce speed and altitude toward a survivable ejection state. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |
| 2 | Assume an upright body position: head back, feet on the rests. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |
| 3 | Pull the ejection handle. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |
| 4 | Hold a firm position through seat firing. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |
| 5 | After chute deployment, steer clear of the wreckage. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |
| 6 | Prepare harness releases and survival kit before landing. | FLIGHT Checklist, Mirage F1CE Emergency (Ejection) |

## Recognition Cues

- Loss of control, unrecoverable departure, fire that will not clear, or an unavoidable impact.
- Altitude/energy decaying toward the seat envelope limit.

## Decision Points

- Controllable enough to slow and set posture vs. eject now.
- Time to make a MAYDAY call and set up vs. immediate ejection when uncontrolled and low.

## DCS Notes

- Set body posture before pulling the handle to reduce injury in the modeled sequence.
- Bind the ejection command clearly and know the two-stage handle behavior for your build.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mirage F1CE Emergency | https://flightchecklist.app/dcs/mirage-f1ce/emergency - Ejection card | Sim-use ejection posture and sequence. | paraphrased |

## Conflicts / Open Questions

- Exact modeled seat envelope (minimum altitude/speed) needs primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Decision to eject | If able, slow/descend; head back, feet on rests; pull handle; hold firm; after chute, steer clear + prep releases. | FLIGHT Checklist, Mirage F1CE Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
