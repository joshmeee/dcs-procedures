---
module: yak-52
title: Landing Gear Emergency
status: paraphrased
last_reviewed: 2026-07-07
---

# Landing Gear Emergency

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and set up a stable approach with time in hand. | Chuck's Yak-52 Guide, Part 8 |
| 2 | If the gear does not extend normally, use the emergency undercarriage deployment. | Chuck's Yak-52 Guide, Part 8 (emergency undercarriage deployment) |
| 3 | The Yak-52 gear runs on the pneumatic (compressed-air) system; use the emergency air to blow the gear down. | Chuck's Yak-52 Guide, Part 8 |
| 4 | Confirm the gear indicates down and locked before committing to land. | Chuck's Yak-52 Guide, Part 8 |
| 5 | If the gear cannot be confirmed down, plan a reduced-damage landing and declare the emergency. | Standard practice |

## Recognition Cues

- Gear fails to indicate down/locked after a normal extension command.
- Low pneumatic (air) pressure affecting normal gear operation.

## Decision Points

- Normal extension recoverable, or go to emergency (air) deployment?
- Gear confirmed down for a normal landing, or plan for a gear-up/partial landing.

## DCS Notes

- Chuck's guide lists "emergency undercarriage deployment" as one of the Yak-52 emergency procedures; the aircraft's gear and flaps are pneumatically actuated, with an emergency air supply.
- Exact valve/handle sequence is in the guide's Emergency Procedures pages (image-based); verify in-cockpit.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Yak-52 Guide | Part 8 Engine Management -> Emergency Procedures ("emergency undercarriage deployment") | Emergency (pneumatic) gear extension. | paraphrased |
| DCS Yak-52 Flight Manual (ED) | Pneumatic/landing-gear system | Primary reference for gear system. | source-located (resolves; text not fetch-verified) |

## Conflicts / Open Questions

- Exact emergency-air valve/handle names and the step order are not yet transcribed from the image-based guide/manual; sim test recommended.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear won't extend | Stabilize approach; use emergency undercarriage (air) deployment; confirm down-and-locked before landing. | Chuck's Yak-52 Guide, Part 8 | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. Grounded in Chuck's Yak-52 guide Part 8 "emergency undercarriage deployment"; valve-level detail flagged for later transcription.
