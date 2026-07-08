---
module: jf-17
title: JF-17 Thunder Source Registry
status: source-located
last_reviewed: 2026-07-07
---

# JF-17 Thunder Source Registry

For DCS/simulation use only. Not for real-world aviation.

This registry tracks verified sources for JF-17 procedure work. Paraphrase only, with locators.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS: JF-17 Thunder Flight Manual (EN, official Deka/ED manual, flyandwire mirror) | https://flyandwire.com/wp-content/uploads/2024/09/dl_dcs-jf-17-flight-manual-en-faw240921.pdf | Ch. I systems (1.4 hydraulic, 1.6 landing gear + emergency lowering, 1.14 oxygen, 1.15 canopy/rupture, 1.17 alarm levels); Ch. III Emergency Procedures (3.1.3/3.1.4 hydraulic failures, 3.1.14 inlet surge, 3.1.17 misfire, 3.1.18 surge, 3.1.23 aerial parking/air start, 3.1.24 stop-and-land forced landing) | official developer manual (mirror of the ED-distributed English manual) | high |
| DCS: JF-17 Thunder Flight Manual (EN, alt mirror) | https://flyandwire.com/wp-content/uploads/2024/09/odt_dcs-jf-17-flight-manual-en-faw240921.pdf | Same content, alternate copy | official developer manual (mirror) | high |

## Coverage Notes

- The official manual is detailed and directly supports air restart (aerial parking / air-start range), engine misfire/surge and fire alarm handling, both hydraulic-system failures with landing consequences, and emergency landing-gear lowering.
- Ejection is supported at the systems level (zero-zero seat, canopy rupture/penetration for the ejection path); the manual does not print a numbered handle-pull list, so that page is paraphrased conservatively.
- This is a mirror of the ED-distributed English manual; the module has no separate official manual hosted on the ED site (confirmed via ED forum discussion).

## Conflict Policy

Prefer the official manual for all wording and system effects. Record conflicts in [AUDIT.md](./AUDIT.md).
