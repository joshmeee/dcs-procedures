---
module: f-16c
title: F-16C Viper Source Registry
status: paraphrased
last_reviewed: 2026-07-07
---

# F-16C Viper Source Registry

> For DCS/simulation use only. Not for real-world aviation.

Verified sources only. Each URL below was fetched and confirmed to resolve and to contain F-16C emergency/abnormal-procedure content, except where marked blocked. This registry is not a license to copy source text; all procedure pages paraphrase.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| FLIGHT Checklist — F-16C Viper Emergency | https://flightchecklist.app/dcs/f-16c-viper/emergency | Engine Fire/Overheat, Engine Flameout (JFS restart), Ejection (ACES II), Hydraulic Failure (single/dual), EPU Activation (hydrazine), Jettison Stores. No landing-gear or electrical-failure page. | Community checklist site (cross-check) | High — full step text read and paraphrased |
| Chuck's Guide — DCS F-16CM Viper | https://chucksguides.com/aircraft/dcs/f-16cm/ | Engine Relight Procedures (Windmilling Relight, JFS-Assisted Relight), EPU (Emergency Power Unit), engine instruments/limits, Landing (Part 6). | Community guide, derived from ED manual (secondary) | High for TOC/section presence; PDF body too large to read directly |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Official module documentation; EPU panel (EPU GEN / EPU PMG lights), brake/JFS accumulator references. File: "DCS F-16C Early Access Guide EN.pdf", 52.27 MB. | Official (primary) | Medium — official page verified; emergency-section body not read directly (52 MB PDF) |

## Blocked / Unusable This Pass

| Name | URL | Result |
|---|---|---|
| ED forum — F-16 flameout landing procedure thread | https://forum.dcs.world/topic/331390-f-16-flameout-landing-procedure/ | HTTP 403 Forbidden — could not read |
| manuals.plus — ED F-16C Early Access Guide mirror | https://manuals.plus/m/611269ee69bea5ba42672bfffcb90813d7607437eed91d249e92427e8d33cd55 | HTTP 403 Forbidden — could not read |
| Chuck's Guide PDF (direct) | https://assets.chucksguides.com/pdf/DCS%20F-16C%20Viper%20Guide.pdf | Exceeded fetch size limit (>10 MB) — could not read body |

## Conflict Policy

When sources conflict, prefer current official ED documentation, then developer statements, then tested DCS behavior, then community guides. Numbers taken from FLIGHT Checklist (airspeeds, altitude gates, hydrazine duration) are treated as that source's claims and are not yet confirmed against the ED manual or in-sim testing. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
