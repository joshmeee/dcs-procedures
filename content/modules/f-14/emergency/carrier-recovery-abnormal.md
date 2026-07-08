---
module: f-14
title: Carrier Recovery Abnormal
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Carrier Recovery Abnormal

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for recovering a degraded F-14 (single engine, hydraulic/hook problems) rather than a normal-state trap. Scope here is limited to the abnormal cases the Heatblur manual supports; full case-recovery pattern work (bolter, wave-off, barricade) is not yet source-covered.

## Recognition Cues

- One engine secured/failed, hydraulic loss, or an arresting hook that will not lower normally on approach.
- Degraded control or braking authority that changes the safe approach speed and go-around plan.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Fly a stabilized, gentle approach and hold a safe single-engine speed (about 300 KIAS / 0.6 Mach until configured). | Heatblur mirror, In-Flight Emergencies, "Single Engine Failure" | paraphrased |
| 2 | If a system needed for recovery is lost, extend the gear with the nitrogen one-shot emergency system. | Heatblur, Gear & Ground Handling, emergency extension | paraphrased |
| 3 | If the arresting hook will not lower on hydraulics/electrics, lower it mechanically (pull and rotate the handle 90 degrees counter-clockwise). | Heatblur, Gear & Ground Handling, arresting hook | paraphrased |
| 4 | Expect limited braking from backup accumulators (about 13-14 wheel-brake applications) if you take it to a runway divert instead of a trap. | Heatblur, Gear & Ground Handling, brakes | paraphrased |
| 5 | Decide early between trap, bolter/divert, or ejection based on control state, fuel, and hook/gear status. | Heatblur mirror, In-Flight Emergencies | paraphrased |

## Decision Points

- Controllable at approach speed and hook available -> continue to a trap with minimal late configuration changes.
- Hook or gear unavailable -> weigh a divert to a runway (limited brakes) versus a barricade/ejection depending on state.
- Single-engine and slow/heavy -> keep speed up, avoid turns into the dead engine, and be ready to bolter.

## DCS Notes

- The nitrogen emergency gear extension is one-shot; confirm you actually need gear down before using it.
- Mechanical hook release is available when hook hydraulics/electrics are lost.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-14 Manual (mirror) | In-Flight Emergencies: "Single Engine Failure" | Safe single-engine approach speed and recovery decision framing. | paraphrased |
| Heatblur F-14 Manual | Systems > Gear & Ground Handling: emergency gear extension, brake accumulators, arresting-hook mechanical backup | Backup gear/hook/brake paths for a degraded recovery. | paraphrased |

## Conflicts / Open Questions

- Carrier-specific abnormal patterns (bolter, wave-off, barricade engagement, hook-skip) are not yet covered by a verified source and remain a documented gap. Needs the Heatblur Normal/Landing procedures pages plus a DCS sim-test.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Degraded recovery | Stabilized gentle approach at safe single-engine speed; nitrogen gear if needed; mechanical hook if hook won't lower; decide trap vs divert vs eject early. | Heatblur mirror + Gear & Ground Handling | paraphrased |
| Hook won't lower | Pull the hook handle out and rotate 90 degrees counter-clockwise for mechanical release. | Heatblur, Gear & Ground Handling | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-14 manual (mirror in-flight + Gear & Ground Handling). Scope limited to sourced abnormal cases; carrier pattern specifics flagged as a gap. Status paraphrased; DCS sim-test pending.
