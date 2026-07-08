---
module: c-101
title: C-101 Aviojet Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# C-101 Aviojet Source Registry

For DCS/simulation use only. Not for real-world aviation.

The DCS C-101 is developed by AvioDev. The official AvioDev flight manual is the primary source and includes a full emergency-procedures chapter (Section 5). This registry lists verified sources only.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| AvioDev DCS C-101EB Flight Manual (official) | https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/316966/manuals/DCS_C-101EB_Flight_Manual_EN.pdf | Official developer manual. Section 5 EMERGENCY PROCEDURES (pp. 102-106): wheel brake failure, rejected takeoff, engine failure/fire during takeoff, ejection, engine fire in flight, engine damaged in flight, in-flight restart, out-of-control recovery, max glide, emergency gear extension, hydraulic failure, flame-out landing, landing with hydraulic/brake failure. Section 6 OPERATING LIMITATIONS (pp. 108-109). Extracted and read this pass. | official (developer) | High |
| Steam manual entry (redirect to CDN PDF above) | https://store.steampowered.com/manual/316966 | Stable official redirect to the AvioDev manual PDF. Verified 302 to the Fastly CDN URL. | official | High |
| Chuck's Guide - DCS C-101CC | https://chucksguides.com/aircraft/dcs/c-101cc/ | Confirmed "Part 15 - Emergency Procedures" section plus systems/engine-management context. Section names verified; body is a downloadable/JS PDF (not machine-read this pass). | secondary (community guide) | Medium |
| ED "Emergency Procedures for C-101EB / C-101CC" (user file 3307058) | https://www.digitalcombatsimulator.com/en/files/3307058/ | Kneeboard-size C-101 emergency procedures, author-stated as summarized from the real C-101EB flight manual, the DCS C-101CC manual, and ED forum info. Listing verified. | cross-check (DCS User Files) | Medium |

## Notes on Variants

- The extracted manual is the C-101EB. The DCS C-101CC shares the same airframe/emergency logic with minor differences (per the ED kneeboard file, which ships separate EB and CC versions). Procedure pages cite the EB manual and flag CC-specific confirmation where relevant.

## Blocked / Unreadable Sources

- AvioDev's own site (aviodev.com) was unreachable this pass (connection timed out); the official manual was instead obtained via the stable Steam CDN mirror above.
- Chuck's Guide C-101CC body text is a downloadable/JS-rendered PDF; only the table of contents (Part 15 name) was machine-readable, so Chuck's is cited as a section locator, not as paraphrase source text.

## Conflict Policy

When sources conflict, prefer the official AvioDev manual, then current developer statements, then tested DCS behavior, then community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
