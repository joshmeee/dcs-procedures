---
module: mb-339
title: MB-339 Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# MB-339 Source Registry

For DCS/simulation use only. Not for real-world aviation.

The MB-339 (IndiaFoxtEcho) has thinner community emergency-procedure sourcing than the other modules: it is not on Chuck's Guides and not on FLIGHT Checklist. The authoritative source is the official module manual, but a cleanly machine-readable copy of its emergency chapter was not obtained this pass, so procedures remain `source-located` (no paraphrased steps authored).

## Verified / Located Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Official DCS: MB-339 module (IndiaFoxtEcho) | https://www.digitalcombatsimulator.com/en/shop/modules/mb-339/ | Official module page; confirms a PDF user manual and detailed systems (flight controls, electrical, hydraulics, fuel, oxygen/pressurization). Flight model tested by real MB-339 pilots. | Primary (official) - located | Verified page; manual emergency-chapter text not fetched. |
| DCS MB-339A/PAN Quick Checklist (Sydy, v1.1) | https://www.digitalcombatsimulator.com/en/files/3326774/ | DCS-specific kneeboard/printable checklist; author states it includes emergency pages; refined with a former MB-339 instructor. Freeware, unlimited distribution. | Cross-check (DCS-specific) | Verified listing; individual emergency-page steps not read this pass. |
| Open Flight School MB-339 Basic Course checklist | https://www.openflightschool.de/mod/folder/view.php?id=884 | Normal-procedures checklist (start, taxi, takeoff, landing). Verified to contain NO emergency section. | Reference (normal ops) | Verified; not a source for emergency steps. |

## Blocked / Located-Not-Read

- Official manual: PDF distributed in-module; no fetchable emergency-chapter text located this pass. This is the key gap for promoting any MB-339 procedure to `paraphrased`.
- IndiaFoxtEcho MSFS MB-339 manual (fetched) is checklist-style and contains no step-by-step in-flight emergency section; not usable for DCS emergency steps.
- Full DCS manual copies exist on Scribd but are not machine-readable via automated fetch.

## Conflict Policy

Prefer the official IndiaFoxtEcho DCS manual, then developer/forum statements, then tested DCS behavior, then the Sydy community checklist. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
