---
module: spitfire-lf-mk-ix
title: Engine Overheat and Power Loss
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Overheat and Power Loss

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Spitfire LF Mk IX Emergency | https://flightchecklist.app/dcs/spitfire-mk-ix/emergency - "Engine Failure" card | Power-loss recognition, best-glide ~150 MPH, restart flow, commit-to-landing. | paraphrased |
| Shared - Warbird Engine Overheat | [../../../shared/warbird-engine-overheat.md](../../../shared/warbird-engine-overheat.md) | Warbird overheat cooling actions (reduce power, open cooling, manage temps). | cross-check |
| Chuck's Guide - Spitfire LF Mk IX | https://chucksguides.com/aircraft/dcs/spitfire-lf-mk-ix/ - Engine & Fuel Management: "Engine Operation & Limits" | Merlin coolant/oil temperature limits context. | secondary (ToC-verified) |

## Recognition Cues

- Coolant (glycol) or oil temperature rising beyond the normal range - the Spitfire overheats quickly on the ground and in sustained climbs.
- Engine roughness, power loss, smoke, or pressure abnormalities.
- Temperatures that do not respond to power or airspeed changes.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft and preserve airspeed/energy. | Shared warbird flow | paraphrased |
| 2 | Reduce power to lower engine stress if temperature is rising. | Shared warbird flow; Chuck's Engine Operation & Limits | paraphrased |
| 3 | Open the radiator/coolant controls and increase airspeed to improve cooling. | Shared warbird flow | cross-check |
| 4 | Check mixture, prop/RPM, fuel, and temperatures. | Shared warbird flow; FLIGHT Checklist, Engine Failure | paraphrased |
| 5 | If power is failing, set best glide (~150 MPH) and attempt a restart: switch tanks, mixture rich, carb air, primer locked, magnetos. | FLIGHT Checklist, Engine Failure | paraphrased |
| 6 | If temperature/power will not stabilize, pick a field and commit to a forced landing. | FLIGHT Checklist, Engine Failure | paraphrased |

## Decision Points

- Temperature stabilizes with reduced power and airspeed: continue at reduced stress.
- Temperature keeps rising or power falls: land as soon as practical.
- Engine no longer reliable: fly the forced-landing profile ([engine failure forced landing](./engine-failure-forced-landing.md)).

## DCS Notes

- The Merlin 66 is liquid-cooled; avoid prolonged ground running and sustained low-speed climbs, the classic DCS Spitfire overheat triggers.
- Step 3 (radiator/coolant management) is drawn from the shared warbird overheat flow; Spitfire-specific coolant-flap numbers are not yet sim-tested (see cooling-management.md and AUDIT.md).

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Temps rising | Reduce power; open coolant/radiator; speed up; monitor temps. | Shared warbird flow | cross-check |
| Power failing | Best glide ~150 MPH; restart (tanks/mixture/carb air/primer/mags); field if none. | FLIGHT Checklist, Engine Failure | paraphrased |

## Conflicts / Open Questions

- The cooling/radiator step rests on the family-level shared warbird flow plus Chuck's ToC context, not a Spitfire-specific fetch-verified step source. Recorded in AUDIT.md.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first: power-loss steps paraphrased from the verified FLIGHT Checklist Spitfire Engine Failure card; cooling steps from the shared warbird flow; Chuck's for engine-limit context. Overheat-step weakness noted. | paraphrased |
