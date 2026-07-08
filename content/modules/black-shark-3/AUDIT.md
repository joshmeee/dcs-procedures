---
module: black-shark-3
title: Black Shark 3 Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Black Shark 3 Audit

For DCS/simulation use only. Not for real-world aviation.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Autorotation | paraphrased | Paraphrased from FLIGHT Checklist Ka-50 "Dual Engine Failure - Autorotation" (collective down, ~120-140 km/h, throttles off, flare ~50-75 m, cushion ~5-10 m, no pedal correction). Chuck's Part 11 confirms an autorotation section. | Exact numeric limits need module-manual confirmation and DCS test. |
| Engine Failure | paraphrased | Dual-engine path from FLIGHT Checklist; single-engine handling grounded in Chuck's engine-systems section (locator verified). | No dedicated single-engine-failure checklist located; DCS test needed. |
| Fire | paraphrased | Paraphrased from FLIGHT Checklist "Engine Fire - Single Engine" (throttle off, fuel off, suppression, eject if persists, land). Chuck's Part 8 §7 Fire Protection confirmed. | Exact suppression control names + DCS test. |
| Hydraulic Failure | paraphrased | Paraphrased from FLIGHT Checklist "Hydraulic Failure" (check HYD 1/2, reduced authority, avoid abrupt inputs, straight-in). | Gauge/switch names + DCS test. |
| Rotor / Control Damage | paraphrased | Paraphrased from FLIGHT Checklist "Overtorque / Overspeed" (reduce collective/throttle, rotor RPM ~95-100%, land). Noted coaxial has no tail rotor. | Numeric limits + DCS test; no dedicated battle-damage checklist. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency page | Primary paraphrase source (sim-use sequences) | Medium; community checklist, cross-check reliability. |
| Chuck's Guide - DCS Ka-50 | Secondary section locators (Part 11 Autorotation, Part 8 §7 Fire Protection) | Medium; section names verified, body not machine-readable. |
| ED Ka-50 III / Kneeboard user files | Cross-check | Low-Medium; download-gated, listings verified. |

## Known Conflicts

None recorded. FLIGHT Checklist numeric values are treated as sim-use figures pending module-manual confirmation.

## Required Before Further Promotion

1. Add exact module-manual / Chuck's-Guide page locators for each checklist row (Chuck's body text was not machine-extractable this pass).
2. Fly/test each procedure in current DCS Ka-50 Black Shark 3 and record results.
3. Confirm numeric limits (autorotation speeds/heights, rotor-RPM band) against an authorized source.
