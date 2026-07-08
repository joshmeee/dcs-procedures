---
module: mig-21bis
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

Compact sim-use checklist for abandoning the MiG-21bis on its KM-1 ejection seat. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Commit to ejection and pull the KM-1 seat handle. | FLIGHT Checklist, MiG-21bis Emergency (Ejection) |
| 2 | Respect the seat envelope: roughly 100 m altitude at 200 km/h as a usable minimum. | FLIGHT Checklist, MiG-21bis Emergency (Ejection) |
| 3 | If time permits, orient into wind with wings level before firing. | FLIGHT Checklist, MiG-21bis Emergency (Ejection) |
| 4 | If time permits, make a MAYDAY call. | FLIGHT Checklist, MiG-21bis Emergency (Ejection) |
| 5 | If uncontrolled below roughly 2,000 m, eject immediately - do not troubleshoot. | FLIGHT Checklist, MiG-21bis Emergency (Ejection) |

## Recognition Cues

- Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.
- Altitude decaying toward the seat envelope limit.

## Decision Points

- Controllable enough to set up the ejection (into wind, wings level) vs. eject now.
- The dominant rule: uncontrolled and low means immediate ejection over any further attempt.

## DCS Notes

- The KM-1 is not a modern zero-zero seat; the ~100 m / 200 km/h floor and ~2,000 m immediate-ejection cue reflect that limited envelope.
- Bind the ejection command clearly; the KM-1 sequence takes time to work through the envelope.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-21bis Emergency | https://flightchecklist.app/dcs/mig-21bis/emergency - Ejection card | Sim-use ejection envelope and sequence. | paraphrased |

## Conflicts / Open Questions

- Exact KM-1 modeled envelope needs primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Decision to eject | Pull KM-1 handle; if time, into wind + wings level + MAYDAY; if uncontrolled below ~2,000 m, eject immediately. | FLIGHT Checklist, MiG-21bis Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
