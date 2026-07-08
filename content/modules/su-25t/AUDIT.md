---
module: su-25t
title: Su-25T Audit
status: source-located
last_reviewed: 2026-07-07
---

# Su-25T Audit

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Twin-engine airframe; DCS behavior that a burning engine reaches fuel tanks and explodes if not shut down (verified community notes); single-engine recovery (ED manual). | Manual text layer not fetch-extractable (image PDF); no sim test yet. |
| Flight Control Damage | source-located | Community notes confirm hydraulics degrade below ~50% and gear should be prioritized over flaps. | No verified step sequence; needs manual/sim confirmation. |
| Landing Gear Emergency | source-located | Su-25T has emergency (pneumatic) gear extension per FC-family systems; exact steps unverified. | Needs manual text or sim-test locators. |
| Ejection | source-located | Su-25T uses a K-36-series seat; exact procedure unverified against manual text. | Needs manual text or sim-test locators. |

## Verified Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS World Su-25T Flight Manual (ED) | Official primary reference | Resolves (2.6 MB image PDF); text not fetch-extractable. |
| mpolinowski Frogfoot notes | DCS-specific behavior cross-check | Verified readable; community reliability. |
| FLIGHT Checklist Su-25T | Startup only | Verified to contain NO emergency content; excluded. |

## Known Conflicts

- None recorded.

## Open Review Tasks

- Obtain a text-extractable copy of the ED Su-25T manual (or OCR) to add exact page locators for engine fire, gear, and ejection.
- Sim-test engine-fire shutdown behavior and hydraulic degradation thresholds.
- Add cockpit locator visuals for the fire/engine-off controls.
