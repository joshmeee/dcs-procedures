---
module: mig-15bis-fc
title: MiG-15bis FC Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-15bis FC Source Registry

For DCS/simulation use only. Not for real-world aviation.

The Flaming Cliffs MiG-15bis is a simplified variant of the full-fidelity DCS MiG-15bis (same airframe, reduced clickable-cockpit switchology). Airframe-level emergency logic is shared; module-specific switch steps do not apply. This registry tracks verified sources; it is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | https://flightchecklist.app/dcs/mig-15bis/emergency | Sim-use sequences for the shared airframe: engine fire, engine failure, forced landing, bailout/ejection. | Cross-check (community sim-use, readable) | Medium-high for airframe logic; FC simplifies switchology. |
| Chuck's Guide - DCS MiG-15bis | https://chucksguides.com/aircraft/dcs/mig-15bis/ | Engine fire and relight procedures for the full-fidelity airframe. Topics verified; text in page images. | Secondary | Medium; full-fidelity switch detail exceeds FC needs. |

## Blocked / Located-Not-Read

- No FC-specific emergency documentation found; the full-fidelity MiG-15bis sources cover the shared airframe.
- No verified source for flight-control-damage handling or emergency gear extension specific to this airframe this pass.

## Conflict Policy

Prefer official ED documentation, then developer statements, then tested DCS behavior, then community guides. For FC, use the shared-airframe logic and ignore full-fidelity switch steps the FC cockpit does not model. Record conflicts in [AUDIT.md](./AUDIT.md).
