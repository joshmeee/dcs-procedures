---
module: combined-arms
title: Combined Arms Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# Combined Arms Source Registry

For DCS/simulation use only. Not for real-world aviation.

Combined Arms is a ground-command / ground-unit control module, not an aircraft. It has no aircrew emergency procedures. The official user manual was extracted and read this pass and contains NO emergency, disabled-vehicle, crew-survival, or damage-recovery procedures. These pages therefore honestly remain `source-located`; there is no authoritative emergency-procedure source to paraphrase from.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS: Combined Arms User Manual (Eagle Dynamics) | https://server.3rd-wing.net/public/Manuels%20DCS/Combined%20Arms%20Manual%20EN.pdf | Official ED manual, extracted and read (719 lines of text). Covers unit selection, driving, weapons, and commanding AI. Keyword scan for emergency/destroyed/disabled/damage/survival/repair/bail/abandon returned only one line (an air group destroying its target) - i.e. no emergency-procedure content. | official (ED) | High that NO EP content exists |
| DCS: Combined Arms product page (ED) | https://www.digitalcombatsimulator.com/en/products/other/combined_arms/ | Official module scope: control most friendly ground units (armor, IFV/APC, AAA, short-range SAM) from the command map. Resolves. | official (page) | Confirms module scope |
| Combined Arms - Airgoons wiki | https://www.airgoons.com/w/Combined_Arms | Read this pass. Notes only that switching vehicles mid-reload/rearm breaks the process; no destroyed-unit, crew-survival, or AI-handoff procedures. | community wiki | Confirms EP gap |

## Blocked / Unreadable Sources

- None blocked; the sources above were all readable. The gap is genuine (no emergency procedures exist for this module), not an access problem.

## Note on Scope

The two starter "emergency" pages in this module (Vehicle Disabled, Crew Survival and RTB) describe general tactical practice (break line of sight, use smoke/terrain), not sourced emergency procedures, and their starter bodies still carry aircraft-style boilerplate that does not apply to ground units. See [AUDIT.md](./AUDIT.md).

## Conflict Policy

When sources conflict, prefer the official ED Combined Arms manual, then tested DCS behavior, then community sources. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
