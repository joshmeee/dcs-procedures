---
module: mig-29a
title: MiG-29A / MiG-29 family Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# MiG-29A / MiG-29 family Source Registry

For DCS/simulation use only. Not for real-world aviation.

Verified sources for MiG-29 procedure work. The DCS MiG-29 Fulcrum variants (full-fidelity MiG-29A and Flaming Cliffs MiG-29S) share modeled twin-engine handling, so a MiG-29S sim-use source applies across the family. Not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-29S Emergency | https://flightchecklist.app/dcs/mig-29s/emergency | Sim-use emergency sequences: Engine Fire - Single Engine, Dual Engine Flameout, Ejection (K-36DM), Hydraulic Failure, FOD Ingestion, Jettison Stores. Includes 200+ kt, 250 kt windmill, 10,000 ft / 6,000 ft floors, squawk 7700. | Community sim-use checklist; DCS-specific | Medium (paraphrase basis for engine-fire + ejection) |
| ED DCS MiG-29 Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mig-29_flight_manual_en/ | Official ED MiG-29 flight manual download page; verified to exist (PDF, 7.1 MB). | Official ED documentation | Existence verified only (PDF not machine-readable this pass; emergency content not extracted) |

## Blocked / Not Extractable

- ED MiG-29A Early Access Manual PDF (https://www.digitalcombatsimulator.com/upload/iblock/aa2/.../DCS%20MiG-29A%20Early%20Access%20Manual%20EN.pdf) exceeded the 10 MB fetch limit; not verified this pass.
- Official ED MiG-29 manual PDFs are image/scanned layout; no PDF-render/OCR available this pass, so exact primary-source locators could not be captured.

## Conflict Policy

Prefer current official ED module documentation, then developer statements, then tested DCS behavior, then community guides. FLIGHT Checklist is used as a DCS-specific sim-use cross-check, not authoritative primary wording. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
