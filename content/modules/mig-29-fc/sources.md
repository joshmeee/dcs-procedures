---
module: mig-29-fc
title: MiG-29 FC Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# MiG-29 FC Source Registry

For DCS/simulation use only. Not for real-world aviation.

Verified sources for the Flaming Cliffs MiG-29 (simplified-systems variant). Emergency handling overlaps the full DCS MiG-29 Fulcrum family, so a MiG-29S sim-use source applies. Not a license to copy source text.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist - MiG-29S Emergency | https://flightchecklist.app/dcs/mig-29s/emergency | Sim-use emergency sequences: Engine Fire - Single Engine, Dual Engine Flameout, Ejection (K-36DM), Hydraulic Failure, FOD Ingestion, Jettison Stores. Includes 200+ kt, 250 kt windmill, 10,000/6,000 ft floors, squawk 7700. | Community sim-use checklist; DCS-specific | Medium (paraphrase basis for engine-fire + ejection) |
| ED DCS MiG-29 Flight Manual (official) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-mig-29_flight_manual_en/ | Official ED MiG-29 flight manual download page; verified to exist (PDF, 7.1 MB). | Official ED documentation | Existence verified only (PDF not machine-readable this pass) |

## FC Overlap Note

This is a Flaming Cliffs module: systems are simplified relative to the full-fidelity MiG-29A, but the modeled twin-engine flight behavior and the emergency keybinds (throttle cut, extinguisher, restart, ejection) are shared. Procedures are drawn from the MiG-29S sim-use source and apply to this variant; FC simplifications (e.g., per-engine extinguisher modeling) should be confirmed by sim-test.

## Blocked / Not Extractable

- ED MiG-29A Early Access Manual PDF exceeded the 10 MB fetch limit; not verified this pass.
- Official ED MiG-29 manual PDFs are image/scanned; no PDF-render/OCR available this pass.

## Conflict Policy

Prefer official ED documentation, then developer statements, then tested DCS behavior, then community guides. FLIGHT Checklist is a DCS-specific sim-use cross-check, not authoritative primary wording. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
