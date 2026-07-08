---
module: f-15e
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

The F-15E is twin-engine (two F100-PW-229). Most engine emergencies are handled on the
affected engine while the aircraft keeps flying on the good one. Confirm which engine is
affected before taking any engine-specific action.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the jet first: keep control, trade for a safe airspeed, and identify the affected engine. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" |
| 2 | Bring the affected-side throttle to OFF / cutoff. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" |
| 3 | Set that engine's master control to OFF to cut fuel and bleed air. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" |
| 4 | Watch the fire warning; if it stays on after shutdown, work the fire-handle / extinguisher path for that side. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine"; Chuck's Guide F-15E 1.8 (topic) |
| 5 | Keep a safe single-engine speed (roughly 200 kt or above) and stay ready to abandon if the fire will not go out. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" |
| 6 | Recover as a single-engine emergency and land as soon as practical. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" |

## Recognition Cues

- Fire warning indication for the affected side, plus possible caution/warning annunciations.
- Abnormal engine instruments: falling/erratic RPM, rising or off-scale FTIT/temperature, low oil or nozzle anomalies.
- Yaw toward the failed side, thrust asymmetry, vibration, smoke, or visible flame.

## Decision Points

- Is the aircraft controllable on the remaining engine right now?
- Is the fire indication real, or a possible false warning after shutdown?
- Does the fire clear after shutdown, or does it persist and force the fire-handle/extinguisher path?
- Continue single-engine recovery, or transition to abandon-aircraft criteria if control is lost or fire spreads.

## DCS Notes

- After lifting the guard, selecting the L ENG or R ENG fire pushbutton cuts fuel and bleed air to that engine and arms the extinguisher bottle; the engine can keep spinning down for up to a couple of minutes before it starves of fuel (community/systems description; verify against the module in your DCS build).
- Finger lifts couple the JFS during start and gate throttle movement between OFF and IDLE; not part of the in-flight fire response, but relevant if a relight is later attempted (see [air-restart.md](./air-restart.md)).
- Exact switch labels and fire-handle behavior should be confirmed in your installed DCS F-15E version; RAZBAM support ended April 2024, so later DCS patches may have shifted behavior.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | "Engine Fire - Single Engine" procedure | Paraphrased immediate-action sequence for a single-engine fire. | paraphrased |
| Chuck's Guide - DCS F-15E | Part 7, 1.8 "Engine Fire Detection & Suppression" (section confirmed to exist) | Confirms fire detection/suppression is a modeled F-15E systems topic. | source-located |
| Eagle Dynamics - DCS F-15E Flight Manual (official) | DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024 | Authoritative primary source; internal pages not directly read in this pass. | source-located |

## Conflicts / Open Questions

- Exact fire-handle vs. fire-pushbutton wording and whether an extinguisher discharge step is required in the current DCS model needs confirmation from the official manual or in-sim test.
- Single-engine minimum-safe airspeed is paraphrased as "about 200 kt"; confirm the module's published number.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single-engine fire | Identify side; affected throttle OFF; engine master OFF; if fire warning persists, fire pushbutton/extinguisher that side; hold ~200+ kt; land ASAP. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" | paraphrased |
| Fire will not clear | Treat as critical; continue single-engine recovery or move to ejection criteria if control is lost. | FLIGHT Checklist, F-15E "Engine Fire - Single Engine" | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from verified FLIGHT Checklist F-15E emergency page; added official-manual and Chuck's Guide as located context. | paraphrased |
