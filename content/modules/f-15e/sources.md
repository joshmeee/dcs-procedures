---
module: f-15e
title: F-15E Strike Eagle Sources
status: source-located
last_reviewed: 2026-07-07
---

# F-15E Strike Eagle Sources

> For DCS/simulation use only. Not for real-world aviation.

Verified sources only. Each URL below was fetched this pass. "Confidence" reflects how usable
the source was for paraphrasing procedure steps, not just whether it exists.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - DCS F-15E, Emergency | https://flightchecklist.app/dcs/f-15e-strike-eagle/emergency | Engine Fire (single engine), Dual Engine Flameout, JFS Failure - No Start, Hydraulic Failure, Ejection, Jettison Stores. No electrical, gear, or brake procedures. | Community checklist app; readable, F-15E-specific content | Medium - primary paraphrase source this pass |
| Eagle Dynamics - DCS F-15E Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-f15e_flight_manual_en/ | Official module manual (DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024, ~139 MB). Expected to hold all abnormal/emergency procedures. | Official (Eagle Dynamics SA / RAZBAM) | High as an authority, but internal pages NOT read this pass (large PDF); cited as located, not paraphrased |
| Chuck's Guide - DCS F-15E | https://chucksguides.com/aircraft/dcs/f-15e/ | Confirms sections 1.7 "Engine Relight Procedure (JFS-Assisted)" and 1.8 "Engine Fire Detection & Suppression" exist (Part 7). No dedicated hydraulic/electrical/gear emergency sections in the ToC. | Well-known community systems guide | Low-Medium - ToC readable; section bodies are in a PDF not read this pass |

## Blocked / Unusable This Pass

| Name | URL | Result |
|---|---|---|
| ED Forums - F-15E engine start thread | https://forum.dcs.world/topic/319004-f-15-engine-start-sequence/ | HTTP 403 Forbidden (WebFetch blocked). Not cited. |
| Hoggit DCS Wiki - F-15E | https://wiki.hoggitworld.com/view/F-15E | HTTP 404 - no F-15E page exists on the Hoggit wiki. Not cited. |
| DCS F-15E product page | https://www.digitalcombatsimulator.com/en/products/planes/f-15e/ | Returned an "element not found" shell, not usable content. Not cited. |
| Scribd copies of the F-15E manual | (various scribd.com documents) | Third-party re-uploads of the official manual; copyright-risk host, not directly verifiable. Not cited. |

## Notes

- RAZBAM stopped supporting the DCS F-15E in April 2024; later DCS patches may have shifted modeled behavior. Confirm switchology in your installed build.
- Electrical failure and landing-gear/brake abnormal have no readable, F-15E-specific procedure source yet; they remain `source-located` (see AUDIT.md).

## Conflict Policy

When sources conflict, prefer current official module documentation, then current developer
statements, then tested DCS behavior, then high-quality community guides. Record unresolved
conflicts in [AUDIT.md](./AUDIT.md).
