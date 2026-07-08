---
module: j-11-fc
title: J-11 FC Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# J-11 FC Audit

For DCS/simulation use only. Not for real-world aviation.

The J-11A is a Flaming-Cliffs-level Flanker sharing the Su-27 flight model; the official Su-27 FC manual is the source of record for the shared FM. The FC manual is a simplified combat-systems manual with a thin emergency-procedure set, so only the FM-backed procedures are promoted.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers |
|---|---|---|---|
| Flight Control Damage | paraphrased | Su-27 FC manual Direct Control mode ([S]) + degraded-handling notes | Single-source (shared FM); needs DCS test |
| Ejection | paraphrased | Su-27 FC manual K-36DM zero-zero seat | Single-source; keybind/behavior test needed |
| Engine Fire / Failure | source-located (gap) | FC manual shows ITT/RPM instruments only; no numbered procedure | Needs a dedicated J-11A engine-emergency source or testing |
| Landing Gear Emergency | source-located (gap) | FC manual shows gear controls/warning only; no emergency-extension procedure (FC model may not simulate one) | Needs confirmation of any modeled emergency extension |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS: Su-27 Flaming Cliffs Flight Manual (official EN PDF) | Primary for shared flight model | High for Direct Control / ejection; low for detailed system emergencies (not in the simplified manual) |

## Blockers / Gaps

- No dedicated J-11A emergency manual; engine-fire and gear-emergency procedures are genuine gaps for an FC-level module.
- No DCS-version test notes yet; ceiling remains `paraphrased`.

## Required Before Further Promotion

1. Verify J-11A-specific behavior matches the Su-27 shared FM in current DCS.
2. Test the modeled engine-fire/failure and gear behavior to determine whether procedures can be authored.
3. Contributor review by an experienced Flanker/FC sim pilot.
