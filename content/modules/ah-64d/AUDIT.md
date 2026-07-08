---
module: ah-64d
title: AH-64D Apache Audit
status: source-located
last_reviewed: 2026-07-08
---

# AH-64D Apache Audit

For DCS/simulation use only. Not for real-world aviation.

## Procedure Matrix

| Procedure | Status | Source basis | Blockers to source-checked |
|---|---|---|---|
| Autorotation | paraphrased | Chuck's AH-64D Guide (Part 10) + ED docs engines; entry/flare technique grounded, NR/airspeed figures community-sourced. | Exact NR band and flare figures need manual locators + DCS test. |
| Engine Failure | paraphrased | ED docs (T700, power-lever LOCKOUT) + Chuck's Guide engines/autorotation. | OEI performance limits need manual locators + DCS test. |
| Fire | paraphrased | ED docs fire detection/suppression (voice warning + lit discharge buttons) + Chuck's Guide. | Agent-discharge count/reserve behavior need locators + DCS test. |
| Hydraulic / SAS Failure | paraphrased | ED docs Primary/Utility architecture and FMC/BUCS dependency. | Exact caution wording and modeled handling need locators + DCS test. |
| Tail Rotor / Control Failure | paraphrased | ED docs BUCS + Chuck's Guide control systems; tail-rotor-loss technique is general. | BUCS/tail-rotor modeled behavior varies in reports; needs locators + DCS test. |

## Source Coverage

- Chuck's Guide - DCS AH-64D: verified page; secondary; covers autorotation, engines, control systems.
- DCS AH-64D official documentation (ED HTML mirror, man-sim): verified; primary mirror; fire/hydraulics/BUCS/power-lever behavior.

## Known Conflicts

- Community reports differ on modeled tail-rotor-loss and BUCS behavior; treated as sim-use pending DCS testing.

## Required Before source-checked

1. Exact section/page locators from the ED AH-64D manual and Chuck's guide for each checklist row.
2. In-sim testing of autorotation figures, LOCKOUT handling, fire discharge, and hydraulic degradation.
3. Contributor review of NR/airspeed targets against current module behavior.
