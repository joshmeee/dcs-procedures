---
module: mosquito-fb-vi
title: Mosquito FB VI Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# Mosquito FB VI Source Registry

For DCS/simulation use only. Not for real-world aviation.

Verified sources for DH.98 Mosquito FB Mk VI procedure work. Not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| ED DCS DH Mosquito FB VI Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mosquito_early_access_manual_en/ | Official manual: engine limits, Merlin coolant/radiator system, propeller feathering, and emergencies. PDF verified to exist (7.3 MB). | Official ED documentation | Existence verified; content NOT extractable (scanned/image PDF, no OCR this pass) |
| Chuck's Guide - DH.98 Mosquito | https://chucksguides.com/aircraft/dcs/dh98/ | Confirmed to contain "Part 13 - Emergency Procedures", "Part 7 - Propeller Feathering/Unfeathering System", engine & fuel management, and limits. | Community guide (image-based) | Existence + topic coverage verified; exact step text NOT extractable via fetch |

## Verified General Facts (web grounding, not yet locator-tied)

- Engine-failure feathering drives each propeller to full coarse pitch to cut drag and improve single-engine performance.
- Coolant temperature is regulated by a thermostat plus a pilot-operated movable radiator air duct flap.

## Blocked / Not Extractable

- Official Mosquito manual PDFs (DCS site and the tek604 GitHub mirror) are scanned/image-based; the environment has no PDF renderer/OCR (poppler unavailable), so exact procedure text and page locators could not be captured.
- Chuck's Guide renders image-heavy; WebFetch returns only the table of contents.
- ED forum threads (single-engine performance topic 339350; feathering topic 282265) returned HTTP 403 to automated fetch; not verified this pass.

## Conflict Policy

Prefer official ED documentation, then developer statements, then tested DCS behavior, then community guides. Because primary text was not extractable this pass, all four procedures remain `source-located` pending a manual-locator capture or a sim-test pass. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
