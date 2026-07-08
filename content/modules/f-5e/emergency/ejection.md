---
module: f-5e
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Decision criteria for abandoning the F-5E and use of the ejection seat. The official manual documents ejection primarily as a decision threshold within other emergencies rather than a long switch sequence.

## Recognition Cues

- Loss of control or an unrecoverable situation (confirmed fire, both hydraulic systems failed, structural/control loss).
- Deteriorating aircraft state where continued recovery is more dangerous than leaving the aircraft.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Decide early: eject while still within seat envelope rather than pressing a losing recovery. | Official F-5E Flight Manual, Emergency Procedures | paraphrased |
| 2 | Confirmed engine fire that cannot be controlled: EJECT. | Official F-5E Flight Manual, Engine Fire (p.259) | paraphrased |
| 3 | Both hydraulic systems failed (flight control impossible): EJECT. | Official F-5E Flight Manual, Hydraulic Systems Failure (p.268) | paraphrased |
| 4 | If time allows, trade for a safe attitude/altitude and wings-level before pulling. | Official F-5E Flight Manual, Emergency Procedures | paraphrased |
| 5 | Pull the ejection seat handle (F-5E is fitted with the SIII S-3 seat). | Official F-5E Flight Manual, cockpit (ejection seat) | paraphrased |

## Decision Points

- Is the aircraft controllable right now? If not, and no recovery is available, eject.
- Fire confirmed / dual hydraulic failure are explicit manual eject triggers.
- Altitude and attitude: eject without delay if low or out of control; otherwise clean up attitude first.

## DCS Notes

- The manual gives ejection as a decision threshold inside the fire and hydraulic-failure procedures rather than a detailed switch flow; exact seat sequencing/keybind still needs a DCS test note before promotion beyond paraphrased.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS F-5E-3 Flight Manual (Eagle Dynamics) | Engine Fire p.259 ("If fire is confirmed - EJECT"); Hydraulic Systems Failure p.268 ("both systems fail... Eject"); cockpit ejection-seat (SIII S-3) | Primary eject decision criteria and seat identification. | paraphrased |

## Conflicts / Open Questions

- Manual documents eject criteria, not a step-by-step handle/sequence; DCS seat behavior and keybind still need a test note.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Unrecoverable / confirmed fire / dual hydraulic loss | Wings-level if time allows; pull ejection handle; do not delay if low or out of control. | Official F-5E Manual p.259, p.268 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote as eject decision criteria from official DCS F-5E manual (fire + dual hydraulic triggers, SIII S-3 seat). | paraphrased |
