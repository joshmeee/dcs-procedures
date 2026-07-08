---
module: fw-190-a-8
title: Spin Recovery
category: Emergency
status: source-located
severity: critical
source_level: needs-source
last_reviewed: 2026-07-07
reviewers: ["Research pass"]
---

# Spin Recovery

> For DCS/simulation use only. Not for real-world aviation.

## Status

- Status: `source-located` (not upgraded to `paraphrased`).
- The official DCS Fw 190 A-8 Flight Manual's Emergency Procedures section does not contain a dedicated stall/spin recovery procedure, and no authoritative A-8-specific spin-recovery source has been verified in this pass. Recovery steps are therefore NOT authored here to avoid fabricating an unsourced procedure.

## What is documented (adjacent, not a spin procedure)

- Engine-failure handling emphasizes lowering the nose to keep speed above stall and prevent a departure (Official Fw 190 A-8 Flight Manual, Engine Failure in Flight, p.113). This is stall avoidance, not spin recovery.

## Recognition Cues (general, pending a cited source)

- Approach to stall at low speed / high angle of attack, especially in hard maneuvering or a botched climb-out.
- Wing drop / departure into autorotation.

## Gap / What is needed before upgrade

- A verified A-8-specific spin-recovery source: an official ED flight-characteristics/limitations passage covering spin behavior, a developer statement, or a reputable community guide (note: the "Chuck's FW190A-8" PDF currently served from assets.chucksguides.com actually contains D-9 Dora content and cannot be used for the A-8).
- DCS test notes documenting the A-8's modeled stall/spin entry and the control inputs that recover it.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics) | Engine Failure in Flight (p.113) - stall-avoidance only | Confirms nose-down stall avoidance; does NOT provide a spin-recovery procedure. | source-located |

## Conflicts / Open Questions

- No verified spin-recovery procedure source located for the A-8. Do not author recovery steps until one is found and cited.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research pass | Investigated official A-8 manual; no spin-recovery procedure present. Recorded gap; kept source-located rather than fabricate. | source-located |
