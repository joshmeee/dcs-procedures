---
module: fa-18c
title: F/A-18C Source Registry
status: source-located
retrieved: 2026-07-07
---

# F/A-18C Source Registry

This registry tracks sources for F/A-18C procedure work. It is not a license to copy source text.

## Sources

| ID | Title | Channel | Reliability | Use | License / Caveat |
|---|---|---|---|---|---|
| `ed-fa18c-early-access-guide` | DCS: F/A-18C Early Access Guide | official docs | secondary | DCS cockpit/systems terminology and official module context | Official ED documentation. Cite/link only; do not copy long passages. Public page lists file name and download. |
| `dcs-user-files-fa18c-kneeboard-suite` | F/A-18C Kneeboard Suite - Checklists and Ordnance | DCS User Files | cross-check | Kneeboard formatting, normal/combat checklist context, stores/recovery context | Listing shows freeware/unlimited distribution, but still use as cross-check unless reusing its assets intentionally. |
| `chucks-fa18c-guide` | Chuck's Guide - DCS F/A-18C Hornet | community guide | secondary | DCS-specific systems explanation and terminology; emergency sections located (see Verified Locators) | Cite and paraphrase. Do not copy guide pages. |
| `flightchecklist-fa18c-emergency` | F/A-18C Hornet Emergency Procedures | checklist website | cross-check | Topic discovery and demand signal for six emergency procedures | Use topic coverage only. Do not import checklist text. |
| `napapilot-fa18c-combat-fundamentals` | F/A-18C Hornet Combat Fundamentals Guide | ED forum / community guide | cross-check | Emergency topic coverage and training context | No clear reuse license found in initial research. Use for coverage comparison only. |
| `dcs-man-sim-fa18c-cockpit` | F/A-18C Cockpit documentation mirror | DCS cockpit reference | secondary | Cockpit control names and broad control function, especially jettison controls | Unofficial mirror/reference. Use as secondary; verify against installed/official docs when possible. |
| `vbf12-fa18c-emergency-day` | VBF-12 DCS F-18 Emergency of the Day | squadron forum | cross-check | Practical scenario framing and common failure-training emphasis | User-provided lead. Use as discovery/cross-check only; do not copy forum text. |

## Source Links

- ED guide: https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-hornet_early_access_guide_en/
- F/A-18C Kneeboard Suite: https://files.digitalcombatsimulator.com/en/files/3314313/
- Chuck's Guide: https://chucksguides.com/aircraft/dcs/fa-18c/
- FLIGHT Checklist emergency topic page: https://flightchecklist.app/dcs/fa-18c-hornet/emergency
- NapaPilot81 forum topic: https://forum.dcs.world/topic/374403-fa-18c-hornet-combat-fundamentals-guide/
- F/A-18C cockpit reference: https://dcs.man-sim.org/en/fa18c/03.cockpit/
- VBF-12 F/A-18C emergency thread: https://vbf12.proboards.com/thread/2703/dcs-18-emergency-day

## Verified Source Locators (strengthening pass, 2026-07-07)

Confirmed reachable and containing emergency-relevant sections (verified via the guide's table of contents; exact page numbers still pending a full read of the 147 MB PDF, so procedures remain `paraphrased`):

| Source | URL | Verified emergency-relevant sections |
|---|---|---|
| Chuck's Guide - DCS F/A-18C Hornet | https://chucksguides.com/aircraft/dcs/fa-18c/ | Part 7 Engine & Fuel Management: "Fire Detection & Suppression System"; "Engine Relight Procedure". Part 4 Offense: "Selective Ordnance Jettison". |
| ED DCS F/A-18C Early Access Guide | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-hornet_early_access_guide_en/ | Official cockpit/systems context (secondary). |
| VBF-12 "Emergency of the Day" | https://vbf12.proboards.com/thread/2703/dcs-18-emergency-day | Scenario framing / common failure-training emphasis (cross-check). |

These strengthen Engine Fire - Single Engine (Fire Detection & Suppression System), Dual Engine Flameout (Engine Relight Procedure), and Stores Jettison (Selective Ordnance Jettison). Status ceiling stays `paraphrased`: exact page locators + DCS test are still pending.

## Gaps

- Need an authorized primary source for emergency procedure wording.
- Chuck's Hornet PDF is ~147 MB; only the TOC section headings were verified this pass. Exact page numbers per checklist row still required before any move beyond `paraphrased`.
- Need DCS version-specific testing notes.
- Need contribution review from experienced Hornet pilots/sim pilots.
- Need exact locators for all checklist rows before any procedure can be promoted back to `source-checked`.
