---
module: f-16c
title: F-16C Viper Procedure Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# F-16C Viper Procedure Audit

> For DCS/simulation use only. Not for real-world aviation.

Records what is actually supported by verified sources, what remains a gap, and what blocked verification.

## Audit Standard

- `source-checked`: every action, note, and branch supported by exact source locators. (Not used yet — ceiling for this pass is `paraphrased`.)
- `paraphrased`: authored, own-words wording that cites verified sources with locators, but is not yet fully locator-mapped or sim-tested for export.
- `source-located`: topic and candidate source found, but no verified procedure content to paraphrase.

## Procedure Matrix

| Procedure | Status | Coverage / confirmed | Blockers |
|---|---|---|---|
| Air Restart (Engine Relight) | paraphrased | Chuck's Guide "Engine Relight Procedures / Windmilling Relight / JFS-Assisted Relight" + FLIGHT Checklist "Engine Flameout" (250 KIAS, RPM >~55%, EPU AUTO, ~10,000 ft gate). | Numbers unconfirmed vs ED manual / sim; no exact ED page ref. |
| Engine Fire / Failure | paraphrased | FLIGHT Checklist "Engine Fire / Overheat" (throttle OFF, main fuel OFF, confirm fire, ~15,000 ft restart floor, ~2,000 ft AGL eject) + Chuck's engine sections. | Altitude figures unconfirmed vs ED manual / sim. |
| Hydraulic Failure | paraphrased | FLIGHT Checklist "Hydraulic Failure" (HYD A/B check, single = reduced maneuvering + land, dual = eject, auto TF/GCAS drops). | HYD labeling (A/B vs 1/2) and per-system loss need sim confirmation. |
| Ejection | paraphrased | FLIGHT Checklist "Ejection" (ACES II zero-zero, pull handle, squawk 7700/MAYDAY if time, ~6,000 ft AGL immediate-eject gate). | Eject-altitude gate differs from engine-fire page (2,000 vs 6,000 ft AGL) — reconcile. |
| Electrical Failure (EPU) | paraphrased | FLIGHT Checklist "EPU Activation" + Chuck's "EPU (Emergency Power Unit)" + ED manual EPU panel (EPU GEN/PMG lights): confirm EPU on, hydrazine ~10 min, don't shut off in flight, land immediately, hazmat. | No dedicated total-electrical-failure (main + standby gen loss) checklist found; hydrazine duration unconfirmed. |
| Landing Gear Emergency | source-located | Real F-16 has an ALT GEAR manual-extension handle; Chuck's has a Landing section (Part 6). No verified DCS-specific alternate-extension steps obtained. | Chuck's PDF over fetch size limit; manuals.plus mirror HTTP 403; FLIGHT Checklist has no gear page. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist F-16C Emergency page | Primary paraphrase source (step text read directly) | High for 5 of 6 procedures; no gear/electrical page |
| Chuck's Guide F-16CM | Relight + EPU section confirmation; systems context | High for section presence; PDF body unread (too large) |
| ED F-16C Early Access Manual | Official module/EPU-panel context | Medium — page verified, 52 MB PDF body not read |

## Blocked This Pass

- ED forum flameout thread — HTTP 403.
- manuals.plus ED manual mirror — HTTP 403.
- Chuck's Guide PDF direct read — exceeded 10 MB fetch limit.

## Required Before Promotion Past `paraphrased`

1. Read the official ED F-16C manual emergency sections and attach exact page locators per checklist row.
2. Confirm FLIGHT Checklist numbers (250 KIAS, 55% RPM, 15,000/10,000/6,000/2,000 ft, 10 min hydrazine) against the ED manual and in-sim.
3. Source and add the DCS alternate landing-gear-extension procedure, then upgrade that page.
4. Reconcile the differing eject-altitude gates between the engine-fire and ejection pages.
5. Fly/test each procedure in the current DCS F-16C before any `sim-tested` claim.
