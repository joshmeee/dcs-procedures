---
module: a-10c-ii
title: Single Engine Landing
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-08
reviewers: ["Research pass"]
---

# Single Engine Landing

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Compact simulator checklist for recovering and landing the twin-engine A-10C II after loss of one TF34 engine.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Maintain control and airspeed; trim out the asymmetric thrust as you settle on the good engine. | Chuck's A-10C Guide, engine handling |
| 2 | Confirm the failed engine and, if it is shut down/secured, verify the good engine's parameters are normal. | Chuck's A-10C Guide, engine handling |
| 3 | Jettison heavy or asymmetric stores if performance or controllability requires it. | A-10C II Flight Manual, emergency landing |
| 4 | Plan a straight-in, wings-level approach; the A-10 is single-engine capable but slow to accelerate, so stay ahead of the jet. | Chuck's A-10C Guide, landing |
| 5 | Configure gear and flaps on a stabilized final; avoid a low, late single-engine go-around, especially when heavy. | Chuck's A-10C Guide, landing |
| 6 | Declare the emergency and recover to the nearest suitable runway. | A-10C II Flight Manual, emergency landing |

## Recognition Cues

- One engine spooled down or secured with asymmetric yaw needing trim.
- Reduced climb/acceleration performance on the remaining engine.
- Following an engine fire, flameout, or failed relight.

## Decision Points

- Weight/config: jettison to improve single-engine performance and control margin.
- Straight-in commitment vs the risk of a marginal single-engine go-around when heavy.
- Runway length and approach path chosen to allow a stabilized, no-go-around landing.

## DCS Notes

- The A-10 accelerates slowly on one engine; set your approach speed and configuration early and avoid large power changes.
- Keep the ball centered with rudder trim so you are not holding a large boot of rudder through the flare.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Chuck's Guide - DCS A-10C | Engine handling / landing sections | Single-engine control, approach planning, and go-around caution. | paraphrased |
| DCS A-10C II Tank Killer Flight Manual (ED) | Emergency procedures - single-engine / emergency landing | Jettison and emergency-landing recovery context. | paraphrased (PDF not fetch-verified; from vetted source lead) |

## Conflicts / Open Questions

- Exact single-engine approach speeds and ED-manual page locators are pending; confirm figures with DCS testing.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Single-engine recovery | Control and trim; confirm good engine; jettison if needed; stabilized straight-in. | Chuck's A-10C Guide | paraphrased |
| Single-engine final | Configure early; no late go-around when heavy; land straight-in. | Chuck's A-10C Guide | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Research pass | Rewrote stub into paraphrased single-engine-landing checklist grounded in Chuck's A-10C Guide and the ED A-10C II manual. | paraphrased |
