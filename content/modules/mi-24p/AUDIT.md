---
module: mi-24p
title: Mi-24P Hind Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Mi-24P Hind Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Autorotation | paraphrased | Verified FLIGHT Checklist sequence: lower collective, ~150 km/h, into-wind area, flare ~75 m, cushion ~3-4 m. Chuck's Part 10 cross-check. | Exact modeled flare/cushion values need ED-manual locators + DCS test. |
| Fire | paraphrased | Verified FLIGHT Checklist sequence: isolate affected engine, extinguisher, max power on good engine, ETL, land. | Exact fuel-cock/extinguisher switchology needs ED-manual locator. |
| Engine Failure | paraphrased | Single-engine handling composed from FLIGHT Engine Fire + Forced Landing cards; dual-failure branch to autorotation. | FLIGHT has no dedicated single-engine-failure card; verify against ED manual. |
| Tail Rotor / Control Failure | paraphrased | Verified FLIGHT Checklist sequence: reduce torque, hold speed above ETL, no hover, running landing. | Thrust-loss vs. jammed-linkage distinction unconfirmed in DCS model. |
| Hydraulic Failure | paraphrased | Verified FLIGHT Checklist sequence: expect heavy controls, slow, smooth inputs, running landing. | Which axes retain boost / backup behavior needs ED-manual locator. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist Mi-24P Hind Emergency | Primary sim-use sequences (readable) | High for sequence shape; medium for exact values. |
| Chuck's Guide DCS Mi-24P | Secondary systems/autorotation cross-check | Medium; procedure text is in page images, topic coverage verified. |

## Known Conflicts

- None recorded. FLIGHT and Chuck's agree at the concept level; exact numbers not yet reconciled to an official manual.

## Blockers / Required Before Export

1. Obtain fetchable official ED Mi-24P manual emergency chapter and add exact page locators per checklist row.
2. Fly/test each procedure in current DCS and record version + observed values.
3. Add cockpit locator visuals for fuel cocks, extinguisher, and hydraulic warnings.
