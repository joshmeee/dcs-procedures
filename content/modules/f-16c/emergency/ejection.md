---
module: f-16c
title: Ejection
category: Emergency
status: paraphrased
severity: critical
source_level: cross-check
last_reviewed: 2026-07-07
reviewers: ["Research"]
---

# Ejection

> For DCS/simulation use only. Not for real-world aviation.

The F-16C uses an ACES II ejection seat, which the sources describe as zero-zero capable (usable at zero airspeed and zero altitude). Once the aircraft is unrecoverable, ejecting promptly is the priority; delay costs the most in a low, uncontrolled state.

## Quick Checklist

| Step | Action | Source |
|---:|---|---|
| 1 | Commit to ejection and pull the ejection handle. | FLIGHT Checklist, F-16C Emergency — Ejection |
| 2 | Rely on the ACES II seat's zero-zero capability if you are low or slow. | FLIGHT Checklist, F-16C Emergency — Ejection |
| 3 | If time permits, orient the aircraft into the wind and toward a survivable area. | FLIGHT Checklist, F-16C Emergency — Ejection |
| 4 | If time permits, squawk 7700 and make a MAYDAY call before ejecting. | FLIGHT Checklist, F-16C Emergency — Ejection |
| 5 | If uncontrolled below the source-cited gate (about 6,000 ft AGL), eject immediately rather than troubleshooting. | FLIGHT Checklist, F-16C Emergency — Ejection |

## Recognition Cues

- Loss of control that is not recovering, or a fire/failure with no viable recovery.
- Rapidly decreasing altitude with the aircraft unresponsive.
- Any condition where continued recovery attempts would put you below a safe ejection envelope.

## Decision Points

- Recoverable versus unrecoverable — decide before you run out of altitude.
- Time available for comms/orientation versus immediate pull.
- Altitude/attitude within the seat envelope now, or degrading fast.

## DCS Notes

- The DCS F-16C models the ACES II seat and a bindable ejection command (typically pulled/triggered multiple times); confirm the current build's ejection keybind and any handle-pull count.
- "Zero-zero" and the cited altitude gates describe intended real/sim behavior; treat exact numbers as source claims, not tested values.

## Sources

| Source | Locator | Use | Status |
|---|---|---|---|
| FLIGHT Checklist — F-16C Viper Emergency | flightchecklist.app/dcs/f-16c-viper/emergency — "Ejection" | Ejection sequence, ACES II zero-zero note, and altitude gate. | paraphrased |
| Chuck's Guide — DCS F-16CM Viper | chucksguides.com/aircraft/dcs/f-16cm/ — ejection / cockpit sections | ACES II context and DCS controls. | paraphrased |
| DCS: F-16C Viper Early Access Manual (Eagle Dynamics) | digitalcombatsimulator.com/en/downloads/documentation/dcs-viper_early_access_manual_en/ | Official module context (page verified; ejection section not read directly). | paraphrased |

## Conflicts / Open Questions

- The 6,000 ft AGL immediate-eject gate and zero-zero framing come from the FLIGHT Checklist page and were not confirmed against the official ED manual or in-sim testing.
- The other F-16C emergency pages cite differing eject-altitude context (e.g. a 2,000 ft AGL minimum on the engine-fire page); reconcile the intended gates before export.

## Procedure Cards

These are compact execution cards, not study flashcards.

| Trigger | Card | Source | Status |
|---|---|---|---|
| Unrecoverable aircraft | Pull the ejection handle; ACES II is zero-zero capable; do not delay if low. | FLIGHT Checklist — Ejection | paraphrased |
| Time permits before ejecting | Point into the wind; squawk 7700; MAYDAY; then eject. | FLIGHT Checklist — Ejection | paraphrased |

## Review Log

| Date | Reviewer | Change | Status |
|---|---|---|---|
| 2026-07-07 | Research | Rewrote from starter to checklist-first; paraphrased from verified FLIGHT Checklist and Chuck's Guide. | paraphrased |
