---
module: black-shark-3
title: Rotor / Control Damage
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Rotor / Control Damage

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for rotor/drive stress (overtorque/overspeed) and degraded flight-control cases on the Ka-50. The closest modeled, source-backed procedure is the overtorque/overspeed response; battle damage to rotor/control surfaces is otherwise a handling-and-land-immediately problem.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Ka-50 Emergency | "Overtorque / Overspeed" checklist | Sim-use overtorque/overspeed response and rotor-RPM target. | paraphrased |
| Chuck's Guide - DCS Ka-50 | Part 8 - Engines & Ancillary Systems | Torque/rotor-RPM gauges and limits context. | section locator verified; body not extracted |

## Recognition Cues

- Torque or rotor-RPM exceedance indication; abnormal vibration or noise.
- Degraded or asymmetric control response after damage; uncommanded pitch/roll tendencies.
- Note: the Ka-50 coaxial layout has no tail rotor, so anti-torque failure does not apply.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce collective immediately to lower torque. | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |
| 2 | Reduce throttle/engine setting as needed to bring parameters back into limits. | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |
| 3 | Verify engine parameters return within limits. | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |
| 4 | Confirm rotor RPM settles in the normal band (roughly 95-100%). | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |
| 5 | Land promptly for inspection. | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |

## Decision Points

- Parameters recoverable within limits versus continued exceedance (land immediately).
- Controllability retained after damage versus degrading toward loss of control (ejection criteria).
- Nearest suitable landing area versus continuing on a damaged rotor/drive system.

## Notes / Cautions

- The rotor-RPM band and torque limits above are community sim-use figures; confirm against the module manual and DCS testing before export.
- For actual rotor/control battle damage with no dedicated checklist, prioritize control, minimize load (reduce collective and speed), and land immediately.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Overtorque / overspeed | Reduce collective; reduce throttle; verify parameters in limits; confirm rotor RPM ~95-100%; land promptly. | FLIGHT Checklist, Overtorque / Overspeed | paraphrased |
| Rotor/control damage | Minimize collective and speed; keep it controllable; land immediately; eject if control is lost. | FLIGHT Checklist, Ka-50 Emergency | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist Ka-50 overtorque/overspeed sequence; noted coaxial has no tail rotor. | paraphrased |
