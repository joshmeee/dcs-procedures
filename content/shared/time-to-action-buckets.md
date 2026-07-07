---
module: shared
title: Time-to-Action Buckets
status: source-located
last_reviewed: 2026-07-07
---

# Time-to-Action Buckets

For DCS/simulation use only. Not for real-world aviation.

![Time buckets](./images/time-buckets.svg)

| Bucket | Meaning | Use |
|---|---|---|
| Memory item | Must happen before reading. | Rotor RPM, fly aircraft, eject when unrecoverable. |
| Immediate | Do as soon as control allows. | Fire handle, throttle off, jettison, declare. |
| Short | Do with seconds to a minute available. | Diagnose, restart, configure. |
| Managed | Do once stabilized. | Recovery planning, checklist cleanup, comms. |
