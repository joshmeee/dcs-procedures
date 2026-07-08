---
module: c-130j
title: C-130J Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# C-130J Source Registry

For DCS/simulation use only. Not for real-world aviation.

The DCS C-130J is a community module/mod (Anibus/Anubis "Hercules"), not an official Eagle Dynamics module. Sourcing is therefore community-based, cross-check reliability. This registry lists verified sources only.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - C-130J Emergency | https://flightchecklist.app/dcs/c-130j/emergency | Sim-use emergency sequences: engine fire in flight, engine failure in flight, hydraulic system failure, emergency descent (pressurization loss), generator/electrical emergency, ditching/forced landing. Verified live and C-130J-specific. | cross-check (community sim checklist) | Medium |
| FLIGHT Checklist - C-130J (startup/normal) | https://flightchecklist.app/dcs/c-130j | Normal/start context, including a start abort caution (abort if TIT exceeds 300 C on start or fails to rise within 10 s). | cross-check | Low-Medium |
| C-130J Mod Tactical Checklist (user file 3314846) | https://www.digitalcombatsimulator.com/en/files/3314846/ | Community tactical checklist blending real-world and DCS procedures; kneeboard pages. Listing verified. | cross-check (DCS User Files) | Low-Medium |
| ED Forums - DCS: C-130J | https://forum.dcs.world/forum/1364-dcs-c-130j/ | Community discussion, patch behavior, known issues. Forum resolves. | cross-check | Low |

## Blocked / Unreadable Sources

- No official Eagle Dynamics C-130J flight manual exists (community mod).
- DCS User File (3314846) and Scribd copies are download/binary-gated; listings verified but content was not machine-extractable this pass.
- Real-world USAF C-130J emergency guides exist online but are not sim-specific and are not used as procedure source text here.

## Conflict Policy

When sources conflict, prefer current module/mod documentation, then tested DCS behavior, then high-quality community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
