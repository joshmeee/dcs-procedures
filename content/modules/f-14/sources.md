---
module: f-14
title: F-14 Tomcat Sources
status: source-located
last_reviewed: 2026-07-07
---

# F-14 Tomcat Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources used for F-14 procedure authoring. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Heatblur F-14 Manual - Emergency Procedures (Engine Air-start) | https://f14.manuals.heatblur.se/emergency_procedures/overview.html | Spool-down, cross-bleed, and windmill air-start methods; dual-engine glide performance and glide airspeed. | Official developer manual (primary) | high |
| Heatblur F-14 Manual - Gear & Ground Handling | https://f14.manuals.heatblur.se/systems/flight_controls_gear/gear_ground_handling.html | Flight/Combined hydraulic use, emergency (nitrogen one-shot) gear extension, brake backup accumulators, mechanical arresting-hook backup. | Official developer manual (primary) | high |
| Heatblur F-14 Manual (community mirror) - In-Flight Emergencies | https://officialdsplayer.github.io/f-14-manual/emergency_procedures/in_flight.html | Engine fire/overheat, compressor stall, single/dual engine failure, out-of-control/spin recovery, ejection parameters. Faithful GitHub-Pages mirror of the open-source Heatblur manual. | Developer manual content, community-hosted mirror | high for content; cross-check hosting |

## Blocked / Not Available

- Canonical `https://f14.manuals.heatblur.se/emergency_procedures/in_flight.html`, `.../landing.html`, and `.../supplement.html` return HTTP 404 (verified 2026-07-07). The canonical emergency chapter currently consolidates only engine air-start under `overview.html`; the in-flight emergency text is reachable via the community mirror above.

## Conflict Policy

When sources conflict, prefer the current official Heatblur module manual, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
