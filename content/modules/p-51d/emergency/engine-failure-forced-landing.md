---
module: p-51d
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
| FLIGHT Checklist - P-51D Emergency | https://flightchecklist.app/dcs/p-51d-mustang/emergency - "Engine Failure" and "Forced Landing" cards | Best-glide 155 MPH, restart flow, approach speeds, gear/flap timing, tail-low touchdown. | paraphrased |
| Chuck's Guide - P-51D | https://chucksguides.com/aircraft/dcs/p-51d/ - Landing / Taming Taildraggers | Taildragger touchdown handling context. | secondary |

## Recognition Cues

- Loss of power, severe roughness, rising coolant/oil temperature, or a failed restart.
- Falling manifold pressure/RPM with no throttle response.
- Fire or mechanical failure making continued running unsafe.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Set best glide, about 155 MPH, and trim. | FLIGHT Checklist, Engine Failure | paraphrased |
| 2 | Attempt a restart: reposition the fuel selector to a good tank, mixture full rich, carburetor heat as needed, primer locked, magnetos both. | FLIGHT Checklist, Engine Failure | paraphrased |
| 3 | If the restart fails, declare the emergency and pick a field into wind. | FLIGHT Checklist, Engine Failure / Forced Landing | paraphrased |
| 4 | Drop external tanks if equipped. | FLIGHT Checklist, Forced Landing | paraphrased |
| 5 | Lower the gear only when the field is assured; approach around 120-130 MPH with flaps. | FLIGHT Checklist, Forced Landing | paraphrased |
| 6 | Land tail-low at minimum safe speed. | FLIGHT Checklist, Forced Landing | paraphrased |

## Decision Points

- Gear down only when the field is assured; short or rough ground favors a gear-up landing.
- Do not stretch the glide; trade a distant runway for a reachable field.
- If the engine failure is accompanied by fire, secure fuel/mixture/ignition before touchdown.

## DCS Notes

- ~155 MPH best-glide and ~120-130 MPH flapped-approach values match the FLIGHT Checklist P-51D cards.
- The Mustang is a taildragger; plan a tail-low touchdown and expect a swing tendency on rollout.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine failure | Best glide ~155 MPH; restart (fuel selector/mixture/carb heat/primer/mags); field if none. | FLIGHT Checklist, Engine Failure | paraphrased |
| Committed forced landing | Drop tanks; into wind; gear only if field assured; ~120-130 MPH with flaps; tail-low, minimum speed. | FLIGHT Checklist, Forced Landing | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Approach-speed values not yet DCS sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist P-51D emergency page. | paraphrased |
