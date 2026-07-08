---
module: j-11-fc
title: J-11A (FC) Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# J-11A (FC) Source Registry

For DCS/simulation use only. Not for real-world aviation.

The DCS J-11A is a Flaming-Cliffs-level Flanker (a Su-27SK clone by Deka Ironwork) that shares the Su-27 flight model and simplified systems set. In the absence of a dedicated J-11A emergency manual, the official DCS Su-27 Flaming Cliffs Flight Manual is the closest authoritative source for the shared flight model and cockpit behavior. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS: Su-27 Flanker Flight Manual (Flaming Cliffs, official ED, EN PDF) | https://www.digitalcombatsimulator.com/upload/iblock/ed7/Su-27%20DCS%20Flaming%20Cliffs%20Flight%20Manual%20EN.pdf | Direct Control mode ([S] key) for FBW failure and its handling characteristics; K-36DM zero-zero ejection seat; landing gear / gear warning; interstage turbine temperature and tachometer indications; simplified systems set | Eagle Dynamics official (shared FM with J-11A) | high (for shared FM) |
| ED forum / community note on J-11A vs Su-27 | https://forum.dcs.world/topic/279382-where-is-the-jf-17-official-manual-i-can-only-find-a-chucks-guide/ | Context that FC-level modules rely on the FC flight manual; J-11A is a Su-27SK clone | community / dev context | medium |

## Coverage Notes

- Flight-control damage: the FC manual explicitly documents the Direct Control mode ([S] key) used when the fly-by-wire system fails, and its degraded-handling characteristics. This supports a paraphrased procedure.
- Ejection: the FC manual documents the K-36DM zero-zero seat, supporting a paraphrased ejection page.
- Engine fire/failure and landing-gear emergency: the FC manual is a simplified combat-systems manual and does NOT publish step-by-step engine-fire or emergency-gear-extension procedures. Those pages are left `source-located` with sourced recognition cues and a recorded gap (do not fabricate steps).

## Conflict Policy

Prefer the official FC manual for shared-FM behavior; treat J-11A-specific switchology as unverified until a dedicated source appears. Record conflicts in [AUDIT.md](./AUDIT.md).
