---
module: su-25-fc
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

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - Su-25A Emergency | https://flightchecklist.app/dcs/su-25a/emergency - "Engine Fire - In Flight", "Engine Failure - Single Engine", "Dual Engine Flameout" cards | Affected-engine securing, single-engine handling speeds, dual-flameout glide/restart/eject decision. | paraphrased |
| Shared - Jet Single-Engine Recovery | [../../../shared/jet-single-engine-recovery.md](../../../shared/jet-single-engine-recovery.md) | Twin-jet single-engine handling flow. | cross-check |

## Recognition Cues

- Fire warning, engine flame/smoke, or a rundown on one engine's RPM/temperature.
- Asymmetric thrust yaw toward the failed/affected side.
- Both engines rolling back = dual flameout (loss of thrust on both).

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; keep control and terrain clearance. | Shared jet recovery flow | paraphrased |
| 2 | Single engine fire/failure: set the affected throttle to idle, then close its fuel cock. | FLIGHT Checklist, Engine Fire / Engine Failure - Single Engine | paraphrased |
| 3 | Apply military power on the good engine and hold at least ~300 km/h. | FLIGHT Checklist, Engine Failure - Single Engine | paraphrased |
| 4 | Correct the asymmetric-thrust yaw with rudder; reduce electrical load. | FLIGHT Checklist, Engine Failure - Single Engine | paraphrased |
| 5 | Declare the emergency and land at the nearest suitable airfield; if fire persists, prepare to eject. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 6 | Dual flameout: both throttles idle, glide about 350-400 km/h, attempt a restart within limits. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |
| 7 | If the restart fails below ~1500 m AGL, eject; otherwise attempt a deadstick landing, ejecting no lower than ~100 m AGL above ~250 km/h. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |

## Decision Points

- One engine out: the Su-25 flies well single-engine; keep speed up and land, do not rush.
- Fire that will not go out after securing the engine: eject rather than press a landing.
- Dual flameout: the restart-vs-eject decision is altitude-driven (~1500 m AGL threshold).

## DCS Notes

- FC-level module: use keybinds for throttle, fuel cut, and ejection; there is no clickable cockpit.
- The Su-25 is durable and controllable single-engine; asymmetric yaw is manageable with rudder.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single engine fire/fail | Affected throttle idle; fuel cock closed; mil power good engine; >300 km/h; rudder for yaw; land; eject if fire persists. | FLIGHT Checklist, Engine Fire / Single Engine | paraphrased |
| Dual flameout | Both idle; glide 350-400 km/h; try restart; eject if no relight below ~1500 m AGL; else deadstick. | FLIGHT Checklist, Dual Engine Flameout | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact restart envelope and minimum ejection parameters not yet DCS sim-tested.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist Su-25A emergency page (fire, single-engine, dual-flameout cards). | paraphrased |
