---
module: fw-190-a-8
title: Fw 190 A-8 Sources
status: source-located
last_reviewed: 2026-07-07
---

# Fw 190 A-8 Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for Fw 190 A-8 procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-fw_190_a-8_flight_manual_en/ (PDF: https://www.digitalcombatsimulator.com/upload/iblock/b57/DCS_Fw_190_A-8_Flight_Manual_EN.pdf) | Emergency Procedures (p.112-119): Engine Overheat, Engine Failure (takeoff/liftoff/in-flight), Fire, System Failure, Undercarriage Drive Failure, Emergency Landing, Emergency Landing in case of Engine Failure. Plus oil system (p.30), engine ventilation flap lever (p.52). BMW 801, air-cooled. | Official / primary | High |

## Rejected / Do Not Use

| Source | URL | Reason |
|---|---|---|
| "Chuck's Guide FW190A-8" PDF | https://assets.chucksguides.com/pdf/DCS%20FW190A-8%20Guide.pdf | The file served at this A-8 URL is actually the FW190-D9 DORA guide (Jumo 213, liquid-cooled). It does NOT describe the A-8 (BMW 801, air-cooled) and must not be cited for A-8 procedures. |

## Discovery / Cross-Check Leads (verified reachable)

| Source | URL | Use | Confidence |
|---|---|---|---|
| Chuck's Guide FW190-A8 web page | https://chucksguides.com/aircraft/dcs/fw190-a8/ | Web guide page exists, but its linked PDF currently resolves to D-9 content; do not use for A-8 steps until an A-8 PDF is confirmed. | Low |

## Gaps

- No verified A-8-specific spin-recovery source; the official manual has no spin-recovery procedure. Spin Recovery remains source-located.
- Chuck's A-8 PDF is currently mislabeled (serves D-9). A correct A-8 community guide would add a DCS-specific cross-check.

## Conflict Policy

When sources conflict, prefer the current official ED module manual, then developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
