---
module: mig-21bis
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

Compact sim-use checklist for a fire indication or engine failure on the single-engine MiG-21bis. Paraphrased from a DCS-specific sim-use source; not primary-source-checked.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the jet first: hold attitude and airspeed, confirm the indication is real. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |
| 2 | Throttle of the affected engine to OFF. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |
| 3 | Close the fuel shutoff. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |
| 4 | Activate the fire extinguisher. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |
| 5 | If the fire persists or control is lost, eject. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |
| 6 | If control is retained, declare MAYDAY and squawk 7700. | FLIGHT Checklist, MiG-21bis Emergency (Engine Fire) |

For a flameout without fire, treat it as an air restart: see [Air Restart](./air-restart.md).

## Recognition Cues

- Fire warning, engine-bay fire indication, or visible flame/smoke.
- Rapid RPM/EGT divergence, thrust loss, or abnormal engine noise/vibration.
- Confirm the fire indication before committing to shutdown and extinguisher use.

## Decision Points

- Fire indication confirmed vs. suspected false warning.
- Fire clears after shutdown/extinguisher or continues.
- Control retained (recover and land) vs. control lost or fire spreading (eject).
- The MiG-21 glides poorly; decide early between restart attempt, forced landing, and ejection.

## DCS Notes

- Single-engine airframe: shutting down the affected engine leaves the jet a glider. Manage energy immediately.
- Keybind the fire extinguisher and fuel shutoff before flying so they are reachable under stress.
- Poor glide ratio means an early decision-to-eject altitude is safer than a late one.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-21bis Emergency | https://flightchecklist.app/dcs/mig-21bis/emergency - Engine Fire card | Sim-use immediate-action sequence. | paraphrased |
| Chuck's Guide - DCS MiG-21bis | https://chucksguides.com/aircraft/dcs/mig-21bis/ - Powerplant System / engine sections | Systems terminology and cockpit context (image-based guide; exact step text not extracted). | source-located |

## Conflicts / Open Questions

- Exact primary-source (ED manual / Chuck's Guide) locators for switchology not yet extracted; image-based sources not machine-readable.
- Needs DCS version sim-test notes.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Confirm fire; affected throttle OFF; fuel shutoff OFF; fire extinguisher ACTIVATE; eject if it persists; else MAYDAY + squawk 7700. | FLIGHT Checklist, MiG-21bis Emergency | paraphrased |
| Fire persists / control lost | Eject before the jet departs controlled flight; poor glide gives little margin. | FLIGHT Checklist, MiG-21bis Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist sim-use source. | paraphrased |
