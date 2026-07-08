---
module: spitfire-lf-mk-ix
title: Spitfire LF Mk IX Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# Spitfire LF Mk IX Audit

## Current Coverage

| Procedure | Status | Primary Source |
|---|---|---|
| Engine Failure Forced Landing | paraphrased | FLIGHT Checklist Spitfire (Engine Failure + Forced Landing cards) |
| Engine Overheat and Power Loss | paraphrased | FLIGHT Checklist Spitfire (Engine Failure card, power-loss half) + shared warbird overheat flow (cooling half) |
| Cooling Management | source-located | Chuck's Guide "Engine Operation & Limits" (ToC verified, step text not fetch-verifiable) |
| Spin Recovery | source-located | Chuck's Guide "Aircraft Limitations / Taming Taildraggers" (ToC verified, step text not fetch-verifiable) |

## Verified Sources

- FLIGHT Checklist Spitfire LF Mk IX emergency page (https://flightchecklist.app/dcs/spitfire-mk-ix/emergency) - live, six DCS-specific emergency cards. Cross-check reliability.
- Chuck's Guide Spitfire (https://chucksguides.com/aircraft/dcs/spitfire-lf-mk-ix/) - ToC verified (Merlin 66, Engine Operation & Limits, Aircraft Limitations, Taming Taildraggers). Secondary; PDF too large to read full text.

## Blockers / Gaps

- Engine Overheat page: the cooling/radiator steps rest on the family-level shared warbird flow plus Chuck's ToC context, not a Spitfire-specific fetch-verified step source. Power-loss half is fully verified against the FLIGHT Checklist Engine Failure card.
- Cooling Management and Spin Recovery left `source-located`: no Spitfire-specific fetch-verifiable step content. Chuck's PDF exceeds the WebFetch 10MB limit.

## Known Conflicts

- None recorded.

## Open Review Tasks

- Read Chuck's Guide "Engine Operation & Limits" / limitations sections to author Spitfire-specific cooling and spin steps.
- DCS sim-test coolant/radiator behavior, ground-overheat timing, best-glide speed, and spin recovery.
- Add module-specific cockpit locator visuals (radiator flap, fuel cock, temperature gauges).
