---
module: su-33-fc
title: Su-33 FC Sources
status: source-located
last_reviewed: 2026-07-07
---

# Su-33 FC Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Su-33 DCS Flaming Cliffs Flight Manual (Eagle Dynamics), text mirror | https://usermanual.wiki/Document/Su3320DCS20Flaming20Cliffs20Flight20Manual20EN.746132923/html | Official FC manual. Verified content: K-36DM 2-second ejection seat (17-deg backrest); autonomous emergency pneumatic release of undercarriage, landing hook, and refuelling boom; emergency fuel drain for carrier landing; in-flight engine relight (automatic / semi-automatic / forced). Includes a "SU-33 CHECK LIST" section. | Official / primary (via readable mirror) | High for the systems above (verified readable) |
| FLIGHT Checklist Su-33 | https://flightchecklist.app/dcs/su-33 | Startup/ramp checklist only (14 phases, 84 checks). Confirmed NO emergency procedures. | Checklist site | Not applicable for emergencies |

## Notes on Excluded / Blocked Sources

- Chuck's Guides has no dedicated Su-33 guide (Chuck did not cover Flaming Cliffs aircraft).
- The official ED PDF (digitalcombatsimulator.com upload) is image/binary and not text-extractable via fetch; the usermanual.wiki HTML mirror above is used for verified content.
- FLIGHT Checklist Su-33 verified startup-only; excluded as an emergency source.

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
