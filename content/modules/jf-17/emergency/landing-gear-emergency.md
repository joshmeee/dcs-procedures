---
module: jf-17
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: major
source_level: single-source
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact sim checklist for emergency lowering of the JF-17 landing gear when normal (Hydraulic System 2) extension is unavailable.

## Status

- Status: `paraphrased`
- Source level: `single-source` (official JF-17 flight manual)
- DCS tested: no

## Recognition Cues

- Gear does not indicate down-and-locked after normal selection, or Hydraulic System 2 has failed (see [hydraulic-failure.md](./hydraulic-failure.md)).

## Quick Checklist

| Step | Action | Source | Verification |
|---:|---|---|---|
| 1 | Fly the aircraft; confirm normal gear extension has failed or System 2 pressure is lost. | JF-17 manual, sec. 1.6.3 / 3.1.3 | paraphrased |
| 2 | Locate the "EMG LANDING GEAR" emergency release switch on the right cockpit console. | JF-17 manual, sec. 1.6.3 emergency landing gear | paraphrased |
| 3 | Lift the "EMG LANDING GEAR" safety cover. | JF-17 manual, sec. 1.6.3 | paraphrased |
| 4 | Pull the switch up to emergency-release the front and main gear. | JF-17 manual, sec. 1.6.3 | paraphrased |
| 5 | Confirm gear-down indication; plan the approach without the decelerator and brake sharply after landing (per the System 2 failure flow). | JF-17 manual, sec. 3.1.3 | paraphrased |

## Decision Points

- Normal extension available vs. emergency release required.
- Gear confirmed down-and-locked vs. plan for a partial/gear-up arrival.
- Decelerator availability and braking plan after touchdown.

## DCS Notes

- Emergency gear release is a one-way mechanical/hydraulic-blowdown action tied to System 2 loss; once used, expect no normal retraction.
- Pair this with the Hydraulic System 2 failure flow: no decelerator, ~160-knot landing, sharp braking.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (official, EN) | Ch. I sec. 1.6.3 Emergency landing gear (EMG LANDING GEAR switch, safety cover, pull); sec. 3.1.3 landing consequences | Emergency-release control and landing plan | paraphrased |

## Conflicts / Open Questions

- No conflict found. Needs DCS test of the emergency-release switch behavior.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Gear won't extend / HYD 2 loss | EMG LANDING GEAR: lift safety cover, pull switch up; confirm down; approach with no decelerator; land ~160 kt; brake sharply. | JF-17 manual sec. 1.6.3 / 3.1.3 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first from official manual sec. 1.6.3 + 3.1.3; promoted to paraphrased. | paraphrased |
