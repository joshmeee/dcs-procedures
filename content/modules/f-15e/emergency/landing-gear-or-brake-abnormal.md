---
module: f-15e
title: Landing Gear / Brake Abnormal
category: Emergency
status: source-located
severity: high
source_level: located
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Landing Gear / Brake Abnormal

> For DCS/simulation use only. Not for real-world aviation.

Status is intentionally held at `source-located`. This pass found no readable, F-15E-specific
emergency-procedure source for landing-gear or brake malfunctions: the FLIGHT Checklist F-15E
emergency page does not include a gear or brake procedure, Chuck's Guide has no dedicated
gear/brake emergency section, and the ED forum (403) and a Hoggit F-15E wiki page (does not
exist) were not usable. Switchology leads exist but were not verified against a directly
readable source, so no checklist steps are promoted to `paraphrased`.

## What is known (leads, not verified steps)

- An Emergency Landing Gear handle lowers the gear by bypassing the normal hydraulic/electrical controls; it is reset in the front cockpit by rotating the handle ~45 degrees clockwise and pushing it forward. (Reported via search of module/manual-derived material; source not directly fetched/verified.)
- Gear position lights are labeled NOSE, LEFT, RIGHT and indicate down-and-locked; an UNSAFE indication shows whenever a gear is not locked in the commanded position. (Same caveat.)

## Recognition Cues (general airmanship, uncited)

- Gear handle disagrees with position lights; an UNSAFE indication after gear command.
- Nose/left/right light fails to show down-and-locked, or a gear caution/warning.
- Brake/anti-skid symptoms on rollout: pull to one side, no deceleration, or hot-brake risk.

## Decision Points (general airmanship, uncited)

- Normal gear extension failed: attempt emergency gear extension via the emergency handle before committing to land.
- Is the gear down-and-locked (three good indications) or unsafe/partial?
- If braking is degraded, plan for aerodynamic braking, hook/arrestment if available, and a long/into-wind runway.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| Eagle Dynamics - DCS F-15E Flight Manual (official) | DCS_F-15E_Flight_Manual_EN.pdf, v24 Feb 2024 | Expected authoritative source for gear/brake abnormal procedures; internal pages not read this pass. | source-located |
| FLIGHT Checklist - DCS F-15E Strike Eagle, Emergency | Emergency section (checked) | Confirms gear/brake abnormal is NOT covered there. | not-applicable |

## Conflicts / Open Questions

- Need a readable primary source (official manual pages, or an in-sim test) before any gear/brake steps can be paraphrased.
- Emergency gear-extension procedure, anti-skid/hot-brake behavior, and arresting-hook use are unverified leads.

## Procedure Cards

None promoted. Do not build execution cards until a verified source supports the steps.

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Investigated; no readable F-15E gear/brake source found. Held at source-located; recorded leads and gap. | source-located |
