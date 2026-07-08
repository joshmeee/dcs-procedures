---
module: f-15e
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

Covers regaining engine power in flight after a flameout or shutdown. The F-15E can attempt
a windmill relight at speed, and the JFS (Jet Fuel Starter) can assist a restart when
windmill RPM is insufficient. Treat a dual flameout as time- and altitude-critical.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the jet: set a glide/relight attitude and trade altitude for airspeed as needed. | FLIGHT Checklist, F-15E "Dual Engine Flameout" |
| 2 | Establish a relight airspeed (about 250 kt) to drive useful windmill RPM. | FLIGHT Checklist, F-15E "Dual Engine Flameout" |
| 3 | Bring the affected throttle to IDLE to attempt a relight once conditions allow. | FLIGHT Checklist, F-15E "Dual Engine Flameout" |
| 4 | If windmill relight fails, use the JFS to assist the engine start. | FLIGHT Checklist, F-15E "Dual Engine Flameout" / "JFS Failure - No Start"; Chuck's Guide F-15E 1.7 (topic) |
| 5 | If the JFS will not start, retry the JFS handle, check accumulator/JFS pressure, and consider a cross-bleed start from a running engine. | FLIGHT Checklist, F-15E "JFS Failure - No Start" |
| 6 | If no relight by a safe floor (roughly 10,000 ft on a dual flameout), abandon the aircraft; squawk 7700 and declare MAYDAY. | FLIGHT Checklist, F-15E "Dual Engine Flameout" |

## Recognition Cues

- One or both engines spooling down; falling RPM/FTIT, dropping hydraulic and electrical indications.
- Loss of thrust, sink rate increasing, and (dual flameout) rapid loss of normal electrics/hydraulics.
- On a single flameout the good engine still provides power and pressure; on a dual flameout expect degraded systems until a relight.

## Decision Points

- Is airspeed high enough for a windmill relight, or is JFS assist required?
- Single flameout (relight at leisure on the good engine's systems) vs. dual flameout (altitude-limited, act fast).
- JFS starts vs. JFS-no-start: retry / cross-bleed vs. commit to abandoning.
- Is there enough altitude to keep trying, or has the ejection floor been reached?

## DCS Notes

- The JFS and AMAD provide the rotation and electrical power to spin an engine for start; the JFS normally shuts down automatically once the engine(s) are running (community/systems description; verify in-sim).
- Finger lifts must be raised to move a throttle between OFF and IDLE and to couple/decouple the JFS to that engine.
- A windmill relight depends on airspeed; the ~250 kt figure and the ~10,000 ft dual-flameout ejection floor are paraphrased from the community checklist and should be confirmed against the official manual or in-sim behavior in your DCS build.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | "Dual Engine Flameout" procedure | Paraphrased windmill/JFS relight sequence, airspeed target, and ejection floor. | paraphrased |
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | "JFS Failure - No Start" procedure | Paraphrased JFS retry / accumulator check / cross-bleed fallback. | paraphrased |
| Chuck's Guide - DCS F-15E | Part 7, 1.7 "Engine Relight Procedure (JFS-Assisted)" (section confirmed to exist) | Confirms JFS-assisted relight is a modeled F-15E procedure. | source-located |
| Eagle Dynamics - DCS F-15E Flight Manual (official) | DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024 | Authoritative primary source; internal pages not directly read in this pass. | source-located |

## Conflicts / Open Questions

- Exact windmill-relight airspeed band and any altitude ceiling for a successful relight need confirmation from the official manual.
- Cross-bleed start feasibility and exact steps in the current DCS model are paraphrased from the community checklist and untested here.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, relight | Fly it; ~250 kt for windmill RPM; affected throttle IDLE to relight; JFS-assist if windmill fails. | FLIGHT Checklist, F-15E "Dual Engine Flameout" | paraphrased |
| JFS no-start | Retry JFS handle; check accumulator pressure; try cross-bleed from a running engine. | FLIGHT Checklist, F-15E "JFS Failure - No Start" | paraphrased |
| Dual flameout, no relight | By ~10,000 ft with no relight: squawk 7700, MAYDAY, abandon aircraft. | FLIGHT Checklist, F-15E "Dual Engine Flameout" | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from verified FLIGHT Checklist F-15E "Dual Engine Flameout" and "JFS Failure - No Start"; added Chuck's Guide 1.7 and official manual as located context. | paraphrased |
