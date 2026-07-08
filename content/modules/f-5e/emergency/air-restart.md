---
module: f-5e
title: Air Restart
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Air Restart

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Windmill / assisted airstart of a flamed-out F-5E engine when it has not seized and is not on fire.

## Recognition Cues

- Engine flameout with the engine still free to windmill (not seized, no fire, no severe damage).
- Sufficient airspeed/altitude to drive compressor windmill RPM into the stable airstart envelope.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Confirm you are below 25,000 ft and inside the stable airstart envelope for your altitude/airspeed. | Official F-5E Flight Manual, Airstart (p.261) | paraphrased |
| 2 | If needed, descend and accelerate to roughly 240-250 KIAS to generate windmill RPM. | Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.121-122) | paraphrased |
| 3 | Set the failed engine throttle to OFF. | Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.123) | paraphrased |
| 4 | Press (and hold) the START button for the failed engine. | Chuck's Guide, Engine Relight (p.123) | paraphrased |
| 5 | Advance the failed engine throttle from OFF to IDLE (auto-ignition). | Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.123) | paraphrased |
| 6 | Watch for light-off / RPM rise; if idle RPM is not reached within the ignition window, repeat and use the IDLE-to-MIL / AB relight path. | Official F-5E Flight Manual, Airstart (p.262) | paraphrased |
| 7 | Once RPM rises and combustion is stable, throttle up gradually. | Chuck's Guide, Engine Relight (p.123) | paraphrased |

## Decision Points

- Dual flameout: attempt the LEFT engine first (utility hydraulic system is driven by the left engine pump).
- Inside the stable airstart area now, or must you trade altitude for airspeed first?
- Airstart fails: transition to single-engine landing or, if both fail with no restart, forced-landing / ejection criteria.

## DCS Notes

- Ignition system operating time is about 40 s per the official manual; if idle RPM is not reached, cycle START and use the throttle-between-IDLE-and-MIL to AB relight technique.
- Chuck's default throttle-off keybinds: LAlt+End (left) / RCtrl+End (right); throttle-to-idle: LAlt+Home / RCtrl+Home.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS F-5E-3 Flight Manual (Eagle Dynamics) | Airstart p.261-262 (Airstart Envelope Fig. 12.1) | Primary airstart envelope, ignition timing, and procedure. | paraphrased |
| Chuck's Guide - DCS F-5E3 Tiger II | Part 9: Engine Relight Procedure p.121-123 | DCS keybinds and step-by-step windmill relight. | paraphrased |

## Conflicts / Open Questions

- Chuck's cites a dive to ~250 kts; official manual cites 240-250 KIAS below 25,000 ft. Consistent.

## Procedure Cards

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Flameout, engine free | Get into airstart envelope (<25k ft, ~240-250 KIAS); failed throttle OFF; START; throttle OFF->IDLE; watch RPM; throttle up when stable. | Official F-5E Manual p.261-262 | paraphrased |
| Dual flameout | Restart LEFT engine first (drives utility hydraulics). | Chuck's Guide p.121 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Rewrote from official DCS F-5E manual Airstart section + Chuck's Guide relight, with page locators. | paraphrased |
