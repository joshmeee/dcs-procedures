---
module: mig-29-fc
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

Compact sim-use checklist for a single-engine fire or a flameout on the twin-engine MiG-29. This is the Flaming Cliffs MiG-29 (simplified-systems FC variant); its emergency handling overlaps the rest of the DCS MiG-29 Fulcrum family, so the sim-use sequence is drawn from FLIGHT Checklist's MiG-29S emergency card. Paraphrased; not primary-source-checked.

## Quick Checklist

### Single-engine fire

| Step | Action | Source |
|---:|---|---|
| 1 | Identify the affected engine; set that throttle to OFF. | FLIGHT Checklist, MiG-29S Emergency (Engine Fire - Single Engine) |
| 2 | Activate the fire extinguisher for the affected engine. | FLIGHT Checklist, MiG-29S Emergency (Engine Fire - Single Engine) |
| 3 | Maintain roughly 200+ knots. | FLIGHT Checklist, MiG-29S Emergency (Engine Fire - Single Engine) |
| 4 | If the fire continues, eject. | FLIGHT Checklist, MiG-29S Emergency (Engine Fire - Single Engine) |
| 5 | Otherwise recover and land on the remaining engine. | FLIGHT Checklist, MiG-29S Emergency (Engine Fire - Single Engine) |

### Dual engine flameout

| Step | Action | Source |
|---:|---|---|
| 1 | Maintain roughly 250 knots for the best windmill speed. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |
| 2 | Trade altitude for airspeed to hold windmill RPM. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |
| 3 | Set throttles off, then to idle before the restart attempt. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |
| 4 | Attempt a single-engine restart. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |
| 5 | If no relight by roughly 10,000 ft, eject. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |
| 6 | Transmit MAYDAY and squawk 7700. | FLIGHT Checklist, MiG-29S Emergency (Dual Engine Flameout) |

## Recognition Cues

- Fire warning for a specific engine, or visible flame/smoke.
- RPM/EGT divergence, thrust loss on one or both engines, or asymmetric yaw with a single-engine failure.
- Both engines spooling down toward windmill values in a dual flameout.

## Decision Points

- Single-engine fire: shut down affected engine and recover, vs. eject if fire persists.
- Dual flameout: hold windmill speed and attempt restart, vs. eject at the altitude floor.
- Asymmetric thrust: manage yaw and speed; consider jettison for controllability if needed.

## DCS Notes

- FC-level systems: engine management is simplified vs. the full-fidelity MiG-29A, but throttle-cut, extinguisher, restart, and ejection keybinds behave the same for these steps.
- Twin-engine airframe: a single-engine shutdown still leaves flyable thrust; watch for asymmetric yaw.
- Windmill relight depends on holding ~250 kt - trade altitude early to preserve the restart option.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-29S Emergency | https://flightchecklist.app/dcs/mig-29s/emergency - Engine Fire - Single Engine + Dual Engine Flameout cards | Sim-use immediate-action sequences shared across the MiG-29 family. | paraphrased |
| ED DCS MiG-29 Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mig-29_flight_manual_en/ | Official manual page verified to exist (PDF, 7.1 MB); emergency step text not extractable this pass. | source-located |

## Conflicts / Open Questions

- Exact primary-source switchology and modeled relight envelope need ED-manual locators (PDF not machine-readable this pass) and sim-test.
- FC simplification may collapse some steps (e.g., per-engine extinguisher modeling); verify in the current build.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single-engine fire | Affected throttle OFF; fire extinguisher; hold 200+ kt; eject if fire persists; else land on the good engine. | FLIGHT Checklist, MiG-29S Emergency | paraphrased |
| Dual flameout | Hold ~250 kt windmill; trade altitude; throttles off then idle; attempt restart; eject by ~10,000 ft if no light; MAYDAY + squawk 7700. | FLIGHT Checklist, MiG-29S Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified FLIGHT Checklist MiG-29S sim-use source; noted FC overlap. | paraphrased |
