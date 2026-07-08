---
module: f-15e
title: Hydraulic Failure
category: Emergency
status: paraphrased
severity: critical
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Hydraulic Failure

> For DCS/simulation use only. Not for real-world aviation.

The F-15E uses multiple hydraulic systems (PC1, PC2, and Utility, with Utility split into
A/B) to drive the flight controls and utility functions. A single-system loss is usually
manageable; a dual/major loss degrades the Control Augmentation System (CAS) and may force
manual reversion. Reduce loads and land straight-in.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Check hydraulic pressures across the systems and identify which is lost. | FLIGHT Checklist, F-15E "Hydraulic Failure" |
| 2 | With a single system failed, reduce maneuvering and avoid high-rate/high-g inputs. | FLIGHT Checklist, F-15E "Hydraulic Failure" |
| 3 | Monitor CAS status for degradation as pressure is lost. | FLIGHT Checklist, F-15E "Hydraulic Failure" |
| 4 | On a dual/major failure, take CAS off and fly manual reversion. | FLIGHT Checklist, F-15E "Hydraulic Failure" |
| 5 | Limit airspeed (about 250 kt max) to keep control response manageable. | FLIGHT Checklist, F-15E "Hydraulic Failure" |
| 6 | Fly a straight-in approach and land as soon as practical. | FLIGHT Checklist, F-15E "Hydraulic Failure" |

## Recognition Cues

- Hydraulic caution/warning and low or zero pressure on one or more systems.
- Sluggish or degraded flight-control response; CAS caution/annunciation.
- Utility functions affected (gear, brakes, nosewheel steering) depending on which system is lost.

## Decision Points

- Single-system loss (reduce maneuvering, continue) vs. dual/major loss (CAS off, manual reversion).
- Is control response good enough for a normal pattern, or is a straight-in required?
- Will landing gear and brakes be available, or is emergency gear extension / alternate braking needed (see [landing-gear-or-brake-abnormal.md](./landing-gear-or-brake-abnormal.md))?
- Speed control: keep at/under the paraphrased ~250 kt limit for handling.

## DCS Notes

- The F-15E's PC1/PC2/Utility (A/B) architecture drives flight controls and utility loads; which functions you lose depends on the failed system. The community checklist frames this as "check all systems" without naming each one, so confirm the exact PC1/PC2/Utility mapping in the official manual.
- CAS behavior and the point at which manual reversion is required should be confirmed in your installed DCS F-15E version; RAZBAM support ended April 2024, so later patches may have changed handling.
- The ~250 kt limit and straight-in guidance are paraphrased from the community checklist, not tested here.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | "Hydraulic Failure" procedure | Paraphrased pressure check, single vs. dual failure handling, CAS/manual reversion, speed limit, straight-in. | paraphrased |
| Eagle Dynamics - DCS F-15E Flight Manual (official) | DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024 | Authoritative primary source for PC1/PC2/Utility mapping; internal pages not directly read in this pass. | source-located |

## Conflicts / Open Questions

- Exact per-system consequences (which controls/utilities are lost with PC1 vs. PC2 vs. Utility A/B) are not confirmed from a readable primary source.
- The airspeed limit and the CAS-off/manual-reversion trigger point are paraphrased and need confirmation from the official manual or in-sim test.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single hydraulic failure | Identify failed system; reduce maneuvering; watch CAS; keep ~250 kt; plan straight-in. | FLIGHT Checklist, F-15E "Hydraulic Failure" | paraphrased |
| Dual / major hydraulic failure | CAS off; fly manual reversion; limit airspeed; straight-in, land ASAP; expect gear/brake impact. | FLIGHT Checklist, F-15E "Hydraulic Failure" | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from verified FLIGHT Checklist F-15E "Hydraulic Failure"; noted PC1/PC2/Utility mapping as open question pending official manual. | paraphrased |
