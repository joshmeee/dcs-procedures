---
module: yak-52
title: Yak-52 Audit
status: source-located
last_reviewed: 2026-07-07
---

# Yak-52 Audit

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Chuck Part 8 Emergency Procedures: engine failure in flight, in-flight fire, emergency landing with dead engine. Fuel/mags off for fire; force-land dead engine. | Exact switch positions not transcribed (image-based); no sim test. |
| Landing Gear Emergency | paraphrased | Chuck Part 8 "emergency undercarriage deployment"; pneumatic (air) gear system with emergency air. | Exact valve/handle sequence not transcribed; no sim test. |
| Bailout / Abandon (file: bailout.md) | paraphrased | Chuck Part 8 "parachute jump". Yak-52 has NO ejection seat; egress is over-the-side bailout. | Canopy/harness switchology not transcribed; file should be retitled. |
| Air Restart | source-located | Chuck Part 8 (engine failure in flight) + ED manual located. | M-14P restart step sequence not transcribed. GAP. |

## Data-Integrity Notes (IMPORTANT)

- The Yak-52 has NO ejection seat. The template-generated `ejection.md` was factually wrong; it has been rewritten as a bailout ("parachute jump") procedure and the file renamed to bailout.md. Do not present the Yak-52 as having an ejection seat anywhere.

## Verified Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Yak-52 Guide | DCS technique + emergency set | High (TOC + emergency section list verified); step text image-based. |
| ED Yak-52 Flight Manual | Official primary | Resolves; text not fetch-extractable. |
| DCS User Files Yak-52 checklists | Kneeboard cross-check | Community. |
| FLIGHT Checklist Yak-52 | Startup only | Excluded for emergencies. |

## Known Conflicts

- None (aside from the ejection/bailout title correction noted above).

## Open Review Tasks

- Transcribe exact switchology (fuel cock, magnetos, emergency-air valve, canopy) from a text copy of the guide/manual.
- DONE: renamed ejection.md -> bailout.md and updated the README link.
- Confirm the M-14P air-restart sequence, then upgrade air-restart.md.
