---
module: fa-18c
title: F/A-18C Procedure Audit
status: source-located
retrieved: 2026-07-07
---

# F/A-18C Procedure Audit

This audit records what is actually confirmed, what is only cross-checked, and what remains blocked.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by cited source locators.
- `paraphrased`: authored wording exists and cites sources, but source coverage is not yet strong enough for export.
- `source-located`: topic and source candidates are found; operational details are not ready.
- `needs-source`: no adequate source yet.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire - Single Engine | paraphrased | Topic exists in public DCS checklist sources; fire detection/suppression is a Hornet systems topic in secondary guides. | Need authorized primary emergency checklist locator for immediate actions and branch criteria. |
| Dual Engine Flameout | paraphrased | Topic exists in public DCS checklist sources and community emergency training material. | Need primary restart/abandon criteria, airspeed/altitude constraints, and DCS behavior test. |
| Ejection / Abandon Aircraft | paraphrased | Topic exists in public DCS checklist sources and community emergency training material. | Need primary decision criteria and DCS ejection behavior notes. |
| Hydraulic Failure | paraphrased | Topic exists in public DCS checklist sources; hydraulic/flight-control systems are covered by secondary sources. | Need primary failure indications, affected systems, and recovery constraints. |
| Stores Jettison | paraphrased | DCS cockpit docs identify emergency jettison controls; DCS community sources confirm jettison as a common emergency topic. | Need primary distinction between emergency and selective jettison and DCS test notes. |
| Bolter / Wave-Off | paraphrased | Topic appears in public DCS checklist material and carrier-recovery kneeboard context. | Need carrier procedure source locator and Supercarrier/DCS-specific test notes. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| ED F/A-18C Early Access Guide | Official module/cockpit context | Medium for systems terminology; low for emergency procedures. |
| DCS User Files F/A-18C Kneeboard Suite | Kneeboard and recovery/stores cross-check | Medium for formatting and normal/combat context. |
| Chuck's F/A-18C Guide | Systems explanation | Medium as secondary source. |
| FLIGHT Checklist emergency page | Topic discovery and sequence cross-check | Low-to-medium; not used as final source text. |
| NapaPilot81 Combat Fundamentals Guide | Emergency topic coverage and training concepts | Low-to-medium; license unclear, use as cross-check only. |

## Required Before Export

1. Add authorized primary source locators for each immediate action.
2. Recheck every step against source locators.
3. Add DCS version-tested notes where simulator behavior differs from real aircraft assumptions.
4. Promote only the checked procedures to `source-checked` or `sim-tested`.
