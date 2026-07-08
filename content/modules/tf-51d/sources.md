---
module: tf-51d
title: TF-51D Sources
status: source-located
last_reviewed: 2026-07-07
---

# TF-51D Sources

For DCS/simulation use only. Not for real-world aviation.

The TF-51D is the unarmed dual-control trainer variant of the P-51D. It shares the airframe, Packard V-1650 (Merlin) engine, and systems, so P-51D documentation applies directly to flight and engine emergencies.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS P-51D Mustang | https://chucksguides.com/aircraft/dcs/p-51d/ | Verified table of contents: Part 6 Landing, Part 7 Engine & Fuel Management (incl. Engine Operation & Limits), Part 8 Aircraft Limitations, Part 14 Taming Taildraggers. DCS-specific engine/cooling and landing context. | Community guide (authoritative) | High that these sections exist (verified TOC); step text is image-based, not fetch-extractable |
| DCS P-51D Flight Manual (Eagle Dynamics), official PDF | https://www.digitalcombatsimulator.com/upload/iblock/aa2/DCS-P-51D_Flight_Manual_EN.pdf | Official manual. Contains a "Landing Emergencies" section (forced landing over doubtful terrain, belly landing, forced landing at night). URL resolves; PDF not fetch-extractable. | Official / primary | Medium (resolves; text not fetch-verified) |
| P-51D - Hoggit DCS World Wiki | https://wiki.hoggitworld.com/view/P-51D | Verified: confirms the Mustang's engine needs a hands-on approach and manual radiator management; links the official pilot manual and guide. | Community wiki | Cross-check (verified readable) |

## Notes on Excluded / Blocked Sources

- ED forum "Managing Heat" thread (forum.dcs.world/topic/241764) returned HTTP 403 to fetch; excluded (could not verify). Specific coolant numbers seen only in unverified search snippets are deliberately NOT cited.
- FLIGHT Checklist lists only the P-51D (no separate TF-51D) and only as a startup checklist; excluded as an emergency source.
- Chuck's P-51D guide has no dedicated spin-recovery section in its TOC.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
