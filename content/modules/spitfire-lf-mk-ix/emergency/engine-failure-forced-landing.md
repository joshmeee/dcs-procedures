---
module: spitfire-lf-mk-ix
title: Engine Failure Forced Landing
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure Forced Landing

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Spitfire LF Mk IX Emergency | https://flightchecklist.app/dcs/spitfire-mk-ix/emergency - "Engine Failure" and "Forced Landing" cards | Best-glide ~150 MPH, restart flow, flap/approach speeds, tail-low touchdown. | paraphrased |
| Chuck's Guide - Spitfire LF Mk IX | https://chucksguides.com/aircraft/dcs/spitfire-lf-mk-ix/ - Landing / Taming Taildraggers | Taildragger touchdown handling context. | secondary |

## Recognition Cues

- Loss of power, severe roughness, rising coolant/oil temperature, or a failed restart.
- Falling boost/RPM with no throttle response.
- Fire or mechanical failure making continued running unsafe.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Set best glide, around 150 MPH, and trim. | FLIGHT Checklist, Engine Failure | paraphrased |
| 2 | Attempt a restart: switch fuel tanks, mixture rich, check carburetor air, confirm the primer is locked, check magnetos. | FLIGHT Checklist, Engine Failure | paraphrased |
| 3 | If the restart fails, declare MAYDAY and select a suitable field into wind. | FLIGHT Checklist, Engine Failure / Forced Landing | paraphrased |
| 4 | Lower the landing gear when the field is assured. | FLIGHT Checklist, Forced Landing | paraphrased |
| 5 | Apply full flaps below 140 MPH and approach at 90-95 MPH. | FLIGHT Checklist, Forced Landing | paraphrased |
| 6 | Touch down tail-low at minimum safe speed. | FLIGHT Checklist, Forced Landing | paraphrased |

## Decision Points

- Gear down only when the field is assured; short or rough ground favors a gear-up landing.
- Do not stretch the glide; a reachable field beats a distant runway.
- If fire accompanies the failure, secure fuel/magnetos before touchdown.

## DCS Notes

- ~150 MPH glide and 90-95 MPH flapped approach match the FLIGHT Checklist Spitfire cards.
- Narrow-track taildragger: expect a swing tendency and limited forward view on rollout; keep it straight with rudder.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine failure | Best glide ~150 MPH; restart (tanks/mixture/carb air/primer/mags); field if none. | FLIGHT Checklist, Engine Failure | paraphrased |
| Committed forced landing | MAYDAY; into wind; gear when field assured; full flaps <140 MPH; approach 90-95; tail-low. | FLIGHT Checklist, Forced Landing | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Approach-speed values not yet DCS sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist Spitfire emergency page. | paraphrased |
