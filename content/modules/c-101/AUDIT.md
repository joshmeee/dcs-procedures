---
module: c-101
title: C-101 Aviojet Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# C-101 Aviojet Audit

For DCS/simulation use only. Not for real-world aviation.

The official AvioDev C-101EB Flight Manual (Section 5 EMERGENCY PROCEDURES, pp. 102-106) was extracted and read this pass and is the primary source for all four procedures. The manual is the EB variant; the DCS C-101CC shares the emergency logic with minor differences (flag CC-specific items on test).

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | AvioDev Manual 5.5 (fire in flight: power lever close, fuel shutoff, eject if continues), 5.6 (damaged engine: idle, no restart), 5.3 (takeoff reject/continue). Page locators cited. | DCS test; confirm CC-variant switchology. |
| Air Restart | paraphrased | AvioDev Manual 5.7 (power lever IDLE/START, ignition), airstart cycle >=10 s (Section 6), 5.9 glide (~2 NM/1000 ft), 5.12 flame-out landing speeds. | DCS test; confirm CC-variant. |
| Landing Gear Emergency | paraphrased | AvioDev Manual 5.10 (below 150 KIAS, open TREN gear CB, pull emergency handle), 5.11 hydraulic effects, 5.13 emergency braking. | DCS test; confirm CC-variant. |
| Ejection | paraphrased | AvioDev Manual 5.4 (posture, firing handle, rear-cockpit head-below-breakers warning), 5.8 out-of-control eject-immediately criterion. | DCS test; confirm CC seat behavior/binding. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| AvioDev DCS C-101EB Flight Manual (official) | Primary paraphrase source; exact section + page locators | High; official developer manual, read this pass. |
| Chuck's Guide C-101CC (Part 15) | Secondary section locator | Medium; section confirmed, body not machine-read. |
| ED "Emergency Procedures for C-101EB/CC" kneeboard (3307058) | Cross-check | Medium; download-gated, listing/derivation verified. |

## Known Conflicts

None found between the manual sections used. EB vs CC differences are minor per the ED kneeboard file; treat CC switchology as "confirm on test."

## Required Before Further Promotion

1. Fly/test each procedure in the current DCS C-101CC and record results.
2. Confirm CC-variant control names (power lever detents, ignition/START, TREN CB, ejection binding) against the C-101CC manual/cockpit.
3. Promote to `source-checked` once every checklist row has an exact CC-confirmed cockpit locator (EB page locators are already attached).
