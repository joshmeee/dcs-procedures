---
module: uh-1h
title: UH-1H Huey Audit
status: source-located
last_reviewed: 2026-07-07
---

# UH-1H Huey Audit

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Failure and Autorotation | source-checked (retained) | Corroborated: research handoff + Chuck's Guide Part 10 Autorotation "Corrective Actions" + Part 8 RPM Governor + shared rotorcraft power-loss doc. Collective down, preserve rotor RPM, flare/cushion; dead man's curve added. | Exact rotor-RPM targets / flare height from official manual text not transcribed; no sim test logged. |
| Governor Failure | paraphrased | GOV switch EMERGENCY + manual throttle governing coordinated with collective (Chuck's Guide Part 8 RPM Governor & Droop Compensator; autorotation technique). | Nominal RPM band/placard limits not transcribed; no sim test. |
| Hydraulic Failure | source-located | Located: Chuck's Guide Part 8 "Hydraulic System"; ED manual hydraulic/emergency section. | Step sequence/switchology not extractable from image-based sources. GAP. |
| Tail Rotor Thrust Loss | source-located | No dedicated section in Chuck's Guide TOC; ED manual emergency section is the located primary. | No verified step text. GAP. |
| Battle Damage RTB | source-located | No dedicated source section; treat as a composite of the above plus general RTB judgment. | No verified step text. GAP. |

## Special Note (per task)

- The autorotation procedure was previously `source-checked` from a research handoff only. It is now corroborated by TWO independent verified sources (Chuck's Guide Part 10, verified TOC; and the shared rotorcraft power-loss doc), plus the ED manual as a located primary. The GOV-EMERGENCY and dead-man's-curve details from Chuck's guide match the handoff. Status retained at `source-checked` per instruction; the corroboration removes the previous single-source weakness. Residual weakness: the specific numeric targets (rotor RPM, flare height) are still not quoted from an authoritative text layer.

## Verified Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Chuck's Guide UH-1H | DCS technique + systems | High (full TOC verified); step text image-based. |
| ED UH-1H Flight Manual | Official primary | Resolves; text not fetch-extractable. |
| Shared rotorcraft power-loss doc | Family cross-check | Internal, verified. |

## Known Conflicts

- None.

## Open Review Tasks

- Transcribe rotor-RPM targets and flare technique from a text copy of the ED UH-1H manual.
- Find/transcribe the hydraulic-failure and tail-rotor-failure step sequences, then upgrade those files.
- Add cockpit locator visuals for the GOV switch, hydraulic control, and collective.
