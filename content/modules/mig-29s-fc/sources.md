---
module: mig-29s-fc
title: MiG-29S FC Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# MiG-29S FC Source Registry

For DCS/simulation use only. Not for real-world aviation.

Verified sources for the Flaming Cliffs MiG-29S (simplified-systems variant). FLIGHT Checklist's MiG-29S emergency page matches this exact variant. Not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-29S Emergency | https://flightchecklist.app/dcs/mig-29s/emergency | Sim-use emergency sequences for the MiG-29S: Engine Fire - Single Engine, Dual Engine Flameout, Ejection (K-36DM), Hydraulic Failure, FOD Ingestion, Jettison Stores. Includes 200+ kt, 250 kt windmill, 10,000/6,000 ft floors, squawk 7700. | Community sim-use checklist; DCS-specific | Medium (exact-variant match; paraphrase basis for engine-fire + ejection) |
| ED DCS MiG-29 Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mig-29_flight_manual_en/ | Official ED MiG-29 flight manual download page; verified to exist (PDF, 7.1 MB). | Official ED documentation | Existence verified only (PDF not machine-readable this pass) |

## FC Overlap Note

Flaming Cliffs module with simplified systems. The FLIGHT Checklist MiG-29S emergency page is variant-matched to this module. FC simplifications (e.g., per-engine extinguisher modeling) should still be confirmed by sim-test.

## Blocked / Not Extractable

- ED MiG-29A Early Access Manual PDF exceeded the 10 MB fetch limit; not verified this pass.
- Official ED MiG-29 manual PDFs are image/scanned; no PDF-render/OCR available this pass.

## Conflict Policy

Prefer official ED documentation, then developer statements, then tested DCS behavior, then community guides. FLIGHT Checklist is a DCS-specific sim-use cross-check, not authoritative primary wording. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
