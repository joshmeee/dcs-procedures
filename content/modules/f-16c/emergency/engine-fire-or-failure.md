---
module: f-16c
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

The F-16C has one engine, so a fire or failure is immediately flight-critical. Treat a confirmed fire by shutting off fuel to the engine; treat a failure/flameout by protecting airspeed and setting up for a relight (see [Air Restart](./air-restart.md)).

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft first: set attitude and airspeed, then work the failure. | Chuck's Guide F-16CM — engine handling context |
| 2 | For a confirmed fire, bring the throttle to OFF. | FLIGHT Checklist, F-16C Emergency — Engine Fire / Overheat |
| 3 | Shut off the main fuel supply to the engine. | FLIGHT Checklist, F-16C Emergency — Engine Fire / Overheat |
| 4 | Confirm the fire indication (fire light) rather than reacting to a single cue. | FLIGHT Checklist, F-16C Emergency — Engine Fire / Overheat |
| 5 | If the aircraft is controllable, only attempt a restart above the source-cited altitude (about 15,000 ft). | FLIGHT Checklist, F-16C Emergency — Engine Fire / Overheat |
| 6 | If uncontrollable, eject; the cited minimum eject altitude is about 2,000 ft AGL. | FLIGHT Checklist, F-16C Emergency — Engine Fire / Overheat |

## Recognition Cues

- Engine fire / overheat warning light and abnormal FTIT.
- Thrust loss, RPM rollback, or abnormal engine instruments.
- Smoke, flame, or uncommanded yaw consistent with a single-engine problem.

## Decision Points

- Fire confirmed versus a suspect single indication.
- Controllable enough to attempt a relight, or commit to ejection?
- Fire out after fuel shutoff, or spreading — abandon the aircraft.

## DCS Notes

- The DCS F-16C models fire/overheat warnings and the FTIT tape; confirm the current build's exact warning logic before trusting a single cue.
- A restart attempt after a fire assumes the fire is out and fuel can be restored; keep the relight path (windmilling / JFS) in mind from the Air Restart page.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist — F-16C Viper Emergency | flightchecklist.app/dcs/f-16c-viper/emergency — "Engine Fire / Overheat" | Immediate-action sequence and cited altitude gates. | paraphrased |
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — Engine & Fuel Management sections | Engine systems terminology and DCS cockpit context. | paraphrased |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Official module/system context (page verified; emergency section not read directly). | paraphrased |

## Conflicts / Open Questions

- The 15,000 ft restart floor and 2,000 ft AGL eject minimum come from the FLIGHT Checklist page and were not confirmed against the official ED manual or in-sim testing.
- No exact ED manual page reference for engine-fire immediate actions was captured.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Confirmed engine fire | Throttle OFF; main fuel OFF; confirm fire light; if controllable restart only above ~15,000 ft; if not, eject. | FLIGHT Checklist — Engine Fire / Overheat | paraphrased |
| Engine failure / flameout | Fly the jet; protect airspeed; move to the Air Restart relight path. | Air Restart (./air-restart.md) | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from starter to checklist-first; paraphrased from verified FLIGHT Checklist and Chuck's Guide. | paraphrased |
