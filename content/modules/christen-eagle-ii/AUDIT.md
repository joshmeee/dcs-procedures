---
module: christen-eagle-ii
title: Christen Eagle II Audit
status: source-located
last_reviewed: 2026-07-07
---

# Christen Eagle II Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | source-located | Module is a simple day-VFR aerobatic biplane; an official manual reportedly has an Emergency Procedures chapter. | No readable copy of the official manual reachable this pass; cannot paraphrase steps without fabrication. |
| Forced Landing | source-located | Reported "Emergency Landing" section in the official manual. | Same as above. |
| Spin Recovery | source-located | Reported "Spins" chapter in the official manual (relevant for an aerobatic type). | Same as above. |
| Smoke System Abnormal | source-located | Smoke system exists on the aircraft; no dedicated abnormal procedure verified in any readable source. | Same as above; may need DCS test observation instead of a manual. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Official Magnitude 3 manual | Would be primary | Exists but NOT reachable in readable form (host dead, no Steam CDN, forum 403). |
| ED / Steam product pages | Confirm module scope | Verified; no procedure text. |
| Airgoons wiki | Cross-check | Read; explicitly notes no emergency procedures and a shallow manual. |

## Known Conflicts

None. Kept honestly at `source-located`: no readable emergency-procedure source was obtained, so no steps were paraphrased.

## Required Before Promotion

1. Obtain a readable copy of the official Magnitude 3 Christen Eagle II manual (in-game Doc folder, ED download, or a live mirror) and extract the Emergency Procedures / Spins / Emergency Landing / Bail Out sections.
2. Alternatively, DCS-test the modeled behaviors (engine failure glide, spin recovery inputs, smoke-system handling) and record observed procedures with test notes.
3. Only then paraphrase with exact locators.
