---
module: su-25-fc
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Su-25A Emergency | https://flightchecklist.app/dcs/su-25a/emergency - "Ejection" card | Pre-ejection conditioning (speed/attitude/altitude) and the ejection action sequence. | paraphrased |

## Recognition Cues

- Loss of control that cannot be recovered.
- Fire that keeps spreading after the engine is secured.
- Dual flameout with no safe landing option, or imminent terrain impact.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | If time allows, reduce airspeed below ~900 km/h to improve ejection survivability. | FLIGHT Checklist, Ejection | paraphrased |
| 2 | Set the wings level and the aircraft as upright as possible. | FLIGHT Checklist, Ejection | paraphrased |
| 3 | If able, climb above ~100 m AGL to give the seat/chute working altitude. | FLIGHT Checklist, Ejection | paraphrased |
| 4 | Pull the canopy jettison handle. | FLIGHT Checklist, Ejection | paraphrased |
| 5 | Pull the ejection handle firmly and let the seat fire. | FLIGHT Checklist, Ejection | paraphrased |
| 6 | After landing, clear the aircraft. | FLIGHT Checklist, Ejection | paraphrased |

## Decision Points

- Eject before the situation becomes unrecoverable; do not trade survivable altitude for a doomed save.
- Level, upright, and (if possible) above ~100 m AGL before pulling.
- When in doubt at low altitude with lost control, eject immediately rather than conditioning further.

## DCS Notes

- FC-level module: ejection is a keybind (commonly the triple-tap ejection command); bind and confirm it before flight.
- Very low-altitude or inverted ejections are marginal in the DCS model; condition the parameters when time allows, but do not wait past the safe window.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Unrecoverable / spreading fire | If time: <900 km/h, wings level, >100 m AGL; jettison canopy; pull ejection handle; clear aircraft after landing. | FLIGHT Checklist, Ejection | paraphrased |
| Low-altitude loss of control | Eject now, level if you can; do not keep fighting a lost aircraft near the ground. | FLIGHT Checklist, Ejection | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact minimum survivable ejection envelope not yet DCS sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist Su-25A Ejection card. | paraphrased |
