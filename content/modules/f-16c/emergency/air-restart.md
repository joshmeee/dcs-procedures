---
module: f-16c
title: Air Restart (Engine Relight)
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Air Restart (Engine Relight)

> For DCS/simulation use only. Not for real-world aviation.

The F-16C is single-engine, so a flameout means no thrust until a relight succeeds. Two relight paths exist in the DCS module: a windmilling (spooldown) relight at higher airspeed, and a Jet Fuel Starter (JFS) assisted relight when airflow alone is not enough.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Trade altitude for airspeed and hold a glide near the source-cited relight speed (about 250 KIAS) before attempting a relight. | FLIGHT Checklist, F-16C Emergency — Engine Flameout |
| 2 | For a windmilling relight, keep speed up so the engine keeps spinning, then bring the throttle back through OFF and forward to IDLE. | Chuck's Guide F-16CM — Engine Relight Procedures / Windmilling Relight |
| 3 | If the engine will not spool on airflow alone, start the JFS to drive the engine, then advance the throttle to IDLE. | Chuck's Guide F-16CM — JFS-Assisted Relight; FLIGHT Checklist — Engine Flameout |
| 4 | Watch RPM and FTIT for a successful light-off; the cited target is RPM rising above roughly 55%. | FLIGHT Checklist, F-16C Emergency — Engine Flameout |
| 5 | Confirm the EPU is providing emergency power (AUTO) while the engine is out. | FLIGHT Checklist, F-16C Emergency — Engine Flameout |
| 6 | If there is no relight by the source-cited altitude gate (about 10,000 ft), transition to a flameout landing or ejection decision. | FLIGHT Checklist, F-16C Emergency — Engine Flameout |

## Recognition Cues

- RPM and FTIT rolling back, loss of thrust, and associated warnings/cautions.
- EPU running indications as emergency power picks up electrical/hydraulic loads.
- Sink rate increasing; the aircraft is now a glider until relight.

## Decision Points

- Enough airspeed/altitude for a windmilling relight, or is JFS assistance required?
- Relight achieved before the cited altitude gate, or commit to flameout landing / ejection?
- Suitable runway within glide range versus abandoning the aircraft.

## DCS Notes

- The DCS F-16C models the JFS (two accumulator brake/JFS pressure sources) and the windmilling relight envelope; exact spool/airspeed behavior should be confirmed against the current module build before treating any number as authoritative.
- Bind the JFS switch and confirm hydraulic/JFS accumulator state, since a depleted accumulator can prevent a JFS start.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — "Engine Relight Procedures", "Windmilling Relight", "JFS-Assisted Relight" | Relight paths and DCS switchology context. | paraphrased |
| FLIGHT Checklist — F-16C Viper Emergency | flightchecklist.app/dcs/f-16c-viper/emergency — "Engine Flameout" | Sequence and cited airspeed/RPM/altitude gates. | paraphrased |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Official module/system context (page verified; emergency section not read directly). | paraphrased |

## Conflicts / Open Questions

- The 250 KIAS / 55% RPM / 10,000 ft figures come from the FLIGHT Checklist page and were not independently confirmed against the official ED manual text or in-sim testing.
- No exact page reference from the official ED manual was captured; Chuck's Guide states its content derives from that manual.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Flameout, engine out | Glide ~250 KIAS; windmill or JFS start; throttle OFF then IDLE; watch RPM >~55% / FTIT; EPU AUTO. | FLIGHT Checklist / Chuck's Guide | paraphrased |
| No relight by ~10,000 ft | Commit to flameout landing or ejection decision; do not keep trying below the gate. | FLIGHT Checklist — Engine Flameout | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from starter to checklist-first; paraphrased from verified Chuck's Guide and FLIGHT Checklist. | paraphrased |
