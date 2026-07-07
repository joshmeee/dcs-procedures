---
module: all
title: Authoring Model
status: draft
---

# Authoring Model

This repository should be a standardized emergency knowledge system, not a loose pile of checklists.

## Standard Procedure Sections

Every procedure should use:

1. Quick Checklist
2. Recognition Cues
3. Decision Points
4. DCS Notes
5. Sources
6. Conflicts / Open Questions
7. Procedure Cards
8. Review Log

## Optional Detail Blocks

Add these when useful:

- Symptoms
- Confirmation cues
- Follow-up actions
- Landing or abort
- Communications
- Cockpit map
- Controls
- Time estimate
- Practice drill

## Time Buckets

These are repository training conventions, not manufacturer-certified time limits.

| Time bucket | Meaning | Typical content |
|---|---|---|
| Memory item | Must begin immediately | fire handle, throttle cutoff, collective reduction, manual reversion |
| Immediate | Begin within seconds | restart setup, backup mode selection, emergency extension |
| Short | Work after stabilization | divert setup, field selection, fuel balancing, emergency landing prep |
| Managed | Deliberate cleanup | secondary systems, post-landing shutdown, debrief |

## Airframe Family Logic

| Family | Emergency logic | Emphasis |
|---|---|---|
| Full-fidelity jets | Preserve controllability, isolate failed system, restart if useful, recover degraded | switch names, caution logic, backup modes, gear/brake procedures |
| Helicopters | Preserve rotor energy first | autorotation, governor/throttle, tail rotor, hydraulic feel |
| Warbirds | Preserve engine and manage heat/energy | RPM/MP discipline, radiator/cooling, forced landing |
| Flaming Cliffs | Manage flight path with fewer cockpit interactions | modeled behavior, keybinds, simplified abnormal flow |

## Shared Communications Format

Use this baseline when a procedure needs an emergency call:

```text
MAYDAY / CALLSIGN / AIRCRAFT / NATURE OF EMERGENCY / POSITION / ALTITUDE / SOULS / FUEL / INTENTIONS
```

Example:

```text
MAYDAY, Hawg 1-1, A-10C, left engine fire, 15 miles west of Batumi, 7,000 feet, one soul, 3.2 fuel, straight-in runway 13.
```

## Visual Standard

Use one or more:

- Flow map
- Decision tree
- State map
- Cockpit-control locator
- Carrier/pattern map
- Timeline

Diagrams should be SVG when possible so they remain readable in GitHub, PDF, kneeboard export, and web rendering.

