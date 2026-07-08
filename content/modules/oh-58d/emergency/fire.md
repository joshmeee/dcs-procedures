---
module: oh-58d
title: Fire
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Claude"]
---

# Fire

> For DCS/simulation use only. Not for real-world aviation.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - OH-58D Kiowa Emergency | https://flightchecklist.app/dcs/oh-58d-kiowa/emergency - "Engine Fire - In Flight" card | Immediate-action fire sequence and land-immediately criterion. | paraphrased |

## Recognition Cues

- Fire warning/caption, smoke, or visible flame.
- Abnormal engine temperature or torque with a fire indication.
- Burning smell or secondary system failures accompanying the warning.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Close the throttle (engine to OFF) to cut fuel to the fire. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 2 | Turn the fuel boost off. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 3 | Turn battery and generators off to remove electrical ignition sources. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 4 | Land immediately; treat as a land-now emergency, not a troubleshoot. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| 5 | Once down, evacuate the crew. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |

## Decision Points

- If the engine is shut down for fire, plan the descent as an autorotation ([engine failure autorotation](./engine-failure-autorotation.md)).
- Land immediately takes priority over reaching a better field.
- Do not attempt a relight into a known fire.

## DCS Notes

- Shutting the throttle removes engine power; be ready to manage NR and enter autorotation.
- Confirm battery/generator switch locations before flight so they can be found under stress.

## Procedure Cards

| Trigger | Card | Source | Status |
|---|---|---|---|
| Engine fire in flight | Throttle OFF; fuel boost OFF; battery/gen OFF; land immediately; evacuate. | FLIGHT Checklist, Engine Fire - In Flight | paraphrased |
| Engine shut for fire | Fly it down as an autorotation; protect NR; nearest survivable spot. | FLIGHT Checklist / autorotation page | paraphrased |

## Conflicts / Open Questions

- No conflicts found. DCS damage model for in-flight fire progression not yet sim-tested for this page.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Claude | Rewrote checklist-first with paraphrased steps from the verified FLIGHT Checklist OH-58D emergency page. | paraphrased |
