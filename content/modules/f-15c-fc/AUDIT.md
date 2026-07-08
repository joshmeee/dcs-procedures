---
module: f-15c-fc
title: F-15C FC Audit
status: source-located
last_reviewed: 2026-07-07
---

# F-15C FC Audit

Records what is confirmed against a real source and what remains blocked. Key finding: the official DCS F-15C and Flaming Cliffs 3 manuals are systems/tactics references with **no emergency-procedures chapter**, so all four procedures remain `source-located`. This is the honest outcome for a simplified FC module, not a research shortfall.

## Procedure Matrix

| Procedure | Status | Coverage | Blockers |
|---|---|---|---|
| Engine Fire / Failure | source-located | Manual confirms twin-F100 layout, "difficult on one engine" note, and normal gear/flap/brake controls. No fire handle, no fire-extinguisher step, no airstart procedure documented. | No official EP source. A widely quoted airstart figure could not be verified and was excluded. |
| Flight Control Damage | source-located | Verified stall recovery ("stick forward, opposite rudder") and tailslide recovery (neutral controls, ~1-2 in aft stick, rudder at 70-100 KCAS); "Hydraulics failure" is a radio/warning callout. No battle-damage procedure. | No official flight-control-damage procedure; verified content covers aerodynamic departure only. |
| Landing Gear Emergency | source-located | Verified normal gear operation ([G]), approach speeds, and "Gear up/down" callouts. FC gear is a single command with no modeled alternate extension. | No official gear-emergency/alternate-extension procedure; likely none modeled. |
| Ejection | source-located | "Ejecting"/"punching out" comms confirm ejection is modeled. No seat, envelope, or technique documented. | No official ejection procedure; exact F-15C eject key binding unverified (three-press convention carried from sibling FC F-5E manual). |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| DCS F-15C Eagle Flight Manual (ED/Belsimtek) | Primary systems/normal-ops reference; verified to lack an EP chapter | High for systems; EP set absent |
| DCS: Flaming Cliffs 3 Flight Manual (ED) | Cross-check for an EP chapter; none present for F-15C | High that no EP chapter exists |

## Known Conflicts / Rejected Data

- An unverified airstart claim ("~40 s / ~1,200 ft loss at 125 KIAS / not above 20,000 ft MSL") surfaced in web search but appears in neither official manual; it was rejected rather than cited.
- No Chuck's Guide exists for the F-15C, and no F-15C emergency kneeboard was found on kneeboard.live / flightchecklist.app.

## Required Before Promotion Beyond Source-Located

1. Locate a verifiable primary or high-quality secondary source that actually documents F-15C FC emergency handling (developer notes, a reputable community EP kneeboard).
2. Sim-test the FC model to record what actually happens on engine loss, control damage, gear malfunction, and ejection, then document module-observed behavior explicitly labeled as sim-tested.
3. Confirm the F-15C eject key binding in-module rather than inheriting the F-5E convention.
