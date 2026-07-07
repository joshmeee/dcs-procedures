---
module: fa-18c
title: Bolter / Wave-Off
category: Carrier Recovery
status: paraphrased
severity: urgent
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Bolter / Wave-Off

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Build a carrier-recovery abnormal procedure for DCS F/A-18C bolter and wave-off scenarios. This belongs near emergency procedures because it is time-critical, but it should stay separate from aircraft-system failures.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Identifies bolter/wave-off as a checklist candidate. | cross-check only |
| Minsky F/A-18C Kneeboard Suite | CASE recovery package references | Carrier recovery formatting/context. | cross-check |
| DCS Supercarrier guide | carrier recovery context to locate | DCS-specific carrier environment. | pending locator |
| Authorized carrier procedure source | bolter/wave-off section | Final action sequence and pattern re-entry. | needed |

## Recognition Cues

- Missed arrestment/bolter.
- LSO-directed wave-off.
- Unsafe approach state requiring immediate climb-away.

## Immediate Actions

These are non-final carrier-recovery structure notes.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Establish safe climb-away from the landing area. | primary source needed | needs-source |
| 2 | Configure and fly the source-checked bolter/wave-off path. | primary source needed | needs-source |
| 3 | Re-enter the appropriate recovery pattern using source-checked CASE procedures. | DCS carrier recovery sources needed | needs-source |
| 4 | Communicate or comply with DCS/mission carrier procedures as applicable. | DCS Supercarrier context needed | needs-source |

## Decision Points

- Bolter versus wave-off.
- Day/night and CASE recovery differences.
- Fuel state and divert decision.
- Supercarrier ATC/LSO behavior versus non-Supercarrier carrier ops.

## Notes / Cautions

- Keep this categorized as `Carrier Recovery`, not `Aircraft Systems`.
- Future app views should let users include/exclude carrier-abnormal procedures from emergency exports.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| Why separate bolter/wave-off from system emergencies? | It is a carrier recovery abnormal with different sources and review logic. | contributor-authored | draft |
| What source is still needed? | Carrier procedure locator and DCS Supercarrier behavior notes. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from topic stub and flagged as carrier-recovery abnormal. | paraphrased |
