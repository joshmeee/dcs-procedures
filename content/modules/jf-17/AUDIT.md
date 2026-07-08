---
module: jf-17
title: JF-17 Thunder Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# JF-17 Thunder Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers |
|---|---|---|---|
| Air Restart / Aerial Parking | paraphrased | Official manual sec. 3.1.23 (auto/manual air start) + 3.1.24 (forced landing), exact steps | Needs DCS test of air-start range and N2/T4 gates |
| Engine Fire / Failure | paraphrased | Official manual sec. 3.1.14/3.1.17/3.1.18 + 1.17 alarm levels + 3.1.24, exact steps | Needs DCS test of fire/surge indications |
| Hydraulic Failure | paraphrased | Official manual sec. 1.4 + 3.1.3/3.1.4, exact steps and landing consequences | Needs DCS test of pressure thresholds |
| Landing Gear Emergency | paraphrased | Official manual sec. 1.6.3 (EMG LANDING GEAR) + 3.1.3, exact steps | Needs DCS test of emergency release |
| Ejection | paraphrased | Official manual sec. 1.1/1.14/1.15.4/1.17/2.3.6, systems-level (no printed handle list) | Needs DCS test of handle/keybind |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official EN, flyandwire mirror) | Primary and only source | High; directly supports engine/hydraulic/gear procedures with exact steps |

## Known Conflicts

- None. Single authoritative source; no second source cross-checked yet.

## Required Before Further Promotion

1. Fly/test each procedure in current DCS JF-17 and record version + observed behavior.
2. Add an independent cross-check (kneeboard/checklist) where available.
3. Contributor review by an experienced JF-17 sim pilot.
