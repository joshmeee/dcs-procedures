---
module: c-101
title: Landing Gear Emergency
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Landing Gear Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for a C-101 emergency landing-gear extension, including the hydraulic-failure case, grounded in the AvioDev developer manual.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; DCS test and CC-variant confirmation required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| AvioDev DCS C-101EB Flight Manual | Section 5.10 Emergency Gear Extension (p.104) | Emergency (pneumatic) gear extension steps and speed limit. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.11 Hydraulic System Failure (p.105) | Effects of hydraulic loss on gear/brakes and land-soon guidance. | paraphrased |
| AvioDev DCS C-101EB Flight Manual | Section 5.13 Landing with Hydraulic Failure (p.106) | Emergency-braking behavior on landing. | paraphrased |

## Recognition Cues

- Gear fails to indicate down/locked on normal extension, or PRES. HDR. (HYD PRES) red warning below 2000 psi.
- On hydraulic loss: flaps and speed brake inoperative, gear cannot be retracted, normal braking and anti-skid lost.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Reduce airspeed below 150 KIAS. | AvioDev Manual 5.10, p.104 | paraphrased |
| 2 | Open the landing-gear (TREN) circuit breaker. | AvioDev Manual 5.10, p.104 | paraphrased |
| 3 | Pull the emergency gear extension handle (pneumatic extension). | AvioDev Manual 5.10, p.104 | paraphrased |
| 4 | If from hydraulic failure: plan a flapless approach and do not fly below the flame-out landing speeds. | AvioDev Manual 5.11, p.105 | paraphrased |
| 5 | On landing with hydraulic failure, use the emergency braking system (equal pressure both wheels; no differential braking). | AvioDev Manual 5.13, p.106 | paraphrased |

## Decision Points

- Normal extension succeeds versus needing emergency pneumatic extension.
- Hydraulic system intact (flaps available) versus hydraulic loss (flapless approach, higher speeds).
- Runway length adequate for emergency (non-differential) braking versus diversion.

## Notes / Cautions

- Emergency pneumatic extension is one-way: the gear cannot be retracted after it.
- Flapless/hydraulic-failure approaches use the flame-out landing speed table; do not fly below those speeds (Manual 5.11-5.12).
- Confirm the TREN circuit breaker and emergency handle locations in the DCS cockpit and CC-variant behavior before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Emergency gear extension | Airspeed below 150 KIAS; open TREN gear CB; pull emergency gear extension handle. | AvioDev Manual 5.10, p.104 | paraphrased |
| Gear via hydraulic failure | Emergency pneumatic extension; flapless approach; keep at/above flame-out speeds; emergency braking on landing (no differential). | AvioDev Manual 5.11 / 5.13 | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from official AvioDev C-101EB Flight Manual Sections 5.10/5.11/5.13 with page locators and the 150 KIAS limit. | paraphrased |
