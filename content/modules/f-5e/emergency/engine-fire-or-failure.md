---
module: f-5e
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for a fire warning or an engine failure on the twin-engine F-5E Tiger II.

## Recognition Cues

- Left or right engine FIRE warning light illuminated (indicates fire in that engine compartment).
- Signs of engine failure: RPM rollback, EGT/nozzle anomaly, thrust asymmetry, loss of associated hydraulic/electrical services on the affected side.
- The F-5E has no engine fire extinguisher; the modeled response to a confirmed fire is to shut the engine down and cut its fuel.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft first; maintain control and single-engine airspeed. | Official F-5E Flight Manual, In-Flight Engine Failure (p.260) | paraphrased |
| 2 | Fire: set the affected engine throttle to OFF. | Official F-5E Flight Manual, Engine Fire (p.259); Chuck's Guide, Engine Fire (p.119) | paraphrased |
| 3 | Fire: close the fuel shutoff valve for the affected engine. | Official F-5E Flight Manual, Engine Fire (p.259); Chuck's Guide, Engine Fire (p.119) | paraphrased |
| 4 | Failure (no fire): set good engine thrust as required; jettison stores if needed to hold altitude. | Chuck's Guide, Single Engine Failure (p.120) | paraphrased |
| 5 | Identify the dead engine (dead foot / dead engine), verify by moving that throttle to IDLE then OFF. | Chuck's Guide, Single Engine Failure (p.120) | paraphrased |
| 6 | Retract gear and speed brake; balance fuel; hold at least 190 KIAS single-engine (gear/flaps up, no stores). | Official F-5E Flight Manual, Single-Engine flight (p.261) | paraphrased |
| 7 | If failure is not from damage or fire, attempt an airstart (see Air Restart). If fire is confirmed, EJECT. | Official F-5E Flight Manual, Engine Fire (p.259) | paraphrased |

## Decision Points

- Fire confirmed vs. suspected false warning.
- Failure recoverable by airstart, or unrecoverable (damage/fire) requiring single-engine recovery or ejection.
- Can the aircraft hold altitude single-engine? If not, descend to maintain airspeed and pick a divert.

## DCS Notes

- Affected-engine throttle-off default keybinds per Chuck's Guide: LAlt+End (left), RCtrl+End (right).
- Single-engine climb speeds (Chuck's Guide p.120): gear down 210 KIAS; gear up 230 KIAS; clean 290 KIAS. Minimum single-engine speed 190 KIAS.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS F-5E-3 Flight Manual (Eagle Dynamics) | Engine Fire p.259; In-Flight Engine Failure p.260; Single-Engine flight p.261 | Primary immediate-action wording and single-engine limits. | paraphrased |
| Chuck's Guide - DCS F-5E3 Tiger II | Part 9 Engine & Fuel Management: Engine Fire p.119; Single Engine Failure p.120 | DCS keybinds, cockpit flow, single-engine speeds. | paraphrased |

## Conflicts / Open Questions

- None. Official manual and Chuck's Guide agree on throttle-off + fuel-shutoff for fire and on single-engine handling.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Engine FIRE light | Affected throttle OFF; fuel shutoff CLOSED; fly single-engine; if fire confirmed, EJECT. | Official F-5E Manual p.259 | paraphrased |
| Engine failure (no fire) | Good engine as required; stores jettison if needed; identify/verify dead engine; gear/brake up; 190+ KIAS; attempt airstart. | Chuck's Guide p.120; Official Manual p.260-261 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote checklist-first from official DCS F-5E manual + Chuck's Guide with page locators. | paraphrased |
