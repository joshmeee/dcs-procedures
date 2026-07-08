---
module: a-10a-fc
title: A-10A FC Sources
status: source-located
last_reviewed: 2026-07-08
---

# A-10A FC Sources

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for A-10A (Flaming Cliffs / FC3) procedure work. It is not a license to copy source text.

## Verified Sources

| Source | URL | Covers | Reliability | Confidence |
|---|---|---|---|---|
| Chuck's Guide - DCS A-10C (same airframe) | https://chucksguides.com/aircraft/dcs/a-10c/ | Engine fire, engine handling, single-engine landing, and emergency landing for the A-10 airframe. Used as a same-airframe cross-check because the A-10A here is the simplified FC3 model. | cross-check | medium (airframe match; not the A-10A/FC3 module specifically) |

## Notes and Blocked Sources

- No A-10A-specific (Flaming Cliffs / FC3) emergency-procedure source was located. There is no dedicated Chuck's A-10A guide, and `flightchecklist.app` did not resolve from this environment (DNS failure), so its A-10 pages could not be used.
- The A-10A FC3 module has simplified systems and no clickable cockpit; switch-level procedures (fire handles, full manual-reversion switchology) are not modeled. Only Engine Fire / Failure is paraphrased, at the fly-the-jet level, cross-checked against the same-airframe A-10C guide.
- Flight Control Damage, Landing Gear Emergency, and Ejection remain source-located: no verified source at the FC3 level was found, and they need DCS testing to confirm what the module actually models.

## Conflict Policy

When sources conflict, prefer current official ED documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
