---
module: f-14
title: Compressor Stall
category: Emergency
status: paraphrased
severity: warning
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Compressor Stall

> For DCS/simulation use only. Not for real-world aviation.

Compact simulator checklist for a compressor stall on one F-14 engine. Goal is to unload the affected engine, clear the stall, and re-establish stable operation before it progresses to a stagnation or flameout.

## Recognition Cues

- Audible bangs/surging, RPM/EGT fluctuation, or thrust hesitation on one engine (Heatblur mirror, In-Flight Emergencies, "Compressor Stall").
- Often triggered by rapid throttle movement, high AoA, or disturbed inlet flow.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce the affected throttle to IDLE. | Heatblur mirror, "Compressor Stall" | paraphrased |
| 2 | If the stall does not clear, take the affected generator OFF and the throttle OFF. | Heatblur mirror, "Compressor Stall" | paraphrased |
| 3 | Confirm the inlet ramps on the affected side are fully retracted. | Heatblur mirror, "Compressor Stall" | paraphrased |
| 4 | Hold the ignition button pressed and return the throttle to IDLE to relight/stabilize. | Heatblur mirror, "Compressor Stall" | paraphrased |
| 5 | Monitor RPM, EGT, oil pressure, and fuel flow, then restore the generator once stable. | Heatblur mirror, "Compressor Stall" | paraphrased |

## Decision Points

- Stall clears at IDLE -> re-advance the throttle slowly and continue.
- Stall persists or the engine will not stabilize -> treat as an engine failure and follow the air-start / single-engine path.
- Repeated stalls near the boundary -> reduce AoA and avoid abrupt throttle inputs.

## DCS Notes

- Inlet-ramp scheduling and ENG MODE SELECT (PRI/SEC) affect stall susceptibility and recovery in the modeled F110-GE-400.
- A stall that will not clear feeds directly into the [Engine Fire / Failure](./engine-fire-or-failure.md) air-start methods.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Heatblur F-14 Manual (mirror) | In-Flight Emergencies: "Compressor Stall" | Ordered recovery steps and inlet-ramp/ignition handling. | paraphrased |
| Heatblur F-14 Manual | Emergency Procedures: Engine Air-start | Fallback path if the stall progresses to a failure. | paraphrased |

## Conflicts / Open Questions

- None found. Needs a DCS sim-test pass to confirm inlet-ramp and ignition switchology in the current version.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Compressor stall | Affected throttle IDLE; if uncleared gen OFF, throttle OFF, ramps retracted, hold ignition, throttle IDLE, monitor, gen ON. | Heatblur mirror, "Compressor Stall" | paraphrased |
| Will not clear | Treat as engine failure; use air-start method by state or single-engine recovery. | Heatblur air-start | paraphrased |

## Review Log

- 2026-07-07: Rewrote from starter template to checklist-first, paraphrased from the Heatblur F-14 manual (mirror, In-Flight Emergencies). Status paraphrased; DCS sim-test pending.
