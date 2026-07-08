---
module: p-51d
title: Engine Overheat and Power Loss
category: Emergency
status: source-checked
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Status

- Status: `source-checked` (retained; corroborated in this pass, not newly promoted).
- Basis: originally authored from the internal research handoff (`emergproc.md`). This pass adds real, verified corroborating locators for both halves of the procedure.
- Corroboration strength: the power-loss half is strongly corroborated by the FLIGHT Checklist P-51D emergency cards (best-glide 155 MPH, restart flow, forced-landing points). The overheat/coolant half rests on Chuck's Guide "Engine Operation & Limits" (subsection confirmed in ToC; exact step wording not fetch-verifiable because the PDF exceeds the WebFetch limit) plus the shared warbird overheat flow. See AUDIT.md for the residual weakness.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Research handoff | `C:\Users\jelbe\Downloads\emergproc.md` | Original procedure basis. | source-checked |
| FLIGHT Checklist - P-51D Emergency | https://flightchecklist.app/dcs/p-51d-mustang/emergency - "Engine Failure" and "Forced Landing" cards | Power-loss recognition, best-glide 155 MPH, restart flow, commit-to-landing. | paraphrased |
| Chuck's Guide - P-51D | https://chucksguides.com/aircraft/dcs/p-51d/ - Engine & Fuel Management: "Engine Operation & Limits", "War Emergency Power" | Coolant/oil temperature limits and radiator management context. | secondary (ToC-verified) |
| Shared - Warbird Engine Overheat | [../../../shared/warbird-engine-overheat.md](../../../shared/warbird-engine-overheat.md) | Warbird overheat family flow. | cross-check |

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and preserve energy. | Shared warbird flow | source-checked |
| 2 | Reduce power if temperature or engine roughness is developing. | Research handoff; Chuck's Engine Operation & Limits | source-checked |
| 3 | Open radiator/coolant controls as required. | Research handoff; Chuck's Engine Operation & Limits | source-checked |
| 4 | Check mixture, prop RPM, fuel pressure, and fuel selector per current configuration. | FLIGHT Checklist, Engine Failure | source-checked |
| 5 | Turn toward a suitable landing area or runway. | FLIGHT Checklist, Forced Landing | source-checked |
| 6 | If power continues to decay, set best glide (about 155 MPH) and commit to a forced landing. | FLIGHT Checklist, Engine Failure / Forced Landing | source-checked |
| 7 | Before touchdown, configure for a survivable landing and secure the engine as time permits. | FLIGHT Checklist, Forced Landing | source-checked |

## Recognition Cues

- Coolant/oil temperature rising beyond the normal range.
- Engine roughness, power loss, smoke, or pressure abnormalities.
- Failure to respond normally to throttle, prop, mixture, or cooling changes.

## Decision Points

- Temperature stabilizes: continue recovery at reduced power.
- Temperature keeps rising or power falls: land as soon as practical.
- Engine no longer reliable: fly the forced-landing profile rather than troubleshooting too long ([engine failure forced landing](./engine-failure-forced-landing.md)).

## DCS Notes

- The Merlin is liquid-cooled; the coolant radiator has an automatic mode with a manual override. Overheat is usually a sustained high-power/low-speed or damage condition.
- Best-glide reference (~155 MPH) matches the FLIGHT Checklist P-51D engine-failure card.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Temps rising | Reduce power; open coolant/radiator; preserve energy; monitor. | Research handoff; Chuck's Engine Operation & Limits | source-checked |
| Power loss / diagnose | Mixture, prop RPM, fuel pressure, fuel selector, engine response. | FLIGHT Checklist, Engine Failure | source-checked |
| Forced landing | If temp/power will not stabilize, ~155 MPH best glide, pick field, land. | FLIGHT Checklist, Forced Landing | source-checked |

## Conflicts / Open Questions

- Overheat/coolant step wording is corroborated only at the systems-context level (Chuck's ToC), not against a fetch-verifiable step source. A readable ED manual or Chuck's PDF section would close this gap. Recorded in AUDIT.md.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Retained source-checked; added verified corroborating locators (FLIGHT Checklist P-51D cards for the power-loss half, Chuck's Engine Operation & Limits for the overheat half) and noted the residual overheat-half weakness. | source-checked |
