---
module: c-101
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for ejecting from the C-101, grounded in the AvioDev developer manual, including the out-of-control "eject immediately" case.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; DCS test and CC-variant confirmation required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| AvioDev DCS C-101EB Flight Manual | Section 5.4 Ejection (p.102) | Ejection posture and firing-handle action; rear-cockpit warning. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.8 Out-of-Control Recovery (p.103) | Eject-immediately criterion without sufficient recovery altitude. | paraphrased |

## Recognition Cues

- Uncontrollable fire, loss of control with insufficient altitude to recover, or unrecoverable engine/airframe damage.
- Out-of-control recovery may cost roughly 800-1500 ft; below that margin, ejection is the action.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Adopt the correct ejection posture (upright, back and head against the seat). | AvioDev Manual 5.4, p.102 | paraphrased |
| 2 | Pull the ejection seat firing handle. | AvioDev Manual 5.4, p.102 | paraphrased |
| 3 | Out of control with no altitude to recover: eject immediately. | AvioDev Manual 5.8, p.103 | paraphrased |

## Decision Points

- Recovery possible with available altitude (neutralize stick and rudder, power lever IDLE) versus eject immediately.
- Fire continues after shutoff (per engine-fire procedure) drives immediate ejection.
- Two-seat coordination: ensure occupant posture before command ejection.

## Notes / Cautions

- WARNING (from the manual): the rear-cockpit occupant must keep his head below the canopy breakers; failure to do so could cause severe or fatal injury.
- Out-of-control recovery: neutralize stick and rudder; power lever to IDLE unless at low altitude where thrust is needed; expect 800-1500 ft loss (Manual 5.8).
- Confirm the DCS ejection binding/sequence and seat arming state; validate CC-variant seat behavior before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Ejection | Adopt correct posture; pull ejection seat firing handle; rear occupant head below canopy breakers. | AvioDev Manual 5.4, p.102 | paraphrased |
| Out of control | If no altitude to recover, eject immediately; otherwise neutralize stick/rudder and power lever IDLE. | AvioDev Manual 5.8, p.103 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from official AvioDev C-101EB Flight Manual Sections 5.4/5.8 with page locators and the rear-cockpit warning. | paraphrased |
