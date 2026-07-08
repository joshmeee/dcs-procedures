---
module: su-25-fc
title: Su-25 FC Sources
status: source-checked
last_reviewed: 2026-07-07
---

# Su-25 FC Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - Su-25A Frogfoot Emergency | https://flightchecklist.app/dcs/su-25a/emergency | Engine fire, single-engine failure, dual-engine flameout, hydraulic failure (incl. emergency gear extension and emergency brake), battle damage/uncontrolled fire, ejection. DCS-specific cards with km/h and altitude cues. | Community checklist app, DCS-specific | cross-check |
| Shared - Jet Single-Engine Recovery | [../../shared/jet-single-engine-recovery.md](../../shared/jet-single-engine-recovery.md) | Twin-jet single-engine handling family flow. | Repo shared family doc | cross-check |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| ED Su-25 Flaming Cliffs flight manual PDF | https://cdn.cloudflare.steamstatic.com/steam/apps/245580/manuals/Su-25_Flight_Manual_EN.pdf | PDF exceeds WebFetch 10MB limit; resolves but emergency-section text not verifiable via WebFetch. Primary lead for a future pass. |
| ED FC3 flight manual PDF | https://server.3rd-wing.net/public/Manuels%20DCS/DCS%20FC3%20Flight%20Manual%20EN.pdf | Large PDF; content not fetch-verifiable here. |

## Notes

- This is a Flaming Cliffs (FC3-fidelity) Su-25A: simplified systems, keybind-driven, no clickable cockpit. Procedures are intentionally high-level.
- No Chuck's Guide exists for the Su-25 FC module; the FLIGHT Checklist Su-25A page is the primary DCS-specific cross-check.
- The repo directory is `su-25-fc`; the FLIGHT Checklist slug for the same aircraft is `su-25a`.

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
