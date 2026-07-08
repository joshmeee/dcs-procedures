---
module: su-33-fc
title: Landing Gear Emergency
status: paraphrased
last_reviewed: 2026-07-07
---

# Landing Gear Emergency

For DCS/simulation use only. Not for real-world aviation.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Fly the aircraft and set up a stable approach configuration with time in hand. | ED Su-33 FC Manual |
| 2 | If normal gear extension fails, use the emergency (autonomous pneumatic) undercarriage release. | ED Su-33 FC Manual |
| 3 | For a carrier recovery, the same autonomous pneumatic system also provides emergency release of the landing hook. | ED Su-33 FC Manual |
| 4 | If weight is high for a deck landing, the emergency fuel drain can dump fuel to reduce landing weight. | ED Su-33 FC Manual |
| 5 | Confirm gear (and hook) indications before committing to land. | ED Su-33 FC Manual |

## Recognition Cues

- Gear fails to indicate down/locked after a normal extension command.
- Hydraulic pressure abnormality affecting the normal gear system.
- Hook fails to extend on a carrier approach.

## Decision Points

- Normal system recoverable, or go straight to emergency pneumatic release?
- Field landing versus carrier recovery (hook required).
- Fuel weight acceptable for landing, or use the emergency fuel drain first.

## DCS Notes

- The Su-33 has autonomous emergency pneumatic systems that provide emergency release of the undercarriage, landing hook, and refuelling boom (ED FC manual).
- An emergency fuel drain is fitted specifically to reduce weight for an emergency deck landing (ED FC manual).
- These are separate mapped commands in Flaming Cliffs; verify keybinds ahead of time.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Su-33 DCS Flaming Cliffs Flight Manual (ED), usermanual.wiki mirror | "Autonomous emergency pneumatic systems provide the emergency release of the undercarriage, landing hook and refuelling boom"; emergency fuel drain note | Emergency gear/hook release and weight-dump for deck landing. | paraphrased |

## Conflicts / Open Questions

- Exact keybinds and cockpit control locations for the emergency pneumatic release are not yet sim-confirmed.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear won't extend | Stabilize approach; use emergency pneumatic undercarriage release; confirm down-and-locked before landing. | ED Su-33 FC Manual | paraphrased |
| Carrier recovery, hook won't extend | Emergency pneumatic hook release; dump fuel via emergency drain if heavy. | ED Su-33 FC Manual | paraphrased |

## Review Log

- 2026-07-07: Upgraded to `paraphrased`. Emergency pneumatic gear/hook release and emergency fuel drain verified against the ED Su-33 FC manual (usermanual.wiki mirror).
