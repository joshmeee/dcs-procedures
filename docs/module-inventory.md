---
module: all
title: DCS Module Inventory
status: draft
---

# DCS Module Inventory

This inventory is based on the external research handoff in `C:\Users\jelbe\Downloads\emergproc.md`, normalized for this repository.

## Scope

Include:

- Flyable fixed-wing aircraft
- Flyable helicopters
- Free base aircraft: Su-25T and TF-51D
- Flaming Cliffs aircraft
- Combined Arms as the only player-drivable ground-force module
- Supercarrier as a naval-procedure overlay for carrier aircraft

Exclude:

- Maps
- Campaigns
- Liveries
- Navigation-only add-ons unless they materially affect emergency handling
- Static asset/tech packs

## Tier 1

| Module | Category | Why first |
|---|---|---|
| F/A-18C Hornet | modern jet | High public interest, carrier ops, engine/fire/hydraulic/stores/recovery complexity |
| F-16C Viper | modern jet | High public interest, dense engine/electrical/hydraulic/flight-control abnormal set |
| F-14 Tomcat | modern jet | High public interest, crew coordination, carrier ops, analog systems |
| A-10C II Tank Killer | modern jet | Strong official documentation, engine/fire/hydraulic/manual-reversion value |
| AH-64D Apache | helicopter | High public interest, crewed attack helicopter, systems-heavy emergency logic |
| UH-1H Huey | helicopter | Strong autorotation/governor/hydraulic training value |
| Mi-24P Hind | helicopter | Helicopter emergency breadth and community interest |
| Black Shark 3 | helicopter | Systems-heavy single-seat attack helicopter |
| F-4E Phantom II | cold war jet | High value analog jet, crew coordination, strong developer manual ecosystem |
| F-15E Strike Eagle | modern jet | Two-seat systems-heavy jet with broad abnormal-procedure value |

## Tier 2

| Module | Category | Notes |
|---|---|---|
| JF-17 Thunder | modern jet | Strong modern systems; manual/source path needs tracking |
| Mirage F1 | cold war jet | Analog systems, multiple variants |
| M-2000C | modern jet | Strong community coverage |
| AV-8B Night Attack V/STOL | modern jet | STOVL-specific emergencies |
| F-5E / F-5E Remastered | cold war jet | Simple but valuable emergency baseline |
| AJS-37 Viggen | cold war jet | Unique systems, high navigation/engine workload |
| C-130J | transport | Transport/utility emergency branch |
| MiG-29A / MiG-29 family | FC / modern jet | FC and full-fidelity family coverage |
| Mi-8MTV2 | helicopter | Transport helicopter emergency branch |
| CH-47F | helicopter | Heavy-lift/crew/transport branch |
| OH-58D Kiowa Warrior | helicopter | Scout helicopter emergency branch |
| P-51D Mustang | warbird | Engine management, cooling, forced landing |
| P-47D Thunderbolt | warbird | Engine management, damage tolerance, forced landing |
| F4U-1D Corsair | warbird | Carrier warbird and engine-management branch |

## Tier 3 / Later

| Module | Category |
|---|---|
| MB-339 | trainer |
| C-101 Aviojet | trainer |
| L-39 Albatros | trainer |
| Yak-52 | trainer |
| Christen Eagle II | trainer / aerobatic |
| MiG-21bis | cold war jet |
| MiG-19P | cold war jet |
| MiG-15bis | cold war jet |
| F-86F Sabre | cold war jet |
| SA342 Gazelle | helicopter |
| Mosquito FB VI | warbird |
| Spitfire LF Mk IX | warbird |
| Bf 109 K-4 | warbird |
| Fw 190 A-8 | warbird |
| Fw 190 D-9 | warbird |
| I-16 | warbird |
| TF-51D | base aircraft |
| Su-25T | base aircraft |
| Combined Arms | ground |

## Overlays

These are not standalone flyable aircraft, but they affect emergency, recovery, or kneeboard procedures enough to track separately.

| Module | Applies to |
|---|---|
| Supercarrier | Carrier aircraft, carrier recovery, deck, marshal, LSO, and emergency communications overlays |

## Flaming Cliffs / FC Family

Keep FC procedures shorter and more flight-path focused because clickable cockpit systems are reduced.

| Module | Notes |
|---|---|
| F-15C FC | Priority FC aircraft |
| A-10A FC | Simpler A-10 family emergency set |
| Su-27 FC | Family-level Russian fighter procedures |
| J-11 FC | Su-27 family variant |
| Su-33 FC | Carrier-capable FC branch |
| Su-25 FC | Attack aircraft branch |
| MiG-29 / MiG-29S FC | Russian fighter branch |
| F-5E FC | FC2024 branch |
| F-86F FC | FC2024 branch |
| MiG-15bis FC | FC2024 branch |
