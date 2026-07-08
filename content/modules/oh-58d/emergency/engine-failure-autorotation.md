---
module: oh-58d
title: Engine Failure Autorotation
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Engine Failure Autorotation

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - OH-58D Kiowa Emergency | https://flightchecklist.app/dcs/oh-58d-kiowa/emergency - "Engine Failure - Autorotation" card | Immediate-action sequence and target airspeed/flare cues. | paraphrased |
| Shared - Rotorcraft Power Loss | [../../../shared/rotorcraft-power-loss.md](../../../shared/rotorcraft-power-loss.md) | Rotorcraft autorotation memory-item flow. | cross-check |

## Recognition Cues

- Sudden loss of engine torque with rotor RPM (NR) starting to droop.
- Left/right yaw change as anti-torque demand drops, plus engine-out audio/caption.
- NR trending toward or below the green arc if collective is not lowered promptly.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Lower the collective immediately to arrest NR decay and enter autorotation. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| 2 | Set an autorotative attitude and hold roughly 60-70 KIAS with cyclic. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| 3 | Keep the aircraft in trim with pedals to preserve rotor energy. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| 4 | Keep NR inside the green range throughout the descent. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| 5 | Pick a landing area into wind and transmit MAYDAY. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| 6 | Flare at roughly 75-100 ft, level, then cushion touchdown with remaining collective. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |

## Decision Points

- Restart is not the first priority; establish a stable autorotation before any attempt.
- If NR cannot be held in the green, prioritize attitude and flare timing over a distant landing site.
- Commit to the nearest survivable area rather than stretching the glide.

## DCS Notes

- Collective-down reaction time is the difference between a recoverable and unrecoverable NR droop in the DCS rotor model.
- Bind and verify the collective, pedals, and NR gauge before flight; the flare window is short.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine failure in flight | Collective down now; 60-70 KIAS; trim; NR in green; pick field; flare ~75-100 ft; cushion. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |
| NR drooping | Add more collective-down; unload; protect rotor RPM before anything else. | FLIGHT Checklist, Engine Failure - Autorotation | paraphrased |

## Conflicts / Open Questions

- No conflicts found. Exact NR green-arc values and flare height are approximate pending a DCS sim-test pass.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist OH-58D emergency page. | paraphrased |
