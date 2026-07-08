---
module: a-10a-fc
title: A-10A FC Audit
status: source-located
last_reviewed: 2026-07-08
---

# A-10A FC Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers to source-checked |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Same-airframe cross-check to Chuck's A-10C Guide; FC3-level fly-the-jet steps only. | No A-10A/FC3-specific source; needs DCS test of what FC3 models + a module-specific source. |
| Flight Control Damage | source-located | No verified FC3-level source; A-10A does not fully model manual-reversion switchology. | Needs a verified FC3-appropriate source + DCS test. |
| Landing Gear Emergency | source-located | No verified FC3-level source located. | Needs a verified FC3-appropriate source + DCS test. |
| Ejection | source-located | No verified FC3-level source located. | Needs a verified FC3-appropriate source + DCS test. |

## Source Coverage

- Chuck's Guide - DCS A-10C (same airframe): verified page; cross-check only. There is no dedicated Chuck's A-10A guide.
- flightchecklist.app A-10 pages: BLOCKED - domain did not resolve (DNS failure) from this environment.

## Known Conflicts

- The A-10A here is the simplified Flaming Cliffs (FC3) model; A-10C switch-level procedures do not map one-to-one. Only general handling is cross-checked.

## Required Before source-checked

1. Locate an A-10A/FC3-specific emergency source (or confirm which procedures the FC3 model actually simulates).
2. In-sim testing to confirm modeled engine-fire/single-engine behavior in FC3.
3. Only then consider upgrading Flight Control Damage, Landing Gear Emergency, and Ejection past source-located.
