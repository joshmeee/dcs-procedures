---
module: p-47d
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
| FLIGHT Checklist - P-47D Emergency | https://flightchecklist.app/dcs/p-47d-thunderbolt/emergency - "Engine Failure - In Flight" and "Forced Landing / Wheels-Up Landing" cards | Best-glide speed, restart flow, securing the engine for landing. | paraphrased |
| Chuck's Guide - P-47D | https://chucksguides.com/aircraft/dcs/p-47d/ - Landing / Taming Taildraggers | Taildragger touchdown handling context. | secondary |

## Recognition Cues

- Loss of engine power, severe roughness, or a failed restart.
- Falling manifold pressure/RPM with no throttle response.
- Fire or mechanical failure that makes continued running unsafe.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Set best glide, about 160-180 MPH, and trim. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 2 | Attempt a restart: switch to an alternate/fullest tank, boost pump on, mixture full rich, mags on both, throttle advanced gently. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 3 | If no restart, identify a suitable landing field into wind. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| 4 | For a forced/wheels-up landing, secure the engine: fuel off, mixture idle cut-off, ignition off. | FLIGHT Checklist, Forced Landing / Wheels-Up | paraphrased |
| 5 | Configure with flaps for the approach and lower the gear only when the field is assured. | FLIGHT Checklist, Engine Failure - In Flight / Forced Landing | paraphrased |
| 6 | Land at minimum safe speed; consider wheels-up on unprepared surfaces. | FLIGHT Checklist, Forced Landing / Wheels-Up | paraphrased |

## Decision Points

- Gear down only when the field is assured; a short field or rough ground favors wheels-up.
- Secure the engine before touchdown to reduce fire risk once landing is committed.
- Do not stretch the glide; trade a distant runway for a reachable field.

## DCS Notes

- The P-47D is heavy and glides steeply; plan the pattern early and keep speed at best glide.
- Securing fuel/mixture/ignition matches the FLIGHT Checklist forced-landing card and reduces post-touchdown fire.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine failure | Best glide ~160-180 MPH; try restart (tank/boost/mixture/mags/throttle); field if none. | FLIGHT Checklist, Engine Failure - In Flight | paraphrased |
| Committed forced landing | Fuel OFF; mixture idle cut-off; ignition OFF; flaps; gear only if field assured; land slow / wheels-up if rough. | FLIGHT Checklist, Forced Landing / Wheels-Up | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact best-glide value not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist P-47D emergency page. | paraphrased |
