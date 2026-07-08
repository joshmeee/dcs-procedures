---
module: f-14
title: F-14 Tomcat Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-14 Tomcat Audit

Records what is source-backed, what is only cross-checked, and what remains blocked. Status ceiling for this pass is `paraphrased` (no `source-checked`/`sim-tested` without exact-locator verification and a DCS test).

## Procedure Matrix

| Procedure | Status | Source-backed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Fire/overheat immediate actions, single-engine 300 KIAS/0.6 Mach handling, dual-engine 215 KIAS glide, and three air-start methods, all from the Heatblur manual. | Exact page anchors partly via community mirror; DCS sim-test pending. |
| Compressor Stall | paraphrased | Ordered IDLE -> gen/throttle OFF -> ramps retracted -> ignition -> monitor recovery from the Heatblur in-flight emergencies. | Mirror-hosted locator; DCS sim-test pending. |
| Hydraulic Failure | paraphrased | Nitrogen one-shot emergency gear extension, backup-accumulator braking (~13-14 apps), mechanical arresting-hook release, gentle-approach caution. | Per-system control-loss table not fully captured; DCS sim-test pending. |
| Carrier Recovery Abnormal | paraphrased | Safe single-engine approach speed, emergency gear, mechanical hook, limited brakes for a degraded recovery. | Carrier pattern specifics (bolter/wave-off/barricade) not yet sourced; DCS sim-test pending. |
| Crew Coordination Emergency | source-located | Only the ejection speed/altitude parameters are source-backed. | CRM/callout structure not documented as a procedure in the manual; needs a community source. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Heatblur F-14 Manual - Emergency Procedures (air-start) | Primary for engine restart methods and dual-engine glide | High |
| Heatblur F-14 Manual - Gear & Ground Handling | Primary for hydraulic/gear/brake/hook backups | High |
| Heatblur F-14 Manual (community mirror) - In-Flight Emergencies | Primary content for fire, stall, single/dual failure, ejection | High for content; canonical page 404 (mirror used) |

## Known Conflicts

- None found between the canonical air-start page and the mirror in-flight page.

## Required Before Promotion Beyond Paraphrased

1. Recover canonical in-flight/landing emergency page anchors if/when Heatblur restores them (currently 404; mirror used).
2. Add per-system hydraulic control-loss detail from the Heatblur flight-controls/hydraulics systems pages.
3. Source carrier-specific abnormal patterns and CRM structure.
4. Fly/test each procedure in the current DCS F-14 and record version + observed behavior.
