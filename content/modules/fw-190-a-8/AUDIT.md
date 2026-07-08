---
module: fw-190-a-8
title: Fw 190 A-8 Audit
status: source-located
last_reviewed: 2026-07-07
---

# Fw 190 A-8 Audit

## Audit Standard

- `source-checked`: every action/note/branch backed by exact source locators.
- `paraphrased`: authored wording cites sources with locators, but exact-locator + DCS test not fully complete for export.
- `source-located`: topic and source candidates found; operational details not ready.
- `needs-source`: no adequate source yet.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Overheat and Power Loss | paraphrased | Official A-8 manual Engine Overheat (p.112) + System Failure (p.114): causes, cowl "Auf", oil-leak land-now, Kommandogerat manual boost/RPM. | DCS test; confirm gauge numeric limits. |
| Engine Failure Forced Landing | paraphrased | Official A-8 manual Engine Failure in Flight (p.113), Emergency Landing (p.117-118): nose-down, jettison, fuel Zu, ignition 0, speeds, belly-landing logic. | DCS test. |
| Cooling Management | paraphrased | Official A-8 manual oil system (p.30), Engine Ventilation Flap lever "Auf/Zu" (p.52), Engine Overheat (p.112). | Confirm exact temperature band on installed module. |
| Spin Recovery | source-located (needs-source) | Only stall-avoidance (nose-down) is documented (p.113); no spin-recovery procedure in the manual. | No verified A-8 spin-recovery source; must not fabricate. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual | Primary emergency wording (BMW 801, air-cooled) | High |
| Chuck's "A-8" PDF | REJECTED - actually D-9 Dora content | N/A |

## Known Conflicts

- Source mislabel: the Chuck's A-8 PDF URL serves D-9 content. Recorded in sources.md; excluded from citations.

## Required Before Export (source-checked / sim-tested)

1. DCS-version test notes for overheat, forced landing, and cooling behavior.
2. Locate a verified A-8 spin-recovery source (official flight-characteristics passage, dev statement, or correct A-8 community guide) before authoring Spin Recovery.
3. Contributor review from experienced A-8 sim pilots.
