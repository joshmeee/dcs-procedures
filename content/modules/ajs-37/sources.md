---
module: ajs-37
title: AJS-37 Viggen Sources
status: source-located
last_reviewed: 2026-07-08
---

# AJS-37 Viggen Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for AJS-37 procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Covers | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS AJS-37 Viggen | https://chucksguides.com/aircraft/dcs/ajs-37/ | Engine flameout - air engine restart procedure (throttle idle, descend below relight altitude, ATERSTART button, manual fuel regulator, fallback normal start), compressor stall/surge behavior, engine & fuel management. HTML page exposes the section list; full step text is in the linked PDF. | secondary | high (page verified; covers flameout/air-restart and compressor stall) |

## Leads (not yet fetch-verified)

| Source | URL | Note |
|---|---|---|
| AJS-37 Viggen official manual (Heatblur/Leatherneck) | https://www.viggentools.se/assets/AJS%2037%20Viggen%20Manual24.pdf | Developer manual PDF; use for primary switchology once fetch-verified. |
| AJS-37 Operator Checklist | https://dcs.beyondreality.se/pdfs/AJS-37-OperatorChecklist.pdf | Community operator checklist; kneeboard/topic cross-check. |
| Hoggit wiki - AJS-37 | https://wiki.hoggitworld.com/view/AJS-37 | Community systems reference. |

## Notes and Blocked Sources

- The developer manual normally ships inside the module (DCSWorld\Mods\aircraft\AJS37\Doc) and via viggen.training; those local/interactive copies are the authoritative primary source but were not fetched this pass.
- Only Air Restart and Engine Fire / Failure are supported well enough to paraphrase. Hydraulic Failure, Ejection, and Landing Gear Emergency remain source-located: no source explicitly covering those AJS-37 topics was verified this pass.

## Conflict Policy

When sources conflict, prefer current official developer documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
