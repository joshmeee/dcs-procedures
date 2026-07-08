---
module: christen-eagle-ii
title: Christen Eagle II Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# Christen Eagle II Source Registry

For DCS/simulation use only. Not for real-world aviation.

The DCS Christen Eagle II is by Magnitude 3 LLC. An official module manual exists and is reported to include an Emergency Procedures chapter, but no live, machine-readable copy was reachable this pass. Procedures therefore remain `source-located` (honest gap) rather than being paraphrased from unread text.

## Verified / Located Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS: Christen Eagle II product page (ED) | https://www.digitalcombatsimulator.com/en/products/planes/christen_eagle/ | Official module page; confirms Magnitude 3 authorship and day-VFR aerobatic scope. Resolves. No direct manual PDF link found. | official (page) | Confirms module; no procedure text |
| DCS: Christen Eagle II on Steam (AppID 1024703) | https://store.steampowered.com/app/1024703/DCS_Christen_Eagle_II/ | Official store page. Steam manual redirect (store.steampowered.com/manual/1024703) resolves to the store home, i.e. no Steam-hosted manual PDF. | official (page) | No manual on Steam CDN |
| ED Forums - "The manual" (Christen Eagle II) | https://forum.dcs.world/topic/196546-the-manual/ | Community/dev thread about the manual. Forum returns 403 to automated fetch; not machine-read this pass. | community | Located, not readable |
| Airgoons - Christen Eagle II wiki | https://www.airgoons.com/w/Christen_Eagle_II | Read this pass. States the manual is shallow; documents startup and flight characteristics but NO emergency procedures. | community wiki | Confirms EP gap |

## Blocked / Unreadable Sources

- Official manual PDF (community-hosted at flying-peregrine.com) is DEAD: the URL 302-redirects to a parked domain (ww1.flying-peregrine.com) and returns HTML, not the PDF. No archive.org or Steam CDN mirror was reachable.
- ED forum thread returns 403 to automated fetch.
- No Chuck's Guide exists for the Christen Eagle II.
- The manual is reported (from search snippets) to cover Emergency Landing, Bail Out, Radio Failure, Light Failure, Pitot System Failure, Spins, and Emergency Procedures, but these section names could NOT be verified against readable step text, so no steps were paraphrased.

## Conflict Policy

When sources conflict, prefer the official Magnitude 3 manual (once a readable copy is obtained), then tested DCS behavior, then community sources. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
