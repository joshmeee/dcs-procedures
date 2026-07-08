---
module: mig-15bis-fc
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

![Generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)

## Purpose

Engine fire or flameout on the Flaming Cliffs MiG-15bis (single engine). Same airframe logic as the full-fidelity module, executed with FC keybinds rather than clickable switches.

## Recognition Cues

- Fire: fire warning, smoke/flame, abnormal engine temperature.
- Flameout: RPM/EGT rollback, loss of thrust, no throttle response.
- Yaw/sink as thrust decays.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fire: throttle to OFF and shut off fuel (FC engine-off / fuel keybind). | FLIGHT Checklist, MiG-15bis Engine Fire | paraphrased |
| 2 | Flameout: hold best glide, about 340-380 km/h. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 3 | Declare a MAYDAY with position. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |
| 4 | Jettison drop tanks if fitted. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |
| 5 | Flameout only: attempt a relight; a fire means do NOT relight. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |
| 6 | Fly a forced landing if the fire is out or the relight succeeds. | FLIGHT Checklist, MiG-15bis Forced Landing | paraphrased |
| 7 | Eject if the fire persists or no relight, while above about 500 m AGL. | FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure | paraphrased |

## Decision Points

- Fire vs. flameout: secure and do not relight a fire; a clean flameout may be relit.
- Relight succeeds vs. fails: a failed relight near the ejection floor forces the eject call.
- Fire out vs. persists: a persistent fire is an eject situation above ~500 m AGL.

## DCS Notes

- FC variant: use keybinds (engine start/stop, fuel, jettison, eject); there is no clickable fuel-cock or fire-handle to manipulate.
- Best-glide 340-380 km/h and the ~500 m floor are community sim-use values for the shared airframe; not DCS-version tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - MiG-15bis Emergency | "Engine Fire", "Engine Failure", "Forced Landing" cards | Primary paraphrase source for the shared-airframe sequence. | paraphrased |
| Chuck's Guide - DCS MiG-15bis | Engine fire / relight sections | Secondary cross-check (full-fidelity switch detail). | source-checked (topic) |

## Conflicts / Open Questions

- Confirm which actions the FC cockpit actually models (some full-fidelity switch steps are automated in FC) before promotion beyond `paraphrased`.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Throttle OFF/fuel off (keybind); MAYDAY; jettison tanks; land if out, eject if persists (>500 m). | FLIGHT Checklist, MiG-15bis Engine Fire | paraphrased |
| Flameout | Glide 340-380 km/h; MAYDAY; jettison; attempt relight; land or eject above ~500 m. | FLIGHT Checklist, MiG-15bis Engine Failure | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from verified MiG-15bis FLIGHT sequences with FC-keybind framing. | paraphrased |
