---
module: mig-19p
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

Abandon the MiG-19P when the aircraft is unrecoverable (persistent fire, no relight, loss of control). The early seat needs altitude and some speed, so do not delay the decision.

## Recognition Cues

- Fire that will not go out, or a failed dual-engine relight with no landing option.
- Loss of control, especially below about 2,000 m AGL.
- Approaching the minimum ejection altitude with the situation unresolved.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Make a MAYDAY call if time permits. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |
| 2 | If time permits, orient into wind and wings-level. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |
| 3 | Pull the ejection handle. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |
| 4 | Minimum altitude about 150 m in level flight. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |
| 5 | If uncontrolled below about 2,000 m, eject immediately. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |

## Decision Points

- Controlled ejection (into wind, wings-level) vs. immediate ejection: if control is lost below ~2,000 m, do not wait.
- Time for a MAYDAY vs. no time: the call is secondary to leaving a doomed aircraft above the floor.
- Altitude margin: the ~150 m level-flight minimum shrinks fast in a dive or bank.

## DCS Notes

- ~150 m level-flight minimum and the ~2,000 m uncontrolled-eject cue are community sim-use values; not DCS-version tested here.
- Ejecting late/low or inverted in this early seat is unreliable.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-19P Emergency | "Ejection" card | Primary paraphrase source for the sequence and altitude cues. | paraphrased |
| Shared - Emergency Radio Calls | MAYDAY format | Distress-call structure. | source-checked |

## Conflicts / Open Questions

- Confirm the modeled minimum ejection altitude/attitude in the current DCS MiG-19P before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Abandon aircraft | MAYDAY if time; into wind/wings-level if time; pull handle; min ~150 m level; if uncontrolled below ~2,000 m, eject now. | FLIGHT Checklist, MiG-19P Ejection | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sequence. | paraphrased |
