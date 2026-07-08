---
module: su-33-fc
title: Su-33 FC Audit
status: source-located
last_reviewed: 2026-07-07
---

# Su-33 FC Audit

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Ejection | paraphrased | K-36DM 2-second seat, 17-deg backrest (verified ED FC manual). | Handle location and DCS-modeled low-alt envelope not sim-confirmed. |
| Landing Gear Emergency | paraphrased | Autonomous emergency pneumatic release of undercarriage + landing hook + refuelling boom; emergency fuel drain for deck landing (verified ED FC manual). | Exact keybinds/cockpit locations not sim-confirmed. |
| Engine Fire / Failure | paraphrased | In-flight relight modes (automatic/semi-automatic/forced); twin-engine single-engine recovery (verified ED FC manual for relight). | Airstart envelope and fire-suppression modeling not sim-confirmed. |
| Flight Control Damage | source-located | No specific verified content beyond generic controllability guidance. | Needs manual text or sim-test locators. |

## Verified Source Coverage

| Source | Role | Confidence |
|---|---|---|
| ED Su-33 FC Manual (usermanual.wiki mirror) | Official primary via readable mirror | High for seat, pneumatic gear/hook, fuel drain, relight. |
| FLIGHT Checklist Su-33 | Startup only | Verified NO emergency content; excluded. |

## Known Conflicts

- None recorded.

## Open Review Tasks

- Sim-test emergency pneumatic gear/hook release and airstart envelope.
- Add exact page locators from a text-extractable copy of the ED FC manual.
- Add cockpit locator visuals for ejection handle and emergency gear controls.
