---
module: fa-18c
title: Stores Jettison
category: Emergency
status: paraphrased
severity: urgent
source_level: secondary
last_reviewed: 2026-07-07
reviewers: ["Codex"]
---

# Stores Jettison

> For DCS/simulation use only. Not for real-world aviation.

![Stores jettison flow](../images/stores-jettison-flow.svg)

## Purpose

Create a DCS F/A-18C stores jettison reference that separates emergency jettison from selective jettison and records which cockpit-control facts are actually source-backed.

## Status

- Status: `paraphrased`
- Source level: `secondary`
- DCS tested: no
- Operational export: blocked until `source-checked`

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| DCS F/A-18C cockpit documentation mirror | emergency jettison / selective jettison controls | Confirms DCS cockpit control names and broad function. | source-checked for control facts only |
| FLIGHT Checklist F/A-18C Emergency page | F/A-18C emergency procedure topic list | Confirms jettison stores is a common emergency topic. | cross-check only |
| Minsky F/A-18C Kneeboard Suite | ordnance / checklist listing | Stores terminology and kneeboard layout context. | cross-check |
| Authorized primary source | jettison procedure section | Final step order, safety checks, and limitations. | needed |

## Recognition Cues

- Need to rapidly reduce aircraft weight or drag.
- Need to remove external stores for emergency recovery or aircraft performance.
- Need to distinguish urgent broad release from deliberate selective release.

## Immediate Actions

The broad control taxonomy is source-backed; the exact emergency checklist order is not.

| Step | Action | Citation | Verification |
|---:|---|---|---|
| 1 | Decide whether the situation requires emergency jettison or selective jettison. | DCS cockpit control docs; primary source needed for procedure logic | paraphrased |
| 2 | For emergency jettison, use the source-checked emergency jettison control path after verifying safe release conditions. | DCS cockpit control docs; primary source needed for conditions | paraphrased |
| 3 | For selective jettison, use the source-checked selective-jettison control path after selecting intended stations/stores. | DCS cockpit control docs; primary source needed for step order | paraphrased |
| 4 | Confirm release and reassess aircraft configuration/performance. | contributor-authored; primary source needed | needs-source |

## Decision Points

- Emergency jettison versus selective jettison.
- Safe release conditions.
- External tanks, weapons, racks, and asymmetric configuration considerations.
- Recovery configuration after stores are released.

## Notes / Cautions

- Do not merge weapons employment, selective jettison, and emergency jettison into a single action list.
- Community kneeboards are useful for layout, but the final switch sequence needs primary-source and DCS testing.
- If the app later exports this as a kneeboard, it should show the decision split first.

## Flashcards

| Front | Back | Citation | Status |
|---|---|---|---|
| What are the two jettison paths this file keeps separate? | Emergency jettison and selective jettison. | DCS cockpit control docs; primary source needed | paraphrased |
| Why is exact step order not final? | Safe-release checks and switch order still need primary-source review and DCS testing. | `AUDIT.md` | source-checked |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Codex | Expanded from topic stub and added jettison decision diagram. | paraphrased |
