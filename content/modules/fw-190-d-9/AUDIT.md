---
module: fw-190-d-9
title: Fw 190 D-9 Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Fw 190 D-9 Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers |
|---|---|---|---|
| Cooling Management | paraphrased | Chuck's Guide Part 7 radiator flaps + temperature/pressure limits, exact values | Single-source; needs DCS test |
| Engine Overheat and Power Loss | paraphrased | Chuck's Guide Part 7 overheat remedies, power/time table, MGB Notzug caps (1.55 ATA / 2700 RPM) | Single-source; needs DCS test |
| Engine Failure Forced Landing | paraphrased | Chuck's Guide Part 6 landing numbers + Part 3 emergency gear-release; adapted (no printed dead-stick procedure) | Single-source, adapted; needs DCS test |
| Spin Recovery | source-located (gap) | No in-air spin procedure in the verified source | Needs an authoritative spin-recovery source + testing |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide - DCS Fw 190 D-9 Dora (PDF) | Primary DCS switchology | High for cooling/overheat; medium for forced landing (adapted) |
| DCS Fw 190 D-9 Flight Manual (official ED PDF) | Would be primary | BLOCKED - scanned image-only PDF, no text layer to verify |

## Blockers / Gaps

- Official ED manual is image-only; could not extract procedure text for a second source.
- No verified spin-recovery source; spin-recovery.md left as a gap.
- No DCS-version test notes yet; ceiling remains `paraphrased`.

## Required Before Further Promotion

1. Obtain a text-readable official manual (or OCR pass) for an independent cross-check.
2. Find/verify a spin-recovery source and test it.
3. Fly/test each promoted procedure in current DCS and record version + behavior.
