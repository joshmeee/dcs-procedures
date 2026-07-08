---
module: c-130j
title: C-130J Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# C-130J Audit

For DCS/simulation use only. Not for real-world aviation.

The DCS C-130J is a community module/mod (Anibus/Anubis "Hercules"), not an official ED module. There is no official ED flight manual; sourcing is community-based (cross-check reliability).

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Paraphrased from FLIGHT Checklist "Engine Fire - In Flight" and "Engine Failure - In Flight" (idle, fuel cutoff, fire handle + extinguisher agents, feather, rudder trim, land). | Control names + agent/interval figures need mod checklist confirmation and DCS test. |
| Engine Out Landing | paraphrased | Paraphrased from FLIGHT Checklist "Ditching / Forced Landing" (MAYDAY, brief, jettison cargo, gear per surface, full flaps, Vref+10, engines off, evacuate). | Approach speeds/flap behavior need DCS test. |
| Hydraulic Failure | paraphrased | Paraphrased from FLIGHT Checklist "Hydraulic System Failure" (identify system, backup system, alternate gear, auxiliary brakes, full runway). | Control names + DCS test. |
| Cargo / Crew Emergency | paraphrased | Paraphrased from FLIGHT Checklist "Emergency Descent (Pressurization Loss)" plus crew-brief/cargo-jettison/evacuation from "Ditching / Forced Landing". | Cabin/cargo systems may be simplified in the mod; DCS test needed. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist - C-130J Emergency page | Primary paraphrase source (sim-use sequences) | Medium; community checklist, cross-check reliability. |
| C-130J Mod Tactical Checklist (user file 3314846) | Cross-check | Low-Medium; download-gated, listing verified. |
| ED Forums - DCS: C-130J | Cross-check / patch behavior | Low. |

## Known Conflicts

None recorded. FLIGHT Checklist numeric values (agent intervals, descent altitude, Vref+10) are treated as sim-use figures pending mod-checklist confirmation.

## Required Before Further Promotion

1. Confirm mod-specific control names and numeric limits against the mod's own checklist/manual.
2. Fly/test each procedure in the current DCS C-130J mod and record results.
3. Note that no official ED manual exists; source-checked promotion depends on the mod author's documentation.
