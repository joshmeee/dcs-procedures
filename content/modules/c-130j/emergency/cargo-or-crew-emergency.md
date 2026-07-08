---
module: c-130j
title: Cargo / Crew Emergency
category: Emergency
status: paraphrased
severity: high
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Sourcing"]
---

# Cargo / Crew Emergency

> For DCS/simulation use only. Not for real-world aviation.

## Purpose

Provide a compact simulator checklist for cargo/crew emergencies on the C-130J, focused on the cabin cases with a source-backed sequence: loss of pressurization (emergency descent) and preparing the crew/cargo for an emergency landing or evacuation.

## Status

- Status: `paraphrased`
- Source level: `cross-check`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist - C-130J Emergency | "Emergency Descent (Pressurization Loss)" checklist | Sim-use pressurization-loss / emergency-descent sequence. | paraphrased |
| FLIGHT Checklist - C-130J Emergency | "Ditching / Forced Landing" checklist | Crew/passenger brief, cargo jettison, and evacuation elements. | paraphrased |

## Recognition Cues

- Cabin pressurization warning or rapid cabin-altitude climb.
- Smoke/fumes, shifting or unsecured cargo, or a crew/passenger situation requiring an immediate descent or landing.

## Quick Checklist

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Don oxygen masks (crew). | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| 2 | Declare MAYDAY on guard. | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| 3 | Throttles to idle and initiate a descent toward 10,000 ft at maximum safe airspeed. | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| 4 | Set the seat-belt sign and notify ATC. | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| 5 | Check whether pressurization can be recovered once level. | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| 6 | If landing/evacuation is required: brief crew and passengers, jettison cargo if time allows, and evacuate via the nearest exits after landing. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |

## Decision Points

- Pressurization recoverable at lower altitude versus continuing to a landing.
- Time and safety to jettison cargo versus landing with the load.
- Immediate evacuation required versus a controlled crew/passenger disembark.

## Notes / Cautions

- The 10,000 ft descent target and "maximum safe airspeed" are community sim-use figures; confirm mod-specific limits in DCS testing.
- This module is a community mod; cabin/cargo systems may be simplified compared with the real aircraft.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Pressurization loss | Oxygen masks ON; MAYDAY on guard; idle + emergency descent to ~10,000 ft at max safe speed; seat-belt sign; notify ATC; check for recovery. | FLIGHT Checklist, Emergency Descent (Pressurization Loss) | paraphrased |
| Prepare crew/cargo | Brief crew/pax; jettison cargo if time allows; evacuate via nearest exits after landing. | FLIGHT Checklist, Ditching / Forced Landing | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Sourcing | Rewrote checklist-first; paraphrased from verified FLIGHT Checklist C-130J emergency-descent and ditching/forced-landing sequences. | paraphrased |
