---
module: mig-15bis-fc
title: MiG-15bis FC Audit
status: paraphrased
last_reviewed: 2026-07-07
---

# MiG-15bis FC Audit

For DCS/simulation use only. Not for real-world aviation.

The Flaming Cliffs MiG-15bis shares the airframe of the full-fidelity DCS MiG-15bis but simplifies cockpit switchology. Emergency logic is paraphrased from the shared-airframe sources with FC-keybind framing.

## Audit Standard

- `source-checked`: every action and branch supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources, but coverage is not yet strong enough for export.
- `source-located`: topic and source candidates found; operational details not ready.

## Procedure Matrix

| Procedure | Status | Confirmed details | Blockers |
|---|---|---|---|
| Engine Fire / Failure | paraphrased | Shared-airframe FLIGHT sequences: fire (throttle/fuel off, eject if persists) and flameout (glide 340-380, relight, land/eject). FC keybind framing. | Confirm which steps FC actually models; exact values need ED-manual locators. |
| Ejection | paraphrased | Shared-airframe FLIGHT bailout sequence, ~200 m AGL floor, single FC eject keybind. | Confirm modeled min altitude/attitude in FC. |
| Flight Control Damage | source-located | No aircraft-specific source; shared generic-emergency logic applies. | Needs a real battle-damage/control-damage source. |
| Landing Gear Emergency | source-located | No emergency gear-extension source found; unclear if FC models it. | Needs a source confirming FC emergency-gear behavior. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| FLIGHT Checklist MiG-15bis Emergency | Primary shared-airframe sequences (readable) | Medium-high; FC simplifies switchology. |
| Chuck's Guide DCS MiG-15bis | Secondary (full-fidelity) cross-check | Medium; more switch detail than FC needs. |

## Known Conflicts

- FC vs. full-fidelity switchology: FC automates or keybinds several steps the full module clicks. Procedures note this rather than asserting clickable actions.

## Blockers / Required Before Export

1. Verify in-sim which emergency actions the FC MiG-15bis actually models.
2. Find aircraft-specific sources for flight-control damage and emergency gear extension.
3. Fly/test each paraphrased procedure and record DCS version + observed values.
