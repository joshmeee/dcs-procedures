---
module: fa-18c
title: Stores Jettison
category: Emergency
status: paraphrased
severity: urgent
source_level: secondary
last_reviewed: 2026-07-08
reviewers: ["Codex"]
---

# Stores Jettison

> For DCS/simulation use only. Not for real-world aviation.

![Stores jettison flow](../images/stores-jettison-flow.svg)

## Purpose

Create a DCS F/A-18C stores jettison reference that separates emergency jettison from selective jettison and records which cockpit-control facts are actually source-backed.

## Status

- Status: `paraphrased`
- Source level: `secondary`
- DCS tested: no
- Operational export: not ready; exact source locators and DCS test required

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F/A-18C cockpit documentation mirror | emergency jettison / selective jettison controls | Confirms DCS cockpit control names and broad function. | source-checked for control facts only |
| FLIGHT Checklist F/A-18C Emergency page | Jettison Stores | Sim-use sequence cross-check. | paraphrased |
| Minsky F/A-18C Kneeboard Suite | ordnance / checklist listing | Stores terminology and kneeboard layout context. | cross-check |
| Chuck's Guide - DCS F/A-18C Hornet | Part 4 Offense: "Selective Ordnance Jettison" (section verified in TOC) | Selective vs. emergency jettison distinction and DCS control flow. | cross-check (section located; exact page pending) |
| Authorized primary source | jettison procedure section | Final step order, safety checks, and limitations. | needed |

## Recognition Cues

- Need to rapidly reduce aircraft weight or drag.
- Need to remove external stores for emergency recovery or aircraft performance.
- Need to distinguish urgent broad release from deliberate selective release.

## Quick Checklist

The broad control taxonomy is source-backed; the exact emergency checklist order is not.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Set the aircraft to an armed state if the selected jettison path requires it. | FLIGHT Checklist, Jettison Stores; DCS cockpit control docs | paraphrased |
| 2 | Choose all-stores release or a selective station/store release path. | FLIGHT Checklist, Jettison Stores; DCS cockpit control docs | paraphrased |
| 3 | Use the emergency jettison control when broad immediate release is required. | FLIGHT Checklist, Jettison Stores; DCS cockpit control docs | paraphrased |
| 4 | Confirm that the intended stores have separated. | FLIGHT Checklist, Jettison Stores | paraphrased |
| 5 | Return the arm/safety state to safe when the emergency release is complete and conditions permit. | FLIGHT Checklist, Jettison Stores | paraphrased |

## Decision Points

- Emergency jettison versus selective jettison.
- Safe release conditions.
- External tanks, weapons, racks, and asymmetric configuration considerations.
- Recovery configuration after stores are released.

## Notes / Cautions

- Do not merge weapons employment, selective jettison, and emergency jettison into a single action list.
- Community kneeboards are useful for layout, but the final switch sequence needs primary-source and DCS testing.
- If the app later exports this as a kneeboard, it should show the decision split first.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Citation | Status |
|---|---|---|---|
| Emergency stores release | Arm as required; select all or selective; use emergency jettison for broad release; confirm release; return safe when able. | DCS cockpit control docs; FLIGHT Checklist | paraphrased |
| Selective release needed | Keep selective jettison separate from emergency jettison and verify intended stations/stores. | DCS cockpit control docs; FLIGHT Checklist | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-08 | Codex | Downgraded status because the exact emergency jettison order and limitations lack primary-source locator and DCS test notes. | paraphrased |
