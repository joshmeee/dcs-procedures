---
module: mirage-f1
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for a hydraulic system failure in the Mirage F1. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Identify the affected system from the warning panel. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |
| 2 | Reduce airspeed. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |
| 3 | Confirm the standby/emergency hydraulics are activated. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |
| 4 | Use emergency gear extension if the normal system is unavailable. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |
| 5 | Avoid high-G and abrupt control inputs. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |
| 6 | Plan a straight-in approach and expect a longer landing roll. | FLIGHT Checklist, Mirage F1CE Emergency (Hydraulic Failure) |

## Recognition Cues

- Hydraulic warning on the panel, pressure gauge decay, or degraded/heavier control response.
- Possible loss of normal gear, flaps, or wheel braking depending on the affected system.

## Decision Points

- Which system is lost, and is standby/emergency hydraulic power available?
- Normal gear extension vs. emergency (gravity/backup) extension.
- Straight-in recovery vs. eject if control degrades further.

## DCS Notes

- Expect a longer landing roll if braking/anti-skid is degraded; plan the runway accordingly.
- Emergency gear extension is referenced here; a dedicated gear-emergency procedure is not separately sourced yet (see [Landing Gear Emergency](./landing-gear-emergency.md)).

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Mirage F1CE Emergency | https://flightchecklist.app/dcs/mirage-f1ce/emergency - Hydraulic Failure card | Sim-use hydraulic-failure sequence including emergency gear extension. | paraphrased |

## Conflicts / Open Questions

- Which flight controls/services are lost per system, and the emergency-extension mechanism, need primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Hydraulic failure | Identify system on warning panel; reduce speed; confirm standby/emergency hydraulics; emergency gear if needed; no high-G; straight-in, long roll. | FLIGHT Checklist, Mirage F1CE Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
