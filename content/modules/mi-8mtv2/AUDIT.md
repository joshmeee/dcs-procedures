---
module: mi-8mtv2
title: Mi-8MTV2 Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Mi-8MTV2 Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Failure Autorotation | paraphrased | Verified FLIGHT sequence: collective down, ~95% NR, 120-130 km/h, flare 50-75 m, cushion 2-3 m. Chuck's Part 10 cross-check. | Exact modeled values need ED-manual locators + DCS test. |
| Fire | paraphrased | Verified FLIGHT sequence: fuel cock closed, shut down engine, max power good engine, extinguisher, ETL, land. | Exact switchology and auto/manual fire-system behavior need ED-manual locator. |
| Tail Rotor / Control Failure | paraphrased | Verified FLIGHT sequence: reduce torque, keep speed up, into wind, minimum-speed landing. "Skids" corrected to wheeled gear. | Thrust-loss vs. jammed-linkage distinction unconfirmed. |
| Hydraulic / SAS Failure | paraphrased (hydraulic) / source-located (SAS) | Hydraulic steps from verified FLIGHT card; SAS steps flagged source-pending. | Need a SAS-failure source; confirm main/backup hydraulic redundancy. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist Mi-8MTV2 Emergency | Primary sim-use sequences (readable) | High for sequence shape; medium for exact values. |
| Chuck's Guide DCS Mi-8MTV2 (HTML + PDF) | Secondary systems/autorotation cross-check | Medium; PDF too large to auto-read, topics verified. |

## Known Conflicts

- FLIGHT Checklist says the Mi-8 lands "on skids"; the DCS Mi-8MTV2 has wheeled tricycle gear. Procedures corrected to "minimum forward speed."

## Blockers / Required Before Export

1. Read Chuck's Mi-8MTV2 PDF offline and add exact page locators; obtain fetchable ED manual emergency chapter.
2. Add a dedicated SAS-failure source and steps.
3. Fly/test each procedure in current DCS and record version + observed values.
