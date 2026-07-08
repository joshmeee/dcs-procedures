---
module: f-4e
title: F-4E Phantom II Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-4E Phantom II Audit

Records what is source-backed and what remains blocked. Status ceiling for this pass is `paraphrased` (no `source-checked`/`sim-tested` without exact-locator verification and a DCS test). Primary source throughout is the official Heatblur F-4E developer manual.

## Procedure Matrix

| Procedure | Status | Source-backed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Fire/overheat immediate actions, fire test, secure sequence (gen/throttle/master OFF), 300 kt single-engine, eject-if-persists. | DCS sim-test pending. |
| Air Restart | paraphrased | Single-engine airstart (master ON, throttle OFF, hold ignition, throttle IDLE); double-failure 215 kt glide (~6 NM/5,000 ft), sequential restart, eject. | Circuit-breaker double-failure fallback only partly captured; sim-test pending. |
| Hydraulic Failure | paraphrased | PC-1/PC-2/Utility roles, CHK HYD GAGES thresholds, stabilator aux below 1,000 psi, compressed-air emergency gear, drag-chute/brake limits. | Right-Utility gauge trap and sim-test pending. |
| Electrical Failure | paraphrased | Single-gen BUS TIE OPEN behavior, dual-gen no-GEN-OUT-light trap, battery-bus scope, load-shed framing. | No formal step-by-step drill in manual; order inferred; sim-test pending. |
| Drag Chute / Landing Abnormal | paraphrased | Single-engine landing (250 kt, 17-unit AoA), pattern speeds (230/200 kt), drag chute 200 KIAS max / ~10 brake apps, emergency gear. | Blown-tire/barrier engagement not covered; sim-test pending. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Heatblur F-4E Manual - In-Flight Emergencies | Primary for fire, failure, airstart | High |
| Heatblur F-4E Manual - Landing Emergencies | Primary for single-engine/abnormal landing | High |
| Heatblur F-4E Manual - Hydraulics | Primary for hydraulic system/failure effects | High |
| Heatblur F-4E Manual - Electrics | Primary for generator/bus failure | High |
| Heatblur F-4E Manual - Gear & Ground Handling | Primary for drag chute + emergency gear | High |
| Heatblur F-4E Manual - Emergency Systems | Fire detector, ejection, jettison support | High |

## Known Conflicts

- None found across the Heatblur manual pages used.

## Required Before Promotion Beyond Paraphrased

1. Add exact page anchors where the manual paginates within each systems page.
2. Capture the double-failure circuit-breaker fallback and blown-tire/barrier procedures if a source is found.
3. Fly/test each procedure in the current DCS F-4E and record version + observed behavior.
