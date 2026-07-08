---
module: oh-58d
title: OH-58D Kiowa Warrior Sources
status: source-checked
last_reviewed: 2026-07-07
---

# OH-58D Kiowa Warrior Sources

For DCS/simulation use only. Not for real-world aviation.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - OH-58D Kiowa Emergency | https://flightchecklist.app/dcs/oh-58d-kiowa/emergency | Engine fire, engine failure/autorotation, tail rotor failure, hydraulic/SCAS failure, overtorque/overspeed, forced landing. DCS-specific interactive emergency cards. | Community checklist app, DCS-specific | cross-check |
| Shared - Rotorcraft Power Loss | [../../shared/rotorcraft-power-loss.md](../../shared/rotorcraft-power-loss.md) | Autorotation memory-item sequence common to DCS rotorcraft. | Repo shared family doc | cross-check |

## Blocked / Unverifiable

| Source | URL | Reason |
|---|---|---|
| ED OH-58D early-release manual thread | https://forum.dcs.world/topic/350656-early-release-of-the-oh-58d-kiowa-warrior-manual/ | Forum thread references the module manual but does not expose fetch-verifiable emergency text. Lead only. |
| Real-aircraft TM 1-1520-248-10 | (military technical manual) | Real-world manual, out of scope for DCS sim procedures. |

## Notes

- No dedicated Chuck's Guide for the OH-58D was verified at review time; the FLIGHT Checklist emergency page is the primary DCS-specific cross-check.
- Autorotation is the key rotorcraft memory item; see [../../shared/README.md](../../shared/README.md).

## Conflict Policy

When sources conflict, prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community checklists. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
