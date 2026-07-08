---
module: black-shark-3
title: Black Shark 3 Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# Black Shark 3 Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Ka-50 Black Shark 3 procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Ka-50 Black Shark Emergency | https://flightchecklist.app/dcs/ka-50-black-shark/emergency | Sim-use emergency sequences: engine fire (single), dual-engine failure / autorotation, ejection, hydraulic failure, overtorque/overspeed, electrical failure. Verified live and Ka-50-specific. | cross-check (community sim checklist) | Medium |
| Chuck's Guide - DCS Ka-50 Black Shark | https://chucksguides.com/aircraft/dcs/ka-50/ | Confirmed sections: Part 11 - Autorotation; Part 8 (Engines & Ancillary Systems) Section 7 - Fire Protection. Systems terminology and cockpit flow. | secondary (community guide) | Medium |
| ED Ka-50 III Comprehensive Checklist (user file 3343390) | https://www.digitalcombatsimulator.com/en/files/3343390/ | Community checklist package for current Ka-50 III; listed for emergency coverage cross-check. Verified listing resolves. | cross-check (DCS User Files) | Low-Medium |
| ED Ka-50 Kneeboard Checklists (user file 3317323) | https://www.digitalcombatsimulator.com/en/files/3317323/ | Kneeboard formatting and normal/checklist context. Verified listing resolves. | cross-check (DCS User Files) | Low |

## Blocked / Unreadable Sources

- Chuck's Guide PDF body text is delivered as a downloadable/JS-rendered PDF; only the table of contents (section names) was machine-readable. Section locators are verified; exact step wording was not extracted, so Chuck's Guide is cited as a secondary section-locator only, not as paraphrase source text.
- ED User Files (3343390, 3317323) are download-gated; listing pages verified but file contents were not extractable in this pass.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
