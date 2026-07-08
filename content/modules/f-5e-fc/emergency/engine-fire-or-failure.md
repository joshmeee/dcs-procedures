---
module: f-5e-fc
title: Engine Fire / Failure
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Engine Fire / Failure

> For DCS/simulation use only. Not for real-world aviation.

The F-5E is twin-engine (two J85 turbojets mounted close to the centerline), so a fire or failure on one engine is normally survivable and flyable on the remaining engine. The airframe has no fire extinguishing system, so fire is fought by shutting the affected engine down and cutting its fuel.

## Quick Checklist

### Engine Fire (FIRE light illuminated)

| Step | Action | Source |
|---:|---|---|
| 1 | Affected-engine throttle to OFF. | DCS F-5E-3 Flight Manual, Ch.12 "Engine fire" (p.259) |
| 2 | Close the affected-engine fuel shutoff valve (left or right). | DCS F-5E-3 Flight Manual, Ch.12 "Engine fire" (p.259) |
| 3 | Continue flight and landing on the good engine (no extinguisher fitted). | Chuck's Guide DCS F-5E, Part 9 "Engine Fire" (~p.119) |
| 4 | If the fire is confirmed and does not clear, eject. | DCS F-5E-3 Flight Manual, Ch.12 "Engine fire" (p.259) |

### Single-Engine Failure / Flameout

| Step | Action | Source |
|---:|---|---|
| 1 | Increase RPM on the good engine to hold safe airspeed. | DCS F-5E-3 Flight Manual, Ch.12 "In-Flight Engine Failure" (p.260) |
| 2 | Jettison stores if you cannot hold altitude/airspeed. | DCS F-5E-3 Flight Manual, Ch.12 "In-Flight Engine Failure" (p.260) |
| 3 | Retract landing gear and speed brake if extended. | DCS F-5E-3 Flight Manual, Ch.12 "In-Flight Engine Failure" (p.260) |
| 4 | Identify the dead engine (dead foot / dead engine), verify against instruments. | Chuck's Guide DCS F-5E, Part 9 "Single Engine Failure" (~p.120) |
| 5 | Failed-engine throttle to OFF; use fuel autobalancing to keep the aircraft in trim. | DCS F-5E-3 Flight Manual, Ch.12 "In-Flight Engine Failure" (p.260) |
| 6 | Attempt an airstart only if the failure is not from damage or fire (see Airstart card). | Chuck's Guide DCS F-5E, Part 9 "Single Engine Failure" (~p.120) |

### Airstart / Relight

| Step | Action | Source |
|---:|---|---|
| 1 | Descend below 25,000 ft and set roughly 240-250 KIAS for windmill RPM. | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (pp.261-262) |
| 2 | Failed-engine throttle to OFF. | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (p.262) |
| 3 | Press and hold the engine START button. | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (p.262) |
| 4 | Advance the failed-engine throttle to IDLE and watch engine parameters. | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (p.262) |
| 5 | Ignition runs about 40 s; if idle RPM is not reached, press START again and move the throttle toward AB. | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (p.262) |
| 6 | If both engines flamed out, start the LEFT engine first (utility hydraulics run off the left pump). | DCS F-5E-3 Flight Manual, Ch.12 "Airstart" (p.263) |

## Recognition Cues

- Left or right engine FIRE warning light for a fire in that engine bay.
- RPM/EGT rollback, thrust asymmetry, or a windmilling engine for failure or flameout.
- Compressor stall/surge: banging, EGT spike, or hang-up before a full flameout.

## Decision Points

- Fire confirmed vs. suspected false: a confirmed, persistent fire is an eject decision.
- Failure caused by damage or fire vs. a clean flameout: only attempt airstart on a clean flameout.
- Inside the airstart envelope (below 25,000 ft, adequate windmill airspeed) vs. outside it: dive to regain airspeed before trying.
- Single-engine recovery vs. abandon: minimum safe single-engine speed is 190 KIAS (gear/flaps up, stores off).

## DCS Notes

- Minimum safe single-engine speed 190 KIAS (gear/flaps retracted, stores jettisoned; add ~1 KIAS per degree C above standard); minimum single-engine climb ~300 ft/min at full afterburner. (DCS F-5E-3 Flight Manual, pp.260-261)
- Left-engine failure disables airbrakes, normal landing gear extension, nosewheel steering, pitch/yaw dampers, and normal braking. Plan an alternate gear extension. (DCS F-5E-3 Flight Manual, p.260)
- Airstart is automatic once START is pressed and the throttle is moved off OFF toward IDLE; an alternate airstart uses throttle to MAX/afterburner. (DCS F-5E-3 Flight Manual, pp.261-262)
- Fuel shutoff valve switches (left/right) and the engine START buttons are the load-bearing controls for these procedures. (DCS F-5E-3 Flight Manual, key commands)

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F-5E-3 Flight Manual (Eagle Dynamics / Belsimtek) | Ch.12 Emergency Procedures: "Engine fire" p.259, "In-Flight Engine Failure" p.260, "Single-Engine flight" p.261, "Airstart" pp.261-263, "Engine stall" p.265 | Primary source for fire, failure, single-engine, and airstart actions and limits. | paraphrased |
| Chuck's Guide - DCS F-5E Tiger II | Part 9 Engine & Fuel Management: "Engine Fire" (~p.119), "Single Engine Failure" / "Dual Engine Failure" (~p.120), "Engine Relight Procedure" (pp.121-122) | Secondary cross-check for the single-engine failure flow and relight steps. | paraphrased |

## Conflicts / Open Questions

- Both sources agree: no fire extinguisher is fitted, so a confirmed fire is throttle-off / fuel-off, then eject if it persists. No conflict found.
- Chuck's Guide cites ~25 s to ignition on relight; the official manual cites a 40 s ignition window before re-pressing START. Treat 40 s as the manual limit; the shorter figure is the typical successful case.
- Not yet sim-tested against the current DCS build; airstart envelope numbers should be re-checked in the module before promotion beyond `paraphrased`.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire | Affected throttle OFF; fuel shutoff valve CLOSED; fly single-engine; eject if fire confirmed and persists. | DCS F-5E-3 Manual p.259 | paraphrased |
| Single-engine failure | Good engine set thrust; stores as needed; gear/speed brake up; identify + verify dead engine; failed throttle OFF; fuel autobalance. | DCS F-5E-3 Manual p.260 | paraphrased |
| Clean flameout | Below 25,000 ft, 240-250 KIAS; failed throttle OFF; hold START; throttle to IDLE; both out = start LEFT first. | DCS F-5E-3 Manual pp.261-263 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from official DCS F-5E-3 Flight Manual Ch.12 and Chuck's Guide Part 9; upgraded from source-located to paraphrased. | paraphrased |
