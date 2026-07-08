---
module: f-15c-fc
title: F-15C FC Sources
status: source-located
last_reviewed: 2026-07-07
---

# F-15C FC Sources

> For DCS/simulation use only. Not for real-world aviation.

Verified sources only. Both official manuals below were fetched/extracted and confirmed on 2026-07-07. The key finding: neither official manual contains a dedicated emergency-procedures chapter for the F-15C, so no procedure could be promoted above `source-located`.

## Verified Sources

| Name | URL | Coverage | Reliability | Confidence |
|---|---|---|---|---|
| DCS F-15C Eagle Flight Manual (Eagle Dynamics / Belsimtek) | https://www.digitalcombatsimulator.com/upload/iblock/1ad/F-15C%20DCS%20Flaming%20Cliffs%20Flight%20Manual%20EN.pdf | Systems, cockpit, aerodynamics (stall + tailslide recovery), normal takeoff/landing, radio & warning callouts (incl. "Hydraulics failure", "Ejecting", "Gear up/down"). No emergency-procedures chapter. | Primary (official) | High for systems/normal ops; the emergency set is simply absent |
| DCS: Flaming Cliffs 3 Flight Manual (Eagle Dynamics) | https://www.digitalcombatsimulator.com/upload/iblock/f6d/DCS_FC3_Flight_Manual_EN.pdf | Multi-aircraft FC3 systems/tactics reference. Cross-checked for an emergency-procedures chapter; none present for the F-15C. | Primary (official) | High that no EP chapter exists |
| DCS: F-15C Eagle Flight Manual (official documentation landing page) | https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-f-15c_flight_manual_en/ | Official download page for the F-15C manual PDF above | Primary (official) | High |

## Checked and Rejected / Not Available

| Name | URL | Why not cited |
|---|---|---|
| Chuck's Guide (index) | https://chucksguides.com/aircraft/dcs/f-15c/ | No F-15C guide exists on Chuck's Guides (FC modules are not covered). Confirmed by fetching the index. |
| kneeboard.live / flightchecklist.app | https://kneeboard.live/ | No F-15C emergency checklist published; only other aircraft (F-14, F-4E, F-15E) are listed. Nothing verifiable to cite. |
| Unverified airstart figures | (web search snippet) | A quoted "~40 s / lose ~1,200 ft at 125 KIAS / not above 20,000 ft MSL" airstart claim could NOT be found in either official manual and is likely from a non-F-15C or unreliable source. Excluded. |

## Blocked / Size-Limited

- The official PDFs (F-15C ~12 MB, FC3 ~16 MB) exceed the direct web-fetch size limit and were downloaded and text-extracted locally. The URLs resolve and are public.

## Conflict Policy

When sources conflict, prefer the official DCS module manual, then current developer statements, then tested DCS behavior, then community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).
