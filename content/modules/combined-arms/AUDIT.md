---
module: combined-arms
title: Combined Arms Audit
status: source-located
last_reviewed: 2026-07-07
---

# Combined Arms Audit

For DCS/simulation use only. Not for real-world aviation.

Combined Arms is a ground-command module, not an aircraft. It has no aircrew emergency procedures. The official ED user manual was extracted and read this pass; a full keyword scan (emergency / destroyed / disabled / damage / survival / repair / bail / abandon / eject) found no emergency-procedure content. These pages honestly remain `source-located`.

## Audit Standard

- `source-checked`: every action, note, and branch is supported by exact source locators.
- `paraphrased`: authored wording exists and cites verified sources.
- `source-located`: topic and source candidates are found; operational details are not ready.

## Procedure Matrix

| Procedure | Current status | Confirmed details | Blockers |
|---|---|---|---|
| Vehicle Disabled | source-located | No sourced procedure exists. In DCS, a destroyed controlled unit is simply lost; the player switches to another unit. General tactic (break LOS with smoke/terrain/reverse) is not from an authoritative source. | No emergency-procedure source exists in the official manual or community wiki. Cannot paraphrase without fabricating. |
| Crew Survival and RTB | source-located | No modeled crew-survival/RTB mechanic for a destroyed ground unit; not covered by the manual. | Same as above. |

## Source Coverage

| Source | Role | Confidence |
|---|---|---|
| Official ED Combined Arms manual | Would be primary | Read; confirmed NO emergency-procedure content. |
| ED product page | Confirm module scope | Verified. |
| Airgoons wiki | Cross-check | Read; confirms no destroyed-unit/survival procedures. |

## Known Conflicts

None. Honest conclusion: this module has no aircrew emergency procedures to source. Kept at `source-located` deliberately.

## Cleanup / Open Tasks

1. The two starter pages carry aircraft-style boilerplate (references to "fly the aircraft", "rotor", "ejection") that does not apply to ground units. If these pages are retained, reframe them as ground-tactics notes rather than emergency procedures, and remove the aircraft cues.
2. Consider whether "emergency" is the right category for a ground-command module at all, or whether these pages should be relabeled as tactical guidance.
