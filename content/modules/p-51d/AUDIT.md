---
module: p-51d
title: P-51D Mustang Audit
status: source-checked
last_reviewed: 2026-07-07
---

# P-51D Mustang Audit

## Current Coverage

| Procedure | Status | Primary Source |
|---|---|---|
| Engine Overheat and Power Loss | source-checked (retained) | Research handoff + FLIGHT Checklist P-51D cards (power-loss) + Chuck's Engine Operation & Limits (overheat context) |
| Engine Failure Forced Landing | paraphrased | FLIGHT Checklist P-51D (Engine Failure + Forced Landing cards) |
| Cooling Management | source-located | Chuck's Guide "Engine Operation & Limits" (ToC verified, step text not fetch-verifiable) |
| Spin Recovery | source-located | Chuck's Guide "Aircraft Limitations / Taming Taildraggers" (ToC verified, step text not fetch-verifiable) |

## Verified Sources

- FLIGHT Checklist P-51D Mustang emergency page (https://flightchecklist.app/dcs/p-51d-mustang/emergency) - live, six DCS-specific emergency cards with best-glide/approach speeds. Cross-check reliability.
- Chuck's Guide P-51D (https://chucksguides.com/aircraft/dcs/p-51d/) - ToC verified (Merlin engine, Engine Operation & Limits, War Emergency Power, Aircraft Limitations, Taming Taildraggers). Secondary; PDF too large to read full text.

## Special Case: Engine Overheat and Power Loss (source-checked)

- Instruction was to corroborate the pre-existing `source-checked` procedure (previously sourced only from the research handoff) without downgrading it.
- Result: RETAINED as `source-checked` and corroborated.
  - Power-loss half: strongly corroborated by FLIGHT Checklist P-51D "Engine Failure" and "Forced Landing" cards (best-glide 155 MPH, restart flow, gear/flap timing) - verified live.
  - Overheat/coolant half: corroborated only at the systems-context level by Chuck's Guide "Engine Operation & Limits" (subsection confirmed in the verified ToC) plus the shared warbird overheat flow. Exact coolant/radiator step wording could NOT be fetch-verified because both the ED manual and Chuck's PDF exceed the WebFetch 10MB limit.
- Residual weakness (do not ignore): the coolant/radiator steps rest on ToC-level corroboration, not a readable step source. To make this fully defensible, read the ED P-51D manual "Engine Overheating" section or Chuck's "Engine Operation & Limits" text (both currently blocked by PDF size) or DCS sim-test the modeled radiator behavior.

## Blockers / Gaps

- ED official P-51D flight manual PDF and Chuck's Guide P-51D PDF both exceed the WebFetch 10MB limit; only HTML ToC / the FLIGHT Checklist app were readable this pass.
- Cooling Management and Spin Recovery left `source-located`: no fetch-verifiable step content; real leads recorded in each file.

## Known Conflicts

- None recorded.

## Open Review Tasks

- Obtain readable copies of the ED manual / Chuck's PDF to close the overheat-half and cooling/spin gaps.
- DCS sim-test coolant radiator behavior, best-glide speed, and spin recovery.
- Add module-specific cockpit locator visuals (radiator control, fuel selector, coolant/oil gauges).
