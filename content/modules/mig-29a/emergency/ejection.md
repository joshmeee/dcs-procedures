---
module: mig-29a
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

Compact sim-use checklist for abandoning the MiG-29 on its K-36DM ejection seat. Paraphrased from a DCS-specific sim-use source; not primary-source-checked. Applies across the DCS MiG-29 Fulcrum family (full-fidelity MiG-29A and Flaming Cliffs MiG-29S); the source page is FLIGHT Checklist's MiG-29S emergency card.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Commit to ejection and pull the handle on the K-36DM seat. | FLIGHT Checklist, MiG-29S Emergency (Ejection) |
| 2 | The K-36DM functions at zero altitude and zero speed (zero-zero capable). | FLIGHT Checklist, MiG-29S Emergency (Ejection) |
| 3 | Both the overhead and lower handles are available. | FLIGHT Checklist, MiG-29S Emergency (Ejection) |
| 4 | If time allows, orient into wind with wings level. | FLIGHT Checklist, MiG-29S Emergency (Ejection) |
| 5 | If uncontrolled below roughly 6,000 ft, eject immediately. | FLIGHT Checklist, MiG-29S Emergency (Ejection) |

## Recognition Cues

- Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.
- Altitude decaying while control is in doubt.

## Decision Points

- Controllable enough to set up the ejection (into wind, wings level) vs. eject now.
- The dominant rule: uncontrolled and below ~6,000 ft means immediate ejection over any further attempt.

## DCS Notes

- The K-36DM is a modern zero-zero seat, so a ground/low-speed ejection is survivable, unlike the older seats in the single-engine modules.
- Either handle fires the seat; bind the ejection command clearly.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-29S Emergency | https://flightchecklist.app/dcs/mig-29s/emergency - Ejection card | Sim-use ejection sequence and K-36DM envelope. | paraphrased |

## Conflicts / Open Questions

- Exact modeled K-36DM behavior/limits need primary-source/sim-test confirmation.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Decision to eject | Pull K-36DM handle (zero-zero capable); if time, into wind + wings level; if uncontrolled below ~6,000 ft, eject immediately. | FLIGHT Checklist, MiG-29S Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist MiG-29S sim-use source. | paraphrased |
