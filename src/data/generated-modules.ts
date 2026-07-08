import { moduleSchema } from "../lib/types";

const generatedModuleInputs = [
  {
    "id": "a-10a-fc",
    "name": "A-10A FC",
    "shortName": "A-10A FC",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-a-10c-same-airframe",
        "title": "Chuck's Guide - DCS A-10C (same airframe)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "a-10a-fc-ejection",
        "module": "a-10a-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "A-10A FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "a-10a-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10a-fc-engine-fire-or-failure",
        "module": "a-10a-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for an engine fire or failure on the twin-engine A-10A. This is the Flight Combat (FC3) module, so systems are simplified and most steps are flown with keybinds rather than a clickable cockpit.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "a-10a-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Maintain control and airspeed; trim out the asymmetric thrust as you settle on the good engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected engine from the fire/engine indication and retard that throttle to off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Set up a straight-in single-engine recovery; the A-10 accelerates slowly on one engine, so stay ahead of the jet.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If control or the fire cannot be managed, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire indication, or an engine winding down with asymmetric yaw.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Reduced climb/acceleration on the remaining engine.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire/failure",
            "back": "Control and trim; affected throttle off; jettison if needed; straight-in single-engine landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Uncontrollable / fire persists",
            "back": "Eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10a-fc-flight-control-damage",
        "module": "a-10a-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "A-10A FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "a-10a-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10a-fc-landing-gear-emergency",
        "module": "a-10a-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "A-10A FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "a-10a-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "a-10c-ii",
    "name": "A-10C II Tank Killer",
    "shortName": "A-10C II Tank",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-a-10c",
        "title": "Chuck's Guide - DCS A-10C",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-a-10c-ii-tank-killer-flight-manual-ed-official",
        "title": "DCS A-10C II Tank Killer Flight Manual (ED, official)",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "a-10c-ii-engine-fire",
        "module": "a-10c-ii",
        "title": "Engine Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "A-10C II Tank Killer Engine Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-checked",
        "tags": [
          "a-10c-ii",
          "engine",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Maintain aircraft control and climb/turn only if needed for terrain or threats.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected engine by fire light, temperature, and power indications.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Affected throttle - OFF.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Affected engine fire handle - PULL.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Fire agent - DISCHARGE for affected side.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If fire persists, use remaining agent as available and prepare to eject if control or fire containment is lost.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Establish single-engine recovery, jettison as required, declare emergency, recover to nearest suitable runway.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "note",
            "text": "Engine fire light and master warning/caution indications.",
            "verification": "source-checked"
          },
          {
            "level": "note",
            "text": "Rising ITT, loss of thrust, smoke, or visible flame.",
            "verification": "source-checked"
          }
        ],
        "flashcards": [
          {
            "front": "Confirm affected side?",
            "back": "Throttle OFF, fire handle PULL, agent DISCHARGE on affected engine.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "Fire out?",
            "back": "Set up single-engine landing, jettison if required, declare emergency.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "Fire persists?",
            "back": "If fire or controllability remains doubtful, eject.",
            "verification": "source-checked",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10c-ii-hydraulic-failure",
        "module": "a-10c-ii",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for loss of one or both A-10C II hydraulic systems.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "a-10c-ii",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and identify which system is affected from the hydraulic pressure gauges and cautions.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single system lost: flight controls remain powered by the other system; expect some services on the failed side to be gone.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Protect what remains: reduce aggressive maneuvering and plan for degraded braking/gear/flaps depending on the failed side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Plan the landing early: use emergency brake (accumulator) for braking and auxiliary gear extension if the failed system drives them.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Both systems lost: the flight controls revert to Manual Reversion (MRFCS) - see Manual Reversion.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure gauge low/zero on the affected system and a hydraulic caution.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of a service tied to that system (nosewheel steering, speed brakes, flaps, anti-skid, or normal gear).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "One hydraulic system lost",
            "back": "Fly on the other system; plan for lost brakes/gear/flaps on the failed side; emergency brake and AUX gear as needed.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Both systems lost",
            "back": "Manual reversion: fly smooth, long straight-in, no go-around.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10c-ii-landing-gear-emergency",
        "module": "a-10c-ii",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "serious",
        "summary": "Compact simulator checklist for a landing-gear extension malfunction (no three-down-and-locked) in the A-10C II.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "a-10c-ii",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Move the gear handle DOWN and check for three green (down-and-locked) indications.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "No three green: press the signal/indicator lights test to confirm the lamps are working.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Check left hydraulic system pressure, which normally powers gear extension.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If gear is still not down and locked, use the auxiliary/emergency gear extension (AUX LG EXT) to let the gear free-fall and lock.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Keep speed at or below the gear-extension limit while working the problem.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Confirm indications, then plan the landing; for a partial/unsafe gear, plan the softest touchdown and roll-out you can.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear handle down without three green, a red gear-unsafe indication, or a handle warning light.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "A wheel that shows unsafe/in-transit while others show locked.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "No three green",
            "back": "Test signal lights; check left hydraulic pressure; recheck handle DOWN.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Still unsafe",
            "back": "Use AUX LG EXT to free-fall and lock the gear; stay below gear-limit speed.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10c-ii-manual-reversion",
        "module": "a-10c-ii",
        "title": "Manual Reversion",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for flying and landing the A-10C II in Manual Reversion Flight Control System (MRFCS) after loss of both hydraulic systems.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "a-10c-ii",
          "manual",
          "reversion"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Recognize manual reversion: with both hydraulic systems lost, pitch and roll are driven mechanically through cables, so controls feel heavy and sluggish.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Fly smoothly and lead every input; the jet responds slowly, especially in roll.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison stores and flares to lighten the aircraft and reduce control loads.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Extend the landing gear normally, or use the auxiliary/emergency gear extension (AUX LG EXT) if normal extension is unavailable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Use the emergency brake (accumulator) for braking, since normal anti-skid braking may be gone.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Fly a long, straight-in approach at a shallow 1.5-2 degree path with a low sink rate; roll out on final early because roll response is slow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Cross the fence wings-level; keep it stable and avoid a go-around, which is marginal in manual reversion.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Total hydraulic loss (both systems) with heavy, laggy pitch and roll.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Controls still move but with large stick displacement and slow aircraft response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Both hydraulics lost",
            "back": "Fly smooth and lead inputs; jettison stores; gear down (or AUX LG EXT); emergency brake ready.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Manual-reversion approach",
            "back": "Long straight-in, shallow 1.5-2 deg, roll out early, wings-level, no go-around.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "a-10c-ii-single-engine-landing",
        "module": "a-10c-ii",
        "title": "Single Engine Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for recovering and landing the twin-engine A-10C II after loss of one TF34 engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "a-10c-ii",
          "single",
          "engine",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Maintain control and airspeed; trim out the asymmetric thrust as you settle on the good engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm the failed engine and, if it is shut down/secured, verify the good engine's parameters are normal.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison heavy or asymmetric stores if performance or controllability requires it.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Plan a straight-in, wings-level approach; the A-10 is single-engine capable but slow to accelerate, so stay ahead of the jet.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Configure gear and flaps on a stabilized final; avoid a low, late single-engine go-around, especially when heavy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Declare the emergency and recover to the nearest suitable runway.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One engine spooled down or secured with asymmetric yaw needing trim.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Reduced climb/acceleration performance on the remaining engine.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine recovery",
            "back": "Control and trim; confirm good engine; jettison if needed; stabilized straight-in.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Single-engine final",
            "back": "Configure early; no late go-around when heavy; land straight-in.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "ah-64d",
    "name": "AH-64D Apache",
    "shortName": "AH-64D Apache",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-ah-64d",
        "title": "Chuck's Guide - DCS AH-64D",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-ah-64d-official-documentation-ed-html-mirror",
        "title": "DCS AH-64D official documentation (ED, HTML mirror)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "ah-64d-autorotation",
        "module": "ah-64d",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for entering and completing an autorotation in the AH-64D after a total loss of powered lift (dual engine failure, drive-train loss, or complete power loss).",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ah-64d",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective without delay to keep rotor RPM (NR) inside the autorotative band.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Trade altitude for airspeed and settle around 70-80 KIAS for the descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Move both power levers toward idle/off if the engines are failed or on fire; do not chase a restart low to the ground.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing area into wind and steer toward it with cyclic; hold heading with pedals.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Begin the flare at roughly 100 ft to bleed airspeed and reduce sink rate.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Level the aircraft and cushion touchdown with the last of the collective; land with minimal forward speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of both engines or drive train: rapid NR decay, ENGINE OUT indications, yaw change, and sinking.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rotor RPM (NR) drifting below the normal governed range on the rotor gauge.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Both engines lost",
            "back": "Collective down now; 70-80 KIAS; steer to a landing spot; flare ~100 ft; cushion and land straight.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "One engine lost",
            "back": "Do not enter autorotation; manage power/weight and land as a single-engine emergency.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ah-64d-engine-failure",
        "module": "ah-64d",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for single- or dual-engine failure in the twin-engine AH-64D.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ah-64d",
          "engine",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Maintain rotor RPM: if NR decays, lower the collective to reduce demand on the good engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the failed engine from ENGINE OUT indication, NP/NR split, and torque loss.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Single engine failed: reduce total power demand and continue on the remaining engine (OEI) at a lower performance ceiling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fault is a governing/limit problem (not fire), the power lever LOCKOUT position lets the pilot control that engine's RPM manually.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Both engines failed: enter autorotation immediately (see Autorotation).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land as soon as practical; on OEI plan a running/low-hover landing rather than an out-of-ground-effect hover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "ENGINE OUT audio/warning and a drop in torque on the affected engine.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "NR sagging under collective load when only one engine is producing power.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "One engine out",
            "back": "Collective as needed for NR; confirm failed engine; fly OEI; plan a running landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Governing fault",
            "back": "Consider power lever LOCKOUT, then set a mid position and control RPM manually.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Both engines out",
            "back": "Autorotate now.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ah-64d-fire",
        "module": "ah-64d",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for an engine or APU compartment fire in the AH-64D.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ah-64d",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Confirm the fire location from the voice warning and the illuminated fire warning/discharge indication.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce/secure the affected engine or APU as required for the fire location.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Press the indicated fire-suppression discharge button to release agent into the affected compartment.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Verify the fire indication clears; a reserve discharge may be available if it persists.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the fire persists or the aircraft becomes hard to control, land immediately (running or autorotative landing as conditions allow).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Voice warning announcing the fire location (engine 1/2 or APU) plus a fire warning light.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning lights indicate which discharge button to press.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Fire warning",
            "back": "Confirm location by voice/lights; secure affected engine/APU; press the lit discharge button.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire persists",
            "back": "Land immediately; running or autorotative landing as control allows.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ah-64d-hydraulic-or-sas-failure",
        "module": "ah-64d",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for a hydraulic system loss or degraded stability augmentation (SAS/FMC) in the AH-64D.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ah-64d",
          "hydraulic",
          "sas",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first; expect heavier, less-damped control response as augmentation drops out.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify which system failed: Primary (flight-control power via the FMC) or Utility (secondary/other services).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Primary lost: the aircraft can still be flown on the Utility system, but without FMC stability, hold modes, or BUCS.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Reduce aggressive inputs and slow to a stable, controllable airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Avoid tasks that need the lost services (e.g. rotor brake, turret, stores) and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution/warning and a change in control feel or damping.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of hold modes, attitude hold, or stabilator response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Primary hydraulics lost",
            "back": "Fly on Utility; expect no SAS/hold/BUCS; small smooth inputs; slow down; land soon.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Utility hydraulics lost",
            "back": "Flight controls remain via Primary; avoid rotor brake/turret/stores tasks; land as practical.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ah-64d-tail-rotor-or-control-failure",
        "module": "ah-64d",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for loss of tail-rotor authority or a jammed/severed flight-control path in the AH-64D.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ah-64d",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; use airspeed to keep the fuselage aligned instead of relying on pedal authority.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Loss of tail-rotor thrust: reduce power/torque to cut the yaw you can no longer counter.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Establish forward airspeed so the vertical stabilizer helps hold heading.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Control jam or severance: BUCS provides emergency fly-by-wire; either crew station can take BUCS control depending on the jam location.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Plan a running (roll-on) landing with minimal power changes rather than a hover, to limit uncontrolled yaw.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncommanded yaw, spinning, or pedals with no effect (tail-rotor thrust loss).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "A control axis that will not move or responds abnormally (jam/severance).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Tail-rotor thrust lost",
            "back": "Reduce power to cut yaw; add forward airspeed for weathervane stability; roll-on landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Control jam/severance",
            "back": "Use BUCS emergency control; transfer to the working station if needed; land as soon as practical.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "ajs-37",
    "name": "AJS-37 Viggen",
    "shortName": "AJS-37 Viggen",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-ajs-37-viggen",
        "title": "Chuck's Guide - DCS AJS-37 Viggen",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ajs-37-viggen-official-manual-heatblur-leatherneck",
        "title": "AJS-37 Viggen official manual (Heatblur/Leatherneck)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ajs-37-operator-checklist",
        "title": "AJS-37 Operator Checklist",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "hoggit-wiki-ajs-37",
        "title": "Hoggit wiki - AJS-37",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "ajs-37-air-restart",
        "module": "ajs-37",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for restarting the AJS-37 Viggen's RM8 engine in flight after a flameout.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ajs-37",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and trade altitude for a controlled glide; set the throttle to ground idle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Descend into the relight envelope (below roughly 12 km).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Press and hold the engine restart (ATERSTART) button for about 2 seconds.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "When below roughly 9 km, set the fuel regulator (BRANSLEREGULATOR) to MANUAL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If there is no RPM or EGT rise within about 20 seconds, use the normal engine start switch (ON) as for a ground start.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the engine will not relight, eject while you still have altitude and control.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM and EGT winding down toward zero after a flameout or compressor stall.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust, generator/hydraulic warnings as the engine spools down.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout",
            "back": "Idle throttle; descend below ~12 km; ATERSTART ~2 s; below ~9 km fuel regulator MANUAL.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "No relight",
            "back": "Try the normal engine start switch; if still dead, eject with altitude in hand.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ajs-37-ejection",
        "module": "ajs-37",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "AJS-37 Viggen Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ajs-37",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "ajs-37-engine-fire-or-failure",
        "module": "ajs-37",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for an engine fire, flameout, or compressor stall on the AJS-37 Viggen's single RM8 engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ajs-37",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and establish a controlled glide/attitude; a single-engine loss means energy is now your fuel.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Compressor stall/surge: reduce the throttle smoothly and lower the AoA to let the engine recover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Fire indication: reduce the throttle and, if the fire persists, shut the engine down rather than nurse it.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Flameout without fire: attempt an air restart within the relight envelope (see Air Restart).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the engine cannot be recovered, set up a forced landing if a field is reachable, otherwise eject with altitude in hand.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning, or RPM/EGT abnormality with thrust loss.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Compressor stall/surge: banging, EGT spikes, and thrust fluctuation, often after abrupt throttle or high AoA.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Compressor stall",
            "back": "Ease throttle; reduce AoA; let RPM/EGT recover.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire",
            "back": "Throttle back; if it persists, shut down; recover or eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout",
            "back": "Attempt air restart in the envelope; else forced landing or eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "ajs-37-hydraulic-failure",
        "module": "ajs-37",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AJS-37 Viggen Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ajs-37",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "ajs-37-landing-gear-emergency",
        "module": "ajs-37",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AJS-37 Viggen Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ajs-37",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "av-8b",
    "name": "AV-8B Night Attack V/STOL",
    "shortName": "AV-8B Night Attack",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-av-8b",
        "title": "Chuck's Guide - DCS AV-8B",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-av-8b-guide-full-pdf",
        "title": "Chuck's AV-8B Guide (full PDF)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "razbam-av-8b-pocket-guide-steam",
        "title": "RAZBAM AV-8B pocket guide (Steam)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "av-8b-air-restart",
        "module": "av-8b",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for relighting the AV-8B's single Pegasus engine in flight after a flameout.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "av-8b",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and set up a controlled glide; with one engine, energy management is critical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Position the throttle for a restart and initiate the engine start (airstart) sequence used for a normal start.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Select normal or manual fuel control appropriate to the airstart envelope.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Watch JPT closely during light-off; it must stay within limits (do not exceed the 545 C limit).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If manual fuel is used, the pilot must keep the engine within limits since the automatic limiters are overridden.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the engine will not relight, eject while you still have altitude and control.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM and JPT decaying to zero after a flameout.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust with hydraulic/electrical warnings as the engine spools down.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout",
            "back": "Glide; set throttle; run the engine start/airstart; pick fuel control for the envelope.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Restarting",
            "back": "Keep JPT under 545 C; on manual fuel the pilot holds the limits; advance power slowly.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "No relight",
            "back": "Eject with altitude in hand.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "av-8b-ejection",
        "module": "av-8b",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "AV-8B Night Attack V/STOL Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "av-8b",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "av-8b-engine-fire-or-failure",
        "module": "av-8b",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for an engine fire, overtemperature, or failure on the AV-8B's single Pegasus engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "av-8b",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; with a single engine any power loss is immediately a recovery-or-eject problem.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Overtemperature (OT warning / JPT high): reduce the throttle to bring JPT back within the 545 C limit.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Fire warning: reduce power and, if the fire persists, shut the engine down rather than nurse it.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Flameout without fire: attempt an air restart within the envelope (see Air Restart).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the engine cannot be recovered, decide early between a landing/vertical recovery if reachable and ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "FIRE warning indication, or JPT/RPM abnormality with thrust loss.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "OT (overtemperature) warning meaning the JPT limit has been exceeded.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overtemp (OT)",
            "back": "Reduce throttle to bring JPT under 545 C.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire",
            "back": "Power back; if it persists, shut down; recover or eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout",
            "back": "Attempt airstart in the envelope; else eject with altitude in hand.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "av-8b-hydraulic-failure",
        "module": "av-8b",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AV-8B Night Attack V/STOL Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "av-8b",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "av-8b-vstol-abnormal",
        "module": "av-8b",
        "title": "V/STOL Abnormal",
        "category": "Emergency",
        "severity": "normal",
        "summary": "AV-8B Night Attack V/STOL V/STOL Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "av-8b",
          "v",
          "stol",
          "abnormal"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "bf-109-k-4",
    "name": "Bf 109 K-4",
    "shortName": "Bf 109 K-4",
    "sources": [
      {
        "id": "dcs-bf-109-k-4-flight-manual-ed-official",
        "title": "DCS Bf 109 K-4 Flight Manual (ED, official)",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-bf-109-k-4",
        "title": "Chuck's Guide - DCS Bf 109 K-4",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "bf-109-k-4-cooling-management",
        "module": "bf-109-k-4",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "serious",
        "summary": "Compact simulator checklist for keeping the DB 605 liquid-cooled engine within limits in the Bf 109 K-4, and reacting before overheat becomes power loss.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "bf-109-k-4",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Watch coolant and oil temperatures against their gauge limits, especially in climbs and sustained high power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If temperatures rise, take the radiator flaps off AUTO and open them manually for more cooling airflow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Reduce throttle/RPM to lower heat load if temperatures keep climbing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Limit continuous full-power and MW-50 use; both add heat and are time-limited.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Lower the nose or increase speed to raise cooling airflow when temperatures are marginal.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant/oil temperature needles approaching or past their marked limits.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Reduced power, roughness, or rising temperatures during a prolonged climb or dogfight.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Temps climbing",
            "back": "Radiators to MANUAL and open; reduce power; increase airspeed/lower nose.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Cooling damaged",
            "back": "Expect seizure; reduce power and set up a forced landing/glide.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "bf-109-k-4-engine-failure-forced-landing",
        "module": "bf-109-k-4",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for a dead or failing engine and a forced landing on land in the Bf 109 K-4.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "bf-109-k-4",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Trim for the best glide speed and hold it; energy management is everything with no power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Turn toward the nearest suitable field, ideally into wind and reasonably flat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If an engine problem might be recoverable and you have altitude, attempt a restart; otherwise commit to the landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "For a flat field, plan a gear-up belly landing to avoid nosing over on the narrow undercarriage.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Late on the approach, secure fuel and ignition to reduce fire risk.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Tighten harness, keep the wings level, and flare to touch down at the lowest safe speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine seized, windmilling, or producing no usable power.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rapid coolant loss/overheat preceding a seizure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine dead",
            "back": "Best glide; pick a field into wind; restart only if altitude allows.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Committed to land",
            "back": "Gear up for a belly landing off-airfield; fuel/ignition off; harness tight; flare slow and wings-level.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "bf-109-k-4-engine-overheat-and-power-loss",
        "module": "bf-109-k-4",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for an overheating or power-losing DB 605 in the Bf 109 K-4 before it becomes a seizure and forced landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "bf-109-k-4",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce throttle and RPM to cut the heat load immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Open the radiator flaps fully (manual) and increase airspeed / lower the nose for more cooling airflow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Turn MW-50 off; it adds heat and is only for short high-power bursts.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Check for a cooling-system leak (steam/temperature runaway) that manual radiators cannot fix.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If temperature will not stabilize or power keeps falling, start planning a forced landing/glide (see Engine Failure Forced Landing).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant/oil temperature past limits with falling or surging power.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rough running, dropping RPM, or a manifold-pressure/power decrease at a fixed throttle.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overheat + power loss",
            "back": "Throttle/RPM down; radiators open; MW-50 off; add airspeed; watch for a leak.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Temperature runaway",
            "back": "Treat as impending seizure; set up a forced landing/glide now.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "bf-109-k-4-spin-recovery",
        "module": "bf-109-k-4",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for recognizing and recovering from a stall/spin in the Bf 109 K-4, which departs readily under high wing loading, torque, and abrupt inputs.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "bf-109-k-4",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Throttle to idle and turn MW-50 off to remove the engine's spin-driving torque.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Center the ailerons (neutral).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Apply full rudder opposite the direction of rotation/yaw.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Move the stick forward to break the stall (relax back pressure).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "When rotation stops, neutralize the rudder and ease out of the dive without re-stalling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sudden wing drop and autorotation, often from a hard/uncoordinated pull or torque-induced departure at low speed.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rapid heading change with the nose low and buffet.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Spin entry",
            "back": "Throttle idle, MW-50 off; ailerons neutral; full opposite rudder; stick forward.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Rotation stops",
            "back": "Neutralize rudder; unload; recover from the dive gently.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "black-shark-3",
    "name": "Black Shark 3",
    "shortName": "Black Shark 3",
    "sources": [
      {
        "id": "flight-checklist-ka-50-black-shark-emergency",
        "title": "FLIGHT Checklist - Ka-50 Black Shark Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-ka-50-black-shark",
        "title": "Chuck's Guide - DCS Ka-50 Black Shark",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-ka-50-iii-comprehensive-checklist-user-file-3343390",
        "title": "ED Ka-50 III Comprehensive Checklist (user file 3343390)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-ka-50-kneeboard-checklists-user-file-3317323",
        "title": "ED Ka-50 Kneeboard Checklists (user file 3317323)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "black-shark-3-autorotation",
        "module": "black-shark-3",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a Ka-50 autorotation following loss of power to both engines.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "black-shark-3",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective fully and immediately to preserve rotor RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish and hold the autorotation glide speed (roughly 120-140 km/h per the sim checklist).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Close the throttles / engine controls once committed to the autorotation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Begin the flare / pitch-back at roughly 50-75 m to trade speed for rotor energy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Level the aircraft and apply collective at roughly 5-10 m to cushion touchdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Coaxial rotor: no anti-torque pedal correction is required through the maneuver.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of drive to the main rotor: rotor RPM decay, yaw/torque cues absent (coaxial), sink developing.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Both engine parameters rolling back or dead; caution/warning state consistent with dual power loss.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Both engines lost",
            "back": "Collective full down; hold ~120-140 km/h; throttles off; flare ~50-75 m; cushion with collective ~5-10 m; no pedal correction.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "front": "RPM decaying",
            "back": "Lower collective further to restore rotor RPM before the flare.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          }
        ]
      },
      {
        "id": "black-shark-3-engine-failure",
        "module": "black-shark-3",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a Ka-50 engine failure, covering single-engine loss and the transition to autorotation if both engines fail.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "black-shark-3",
          "engine",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify and confirm the failed engine from engine instruments and warnings.",
            "verification": "section locator",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engines & Ancillary Systems"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If one engine remains, reduce collective demand to what the good engine can sustain and preserve rotor RPM.",
            "verification": "paraphrased (systems-grounded)",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engines & Ancillary Systems"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Fly the aircraft on the remaining engine; the coaxial design needs no anti-torque correction for the asymmetry.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ka-50 Emergency"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If both engines fail, lower the collective fully and enter autorotation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Choose the nearest suitable landing area and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ka-50 Emergency"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One engine rolling back or dead: asymmetric engine parameters, caution/warning indication, reduced available power.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rotor RPM sagging under load if remaining power is insufficient for the current collective demand.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "One engine failed",
            "back": "Confirm affected engine; reduce collective to sustainable power; fly on remaining engine; land as soon as practical.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engines section"
              }
            ]
          },
          {
            "front": "Both engines failed",
            "back": "Collective full down; autorotate (see Autorotation card).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure - Autorotation"
              }
            ]
          }
        ]
      },
      {
        "id": "black-shark-3-fire",
        "module": "black-shark-3",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a suspected or confirmed engine fire on the Ka-50.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "black-shark-3",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Move the affected engine throttle to OFF / shutoff.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Shut off fuel to the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Activate the fire-suppression / extinguisher system for the affected side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm the fire is out; if flames persist, prepare for ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Recover on the remaining engine and land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning/indication for a specific engine, possibly with abnormal engine parameters.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Visible flame, smoke, or rising temperature associated with the affected engine bay.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected throttle OFF; fuel OFF (affected); fire suppression DISCHARGE; confirm out; if flames persist prepare ejection; land on remaining engine.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "front": "Fire persists",
            "back": "Treat as critical; continue single-engine recovery or transition to ejection if control is lost.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ka-50 Emergency"
              }
            ]
          }
        ]
      },
      {
        "id": "black-shark-3-hydraulic-failure",
        "module": "black-shark-3",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "Provide a compact simulator checklist for a Ka-50 hydraulic system failure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "black-shark-3",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check hydraulic pressure on both systems (HYD 1 and HYD 2) and identify the failed system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Expect reduced control authority on single-system operation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Avoid aggressive or abrupt control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Plan and fly a straight-in landing approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land as soon as practical for inspection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution/warning, low pressure indication on a hydraulic gauge, or degraded/stiffer control response.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of one hydraulic system reduces control authority; both systems failed is a critical handling case.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic failure",
            "back": "Check HYD 1 / HYD 2; identify failed system; expect reduced authority; avoid abrupt inputs; fly straight-in; land as soon as practical.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ]
      },
      {
        "id": "black-shark-3-rotor-or-control-damage",
        "module": "black-shark-3",
        "title": "Rotor / Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for rotor/drive stress (overtorque/overspeed) and degraded flight-control cases on the Ka-50. The closest modeled, source-backed procedure is the overtorque/overspeed response; battle damage to rotor/control surfaces is otherwise a handling-and-land-immediately problem.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "black-shark-3",
          "rotor",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce collective immediately to lower torque.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce throttle/engine setting as needed to bring parameters back into limits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Verify engine parameters return within limits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm rotor RPM settles in the normal band (roughly 95-100%).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land promptly for inspection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Torque or rotor-RPM exceedance indication; abnormal vibration or noise.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded or asymmetric control response after damage; uncommanded pitch/roll tendencies.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overtorque / overspeed",
            "back": "Reduce collective; reduce throttle; verify parameters in limits; confirm rotor RPM ~95-100%; land promptly.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Overspeed"
              }
            ]
          },
          {
            "front": "Rotor/control damage",
            "back": "Minimize collective and speed; keep it controllable; land immediately; eject if control is lost.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ka-50 Emergency"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c-101",
    "name": "C-101 Aviojet",
    "shortName": "C-101 Aviojet",
    "sources": [
      {
        "id": "aviodev-dcs-c-101eb-flight-manual-official",
        "title": "AvioDev DCS C-101EB Flight Manual (official)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "steam-manual-entry-redirect-to-cdn-pdf-above",
        "title": "Steam manual entry (redirect to CDN PDF above)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-c-101cc",
        "title": "Chuck's Guide - DCS C-101CC",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-emergency-procedures-for-c-101eb-c-101cc-user-file-3307058",
        "title": "ED \"Emergency Procedures for C-101EB / C-101CC\" (user file 3307058)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "c-101-air-restart",
        "module": "c-101",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a C-101 in-flight engine restart after a flameout, with the glide/flame-out-landing fallback if the relight fails.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-101",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set the power lever to IDLE, then to the START position for the relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.7, p.103"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Select IGNITION.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.7, p.103"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Allow at least 10 seconds between airstart attempts (lets accumulated fuel drain).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 6, Airstart Cycles, p.109"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If no relight, fly best-glide speed (clean config), roughly 2 NM per 1000 ft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.9, p.103"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Set up a flame-out landing using the flame-out approach speeds, or eject if unable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.12, p.105"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine flameout: RPM/ITT rollback, thrust loss, associated warnings.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Confirm the engine is not damaged before attempting a restart (a damaged engine is a no-restart case; see Engine Fire / Failure).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "In-flight restart",
            "back": "Power lever IDLE then START; IGNITION; wait >=10 s between attempts.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.7, p.103"
              }
            ]
          },
          {
            "front": "Restart fails",
            "back": "Clean config; best glide (~2 NM/1000 ft); flame-out landing per speed table, or eject.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.9 / 5.12"
              }
            ]
          }
        ]
      },
      {
        "id": "c-101-ejection",
        "module": "c-101",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for ejecting from the C-101, grounded in the AvioDev developer manual, including the out-of-control \"eject immediately\" case.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-101",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Adopt the correct ejection posture (upright, back and head against the seat).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.4, p.102"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pull the ejection seat firing handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.4, p.102"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Out of control with no altitude to recover: eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.8, p.103"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncontrollable fire, loss of control with insufficient altitude to recover, or unrecoverable engine/airframe damage.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Out-of-control recovery may cost roughly 800-1500 ft; below that margin, ejection is the action.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Ejection",
            "back": "Adopt correct posture; pull ejection seat firing handle; rear occupant head below canopy breakers.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.4, p.102"
              }
            ]
          },
          {
            "front": "Out of control",
            "back": "If no altitude to recover, eject immediately; otherwise neutralize stick/rudder and power lever IDLE.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.8, p.103"
              }
            ]
          }
        ]
      },
      {
        "id": "c-101-engine-fire-or-failure",
        "module": "c-101",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a C-101 engine fire in flight and for a damaged/failed engine, grounded in the AvioDev developer manual.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-101",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Engine fire in flight: close the power lever (retard toward IDLE, then STOP/CLOSE).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.5, p.102"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Close the fuel shutoff valve.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.5, p.102"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the fire continues, eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.5, p.102"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Engine damaged (no fire): set the power lever to IDLE and do not attempt a restart.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.6, p.103"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If flameout follows and no relight, set up for a flame-out landing or eject per altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.12, p.105"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Master FUEGO (FIRE) warning and red FIRE light in the warning panel; abnormal engine indications.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine damage: abnormal noise/vibration, rising ITT, falling oil pressure, or thrust loss.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire in flight",
            "back": "Power lever CLOSE/STOP; fuel shutoff CLOSE; if fire continues EJECT immediately.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.5, p.102"
              }
            ]
          },
          {
            "front": "Engine damaged in flight",
            "back": "Power lever IDLE; do NOT attempt restart; set up flame-out landing or eject.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.6, p.103"
              }
            ]
          },
          {
            "front": "Fire/failure on takeoff",
            "back": "Reject: power lever IDLE + emergency brakes. Continue: power lever MAX.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.3, p.102"
              }
            ]
          }
        ]
      },
      {
        "id": "c-101-landing-gear-emergency",
        "module": "c-101",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "high",
        "summary": "Provide a compact simulator checklist for a C-101 emergency landing-gear extension, including the hydraulic-failure case, grounded in the AvioDev developer manual.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-101",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce airspeed below 150 KIAS.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.10, p.104"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Open the landing-gear (TREN) circuit breaker.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.10, p.104"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the emergency gear extension handle (pneumatic extension).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.10, p.104"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If from hydraulic failure: plan a flapless approach and do not fly below the flame-out landing speeds.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.11, p.105"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "On landing with hydraulic failure, use the emergency braking system (equal pressure both wheels; no differential braking).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.13, p.106"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to indicate down/locked on normal extension, or PRES. HDR. (HYD PRES) red warning below 2000 psi.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "On hydraulic loss: flaps and speed brake inoperative, gear cannot be retracted, normal braking and anti-skid lost.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Emergency gear extension",
            "back": "Airspeed below 150 KIAS; open TREN gear CB; pull emergency gear extension handle.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.10, p.104"
              }
            ]
          },
          {
            "front": "Gear via hydraulic failure",
            "back": "Emergency pneumatic extension; flapless approach; keep at/above flame-out speeds; emergency braking on landing (no differential).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AvioDev Manual 5.11 / 5.13"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c-130j",
    "name": "C-130J",
    "shortName": "C-130J",
    "sources": [
      {
        "id": "flight-checklist-c-130j-emergency",
        "title": "FLIGHT Checklist - C-130J Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-c-130j-startup-normal",
        "title": "FLIGHT Checklist - C-130J (startup/normal)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "c-130j-mod-tactical-checklist-user-file-3314846",
        "title": "C-130J Mod Tactical Checklist (user file 3314846)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-forums-dcs-c-130j",
        "title": "ED Forums - DCS: C-130J",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "c-130j-cargo-or-crew-emergency",
        "module": "c-130j",
        "title": "Cargo / Crew Emergency",
        "category": "Emergency",
        "severity": "high",
        "summary": "Provide a compact simulator checklist for cargo/crew emergencies on the C-130J, focused on the cabin cases with a source-backed sequence: loss of pressurization (emergency descent) and preparing the crew/cargo for an emergency landing or evacuation.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-130j",
          "cargo",
          "crew",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Don oxygen masks (crew).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Declare MAYDAY on guard.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Throttles to idle and initiate a descent toward 10,000 ft at maximum safe airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Set the seat-belt sign and notify ATC.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Check whether pressurization can be recovered once level.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If landing/evacuation is required: brief crew and passengers, jettison cargo if time allows, and evacuate via the nearest exits after landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Cabin pressurization warning or rapid cabin-altitude climb.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Smoke/fumes, shifting or unsecured cargo, or a crew/passenger situation requiring an immediate descent or landing.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Pressurization loss",
            "back": "Oxygen masks ON; MAYDAY on guard; idle + emergency descent to ~10,000 ft at max safe speed; seat-belt sign; notify ATC; check for recovery.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Emergency Descent (Pressurization Loss)"
              }
            ]
          },
          {
            "front": "Prepare crew/cargo",
            "back": "Brief crew/pax; jettison cargo if time allows; evacuate via nearest exits after landing.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          }
        ]
      },
      {
        "id": "c-130j-engine-fire-or-failure",
        "module": "c-130j",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a C-130J in-flight engine fire or engine failure. The C-130J flies on its remaining engines; the priority is to secure the affected engine and continue.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-130j",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Retard the affected engine throttle to idle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Close the affected engine fuel cutoff.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "For fire: pull the affected engine fire handle and discharge extinguisher agent 1; if the fire persists, wait ~30 s and discharge agent 2.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "For failure without fire: feather the affected propeller.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Trim rudder for the asymmetry and add power on the remaining engines.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Turn off bleed air from the affected engine (fire case).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Confirm the fire is out; declare the emergency and land at the nearest suitable airfield.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire warning/indication, abnormal engine parameters, or visible flame/smoke on one nacelle.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine rollback or flameout: loss of thrust and yaw toward the failed side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected throttle idle; fuel cutoff; fire handle PULL; agent 1 DISCHARGE; if persists wait ~30 s, agent 2; bleed air OFF; confirm out; land nearest.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "front": "Engine failure (no fire)",
            "back": "Affected throttle idle; fuel cutoff; propeller FEATHER; rudder trim; add power remaining engines; land as soon as practical.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          }
        ]
      },
      {
        "id": "c-130j-engine-out-landing",
        "module": "c-130j",
        "title": "Engine Out Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for landing the C-130J after engine loss, including the forced-landing / off-field case when a runway is not reachable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-130j",
          "engine",
          "out",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Declare MAYDAY with position and intentions.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Brief crew and passengers for the landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison cargo if time and situation allow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Configure gear for the surface: deploy for land, retract for water.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Deploy full flaps for the approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Approach at no less than Vref + 10 kt.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Shut down engines at touchdown, then evacuate via the nearest exits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One or more engines failed with the remaining engines unable to sustain level flight or reach a runway.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Descent that cannot be arrested; committing to a forced landing or ditching.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Forced landing / ditching",
            "back": "MAYDAY + position; brief crew/pax; jettison cargo if time; gear per surface; full flaps; approach Vref+10; engines off at touchdown; evacuate.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ditching / Forced Landing"
              }
            ]
          }
        ]
      },
      {
        "id": "c-130j-hydraulic-failure",
        "module": "c-130j",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "Provide a compact simulator checklist for a C-130J hydraulic system failure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "c-130j",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the failed hydraulic system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Activate the alternate/backup hydraulic system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Plan for alternate landing-gear extension.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Switch braking to the auxiliary/alternate system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Anticipate higher control forces and avoid abrupt inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Plan to use the full runway and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution/warning or low-pressure indication on a hydraulic system.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Heavier control forces or slower control/utility response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic failure",
            "back": "Identify failed system; activate alternate system; plan alternate gear extension; auxiliary brakes; expect higher control forces; full runway; land soon.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic System Failure"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ch-47f",
    "name": "CH-47F",
    "shortName": "CH-47F",
    "sources": [
      {
        "id": "flight-checklist-ch-47f-chinook-emergency",
        "title": "FLIGHT Checklist - CH-47F Chinook Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-ch-47f-early-access-guide-official",
        "title": "ED CH-47F Early Access Guide (official)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-ch-47f-simple-checklists-user-file-3346420",
        "title": "ED CH-47F Simple Checklists (user file 3346420)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-ch-47f-quick-checklist-v1-0-user-file-3339940",
        "title": "ED CH-47F Quick Checklist v1.0 (user file 3339940)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "ch-47f-engine-failure-autorotation",
        "module": "ch-47f",
        "title": "Engine Failure / Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a CH-47F engine failure: fly on the remaining engine for a single failure, or autorotate the tandem-rotor aircraft if both engines fail.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ch-47f",
          "engine",
          "failure",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Single engine failure: adjust thrust (collective) to maintain Nr.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Single Engine Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish single-engine best airspeed and monitor the remaining engine's torque.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Single Engine Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Identify and confirm the failed engine; move its ENG COND lever to GND, then STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Single Engine Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Land as soon as practical on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Single Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Dual engine failure: lower thrust (collective) immediately and establish autorotation airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure (Autorotation)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Keep Nr (rotor RPM) in the green through the descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure (Autorotation)"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Flare at the appropriate altitude, apply thrust to cushion, touch down level with aft gear first, then ENG COND levers STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure (Autorotation)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One engine rolling back or failing: engine-parameter split, torque shift to the good engine, caution/warning.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Both engines failed: rotor RPM (Nr) decay and developing sink with no thrust response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single engine failure",
            "back": "Thrust to hold Nr; single-engine best speed; monitor good engine; failed ENG COND lever GND then STOP; land as soon as practical.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Single Engine Failure"
              }
            ]
          },
          {
            "front": "Dual engine failure",
            "back": "Thrust DOWN immediately; autorotation speed; keep Nr green; flare; cushion with thrust; level, aft gear first; ENG COND levers STOP.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Failure (Autorotation)"
              }
            ]
          }
        ]
      },
      {
        "id": "ch-47f-fire",
        "module": "ch-47f",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a CH-47F engine fire.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ch-47f",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Move the affected engine ENG COND lever to STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pull the affected engine FIRE PULL handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Discharge the fire extinguisher.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm the fire is out.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Brief crew/passengers for a possible evacuation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire warning/indication with abnormal engine parameters.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Visible flame, smoke, or rising temperature associated with an engine.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected ENG COND lever STOP; FIRE PULL handle PULL; extinguisher DISCHARGE; confirm out; land as soon as possible; brief for evacuation.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          }
        ]
      },
      {
        "id": "ch-47f-hydraulic-or-sas-failure",
        "module": "ch-47f",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "Provide a compact simulator checklist for a CH-47F hydraulic failure and the associated flight-control/AFCS-SAS degradation.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ch-47f",
          "hydraulic",
          "sas",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the affected hydraulic system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Verify PTU backup pressurization.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Check flight-control response.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Monitor AFCS/SAS status.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Reduce airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution/warning or low-pressure indication on a flight-control hydraulic system.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded or heavier control response; AFCS/SAS dropping offline or degrading.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic / SAS failure",
            "back": "Identify system; verify PTU backup; check control response; monitor AFCS/SAS; reduce airspeed; land as soon as practical.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ]
      },
      {
        "id": "ch-47f-tail-rotor-or-control-failure",
        "module": "ch-47f",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for drive-system stress (overtorque) and control-failure handling on the CH-47F, plus a forced landing when the aircraft cannot reach a prepared site.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "ch-47f",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Overtorque: reduce thrust (collective) to lower torque.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Drive System"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm torque is below 100%.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Drive System"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Monitor transmission oil; note any abnormal noise or vibration.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Drive System"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Land as soon as possible and record the exceedance.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Drive System"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If a prepared site is unreachable: establish and hold airspeed/Nr, select a landing area into wind, transmit MAYDAY, plan the approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Brief and secure crew/passengers; after touchdown move ENG COND levers to STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Torque exceedance indication; abnormal transmission/drive noise or vibration.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded or unusual control response after damage; developing control difficulty.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overtorque / drive system",
            "back": "Reduce thrust; confirm torque <100%; monitor transmission oil; note noise/vibration; land as soon as possible; record exceedance.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Overtorque / Drive System"
              }
            ]
          },
          {
            "front": "Forced landing",
            "back": "Hold airspeed/Nr; pick area into wind; MAYDAY; plan approach; brief/secure crew; ENG COND levers STOP after touchdown.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "christen-eagle-ii",
    "name": "Christen Eagle II",
    "shortName": "Christen Eagle II",
    "sources": [
      {
        "id": "dcs-christen-eagle-ii-product-page-ed",
        "title": "DCS: Christen Eagle II product page (ED)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-christen-eagle-ii-on-steam-appid-1024703",
        "title": "DCS: Christen Eagle II on Steam (AppID 1024703)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-forums-the-manual-christen-eagle-ii",
        "title": "ED Forums - \"The manual\" (Christen Eagle II)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "airgoons-christen-eagle-ii-wiki",
        "title": "Airgoons - Christen Eagle II wiki",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "christen-eagle-ii-engine-fire-or-failure",
        "module": "christen-eagle-ii",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Christen Eagle II Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "christen-eagle-ii",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "christen-eagle-ii-forced-landing",
        "module": "christen-eagle-ii",
        "title": "Forced Landing",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Christen Eagle II Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "christen-eagle-ii",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "christen-eagle-ii-smoke-system-abnormal",
        "module": "christen-eagle-ii",
        "title": "Smoke System Abnormal",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Christen Eagle II Smoke System Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "christen-eagle-ii",
          "smoke",
          "system",
          "abnormal"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "christen-eagle-ii-spin-recovery",
        "module": "christen-eagle-ii",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Christen Eagle II Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "christen-eagle-ii",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "combined-arms",
    "name": "Combined Arms",
    "shortName": "Combined Arms",
    "sources": [
      {
        "id": "dcs-combined-arms-user-manual-eagle-dynamics",
        "title": "DCS: Combined Arms User Manual (Eagle Dynamics)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-combined-arms-product-page-ed",
        "title": "DCS: Combined Arms product page (ED)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "combined-arms-airgoons-wiki",
        "title": "Combined Arms - Airgoons wiki",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "combined-arms-crew-survival-and-rtb",
        "module": "combined-arms",
        "title": "Crew Survival and RTB",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Combined Arms Crew Survival and RTB checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "combined-arms",
          "crew",
          "survival",
          "and",
          "rtb"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Stop exposing the vehicle to the threat.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Use smoke, terrain, and reverse movement to break line of sight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Report disabled state and coordinate recovery or crew survival.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "combined-arms-vehicle-disabled",
        "module": "combined-arms",
        "title": "Vehicle Disabled",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Combined Arms Vehicle Disabled checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "combined-arms",
          "vehicle",
          "disabled"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Stop exposing the vehicle to the threat.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Use smoke, terrain, and reverse movement to break line of sight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Report disabled state and coordinate recovery or crew survival.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "f-14",
    "name": "F-14 Tomcat",
    "shortName": "F-14 Tomcat",
    "sources": [
      {
        "id": "heatblur-f-14-manual-emergency-procedures-engine-air-start",
        "title": "Heatblur F-14 Manual - Emergency Procedures (Engine Air-start)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-14-manual-gear-ground-handling",
        "title": "Heatblur F-14 Manual - Gear & Ground Handling",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-14-manual-community-mirror-in-flight-emergencies",
        "title": "Heatblur F-14 Manual (community mirror) - In-Flight Emergencies",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-14-carrier-recovery-abnormal",
        "module": "f-14",
        "title": "Carrier Recovery Abnormal",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-14 Tomcat Carrier Recovery Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-14",
          "carrier",
          "recovery",
          "abnormal"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly a stabilized, gentle approach and hold a safe single-engine speed (about 300 KIAS / 0.6 Mach until configured).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, In-Flight Emergencies, \"Single Engine Failure\""
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If a system needed for recovery is lost, extend the gear with the nitrogen one-shot emergency system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, emergency extension"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the arresting hook will not lower on hydraulics/electrics, lower it mechanically (pull and rotate the handle 90 degrees counter-clockwise).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, arresting hook"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Expect limited braking from backup accumulators (about 13-14 wheel-brake applications) if you take it to a runway divert instead of a trap.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, brakes"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Decide early between trap, bolter/divert, or ejection based on control state, fuel, and hook/gear status.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, In-Flight Emergencies"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One engine secured/failed, hydraulic loss, or an arresting hook that will not lower normally on approach.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded control or braking authority that changes the safe approach speed and go-around plan.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Degraded recovery",
            "back": "Stabilized gentle approach at safe single-engine speed; nitrogen gear if needed; mechanical hook if hook won't lower; decide trap vs divert vs eject early.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Hook won't lower",
            "back": "Pull the hook handle out and rotate 90 degrees counter-clockwise for mechanical release.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-14-compressor-stall",
        "module": "f-14",
        "title": "Compressor Stall",
        "category": "Emergency",
        "severity": "warning",
        "summary": "F-14 Tomcat Compressor Stall checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-14",
          "compressor",
          "stall"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce the affected throttle to IDLE.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Compressor Stall\""
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the stall does not clear, take the affected generator OFF and the throttle OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Compressor Stall\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm the inlet ramps on the affected side are fully retracted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Compressor Stall\""
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Hold the ignition button pressed and return the throttle to IDLE to relight/stabilize.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Compressor Stall\""
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Monitor RPM, EGT, oil pressure, and fuel flow, then restore the generator once stable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Compressor Stall\""
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Audible bangs/surging, RPM/EGT fluctuation, or thrust hesitation on one engine (Heatblur mirror, In-Flight Emergencies, \"Compressor Stall\").",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Often triggered by rapid throttle movement, high AoA, or disturbed inlet flow.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Compressor stall",
            "back": "Affected throttle IDLE; if uncleared gen OFF, throttle OFF, ramps retracted, hold ignition, throttle IDLE, monitor, gen ON.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Will not clear",
            "back": "Treat as engine failure; use air-start method by state or single-engine recovery.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-14-crew-coordination-emergency",
        "module": "f-14",
        "title": "Crew Coordination Emergency",
        "category": "Emergency",
        "severity": "warning",
        "summary": "F-14 Tomcat Crew Coordination Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-14",
          "crew",
          "coordination",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed; the pilot keeps the jet controllable while the RIO backs up systems and lookout.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Announce the emergency clearly (what, which engine/side, intentions) so both crew work the same problem.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Split tasks: one crewmember works the checklist, the other flies and watches for terrain/traffic/fire spread.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Agree on the abort/eject decision and who commands it before the situation forces it.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Confusion over who is flying vs working the problem, duplicated or missed actions, or an unspoken assumption about ejection intent.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      },
      {
        "id": "f-14-engine-fire-or-failure",
        "module": "f-14",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-14 Tomcat Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-14",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the jet first: keep it controllable and hold at least 300 KIAS / 0.6 Mach on the good engine for single-engine handling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, In-Flight Emergencies, \"Single Engine Failure\""
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "For a fire/overheat, retard the affected throttle toward IDLE and evaluate the indication.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Engine Fire/Overheat\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the fire indication persists, secure the affected engine: generator OFF, throttle OFF, engine master switch OFF on that side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Engine Fire/Overheat\""
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Extend the air-refuel probe switch as directed and avoid turning into the dead/bad engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Engine Fire/Overheat\""
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Do not attempt to restart the engine that was on fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Engine Fire/Overheat\" (caution)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "For a failure without fire, attempt an air-start by the appropriate method (see Decision Points and the air-start card).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Emergency Procedures, Engine Air-start"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If fire persists or control is lost, eject; if it clears, fly a single-engine recovery and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur mirror, \"Engine Fire/Overheat\"; \"Single Engine Failure\""
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire or overheat warning indication that persists, trailing vapor/smoke, or a visually confirmed fire (Heatblur mirror, In-Flight Emergencies, \"Engine Fire/Overheat\").",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust, abnormal RPM/EGT, or asymmetric yaw pointing at the affected side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected throttle IDLE; if fire persists gen/throttle/master OFF that side; probe EXTEND; no restart of the burning engine; eject if fire persists, else single-engine land.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Single-engine failure",
            "back": "Hold 300 KIAS / 0.6 Mach; air-start if no fire; land expeditiously.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual-engine failure",
            "back": "~215 KIAS glide, ~6 NM per 5,000 ft AGL; attempt air-start; eject if unsuccessful.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-14-hydraulic-failure",
        "module": "f-14",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-14 Tomcat Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-14",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and reduce to a controllable speed; plan a gentle, low-workload approach without abrupt maneuvers.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify which system is lost (Flight vs Combined) and expect the associated controls/services to degrade.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "For gear, use the emergency extension: the nitrogen bottle provides a one-shot blow-down of the landing gear.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, emergency extension"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Expect braking from the backup accumulators: roughly 13-14 wheel-brake applications, or about 3 parking-brake applications, are available.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, brakes"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If arresting-hook hydraulics/electrics are lost, drop the hook mechanically (pull the handle out and rotate it 90 degrees counter-clockwise).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling, arresting hook"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land as soon as practical and minimize configuration changes late in the approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur, Gear & Ground Handling"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure indications low/zero, degraded or sluggish control response, or gear/flap/hook that will not operate normally.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss tends to follow engine failure/damage, since the pumps are engine-driven (Heatblur, Gear & Ground Handling).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic loss",
            "back": "Slow down; fly a gentle pattern; ID lost system; nitrogen one-shot gear; ~13-14 accumulator brake apps; mechanical hook if needed; land ASAP.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Gear won't extend",
            "back": "Use nitrogen blow-down (one-shot) via the gear handle emergency path.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "f-15c-fc",
    "name": "F-15C FC",
    "shortName": "F-15C FC",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-4",
        "title": "Source 4",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-5",
        "title": "Source 5",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-6",
        "title": "Source 6",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-7",
        "title": "Source 7",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-8",
        "title": "Source 8",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-15c-fc-ejection",
        "module": "f-15c-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15C FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15c-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is uncontrollable or unrecoverable, commit to ejecting while you still have altitude/airspeed margin.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Wings level and nose near or above the horizon if attitude allows.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Initiate ejection with the DCS eject command (pressed three times).",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Flight controls unresponsive or the aircraft departing beyond recovery.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Fire or damage that cannot be contained with the simplified FC systems.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "Control lost / unrecoverable",
            "back": "Wings level if possible; press the DCS eject command three times.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15c-fc-engine-fire-or-failure",
        "module": "f-15c-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15C FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15c-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first; on an asymmetry, use rudder to hold heading.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Retard or shut the affected engine if fire/failure is identified.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison stores if you cannot hold airspeed/altitude single-engine.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to the nearest suitable field, or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Thrust asymmetry, RPM/temperature rollback, or fire on one engine.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "The F-15 is historically noted as difficult to fly on a single engine because both engines sit close together; expect a strong yaw/roll couple. (DCS F-15C Flight Manual, history section)",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire/failure",
            "back": "Fly first; rudder for asymmetry; shut affected engine; stores as needed; recover or eject.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15c-fc-flight-control-damage",
        "module": "f-15c-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15C FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15c-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Stall: move the stick forward to break the stall; stop unwanted roll/yaw with opposite rudder.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Tailslide: initially hold controls neutral; apply ~1-2 inches aft stick to minimize unload.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Keep lateral stick and rudder neutral until airspeed rebuilds; ailerons/rudder are ineffective at very low speed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "At roughly 70-100 KCAS, use rudder to damp yaw and lateral oscillations; add lateral stick as speed increases.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Action",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "---",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Reduce speed and load; find the gentlest attitude the aircraft will still hold.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "If the aircraft will not hold controlled flight, eject.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Uncommanded roll/yaw/pitch or a control input that no longer produces the expected response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Radio/warning callout \"Hydraulics failure\" indicates the flight control system hydraulics are not functional. (DCS F-15C Flight Manual, radio/warning messages)",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "Stall",
            "back": "Stick forward to unstall; opposite rudder to stop roll/yaw.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Tailslide",
            "back": "Neutral controls, slight aft stick; rebuild airspeed; rudder to damp at 70-100 KCAS.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Control damage",
            "back": "Slow down, unload, find a holdable attitude; eject if uncontrollable.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15c-fc-landing-gear-emergency",
        "module": "f-15c-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "high",
        "summary": "F-15C FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15c-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Slow to a safe gear-extension speed before selecting gear down.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Select gear down and check for a down-and-locked indication.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If indications are abnormal, keep the field in reach and manage the approach conservatively.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "For a landing with suspect gear, plan a shallow touchdown and use aerodynamic braking.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Gear position indicator not showing down-and-locked after selecting gear down.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "\"Gear up\" / \"Gear down\" advisory callouts on approach in the FC model. (DCS F-15C Flight Manual, radio/warning messages)",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "Unsafe gear indication",
            "back": "Slow down; reselect gear down; if still unsafe, manage a conservative approach and land shallow with aero braking.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "f-15e",
    "name": "F-15E Strike Eagle",
    "shortName": "F-15E Strike Eagle",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-4",
        "title": "Source 4",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-5",
        "title": "Source 5",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-6",
        "title": "Source 6",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-7",
        "title": "Source 7",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-8",
        "title": "Source 8",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-15e-air-restart",
        "module": "f-15e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15E Strike Eagle Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-15e",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the jet: set a glide/relight attitude and trade altitude for airspeed as needed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish a relight airspeed (about 250 kt) to drive useful windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Bring the affected throttle to IDLE to attempt a relight once conditions allow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If windmill relight fails, use the JFS to assist the engine start.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the JFS will not start, retry the JFS handle, check accumulator/JFS pressure, and consider a cross-bleed start from a running engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If no relight by a safe floor (roughly 10,000 ft on a dual flameout), abandon the aircraft; squawk 7700 and declare MAYDAY.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One or both engines spooling down; falling RPM/FTIT, dropping hydraulic and electrical indications.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust, sink rate increasing, and (dual flameout) rapid loss of normal electrics/hydraulics.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, relight",
            "back": "Fly it; ~250 kt for windmill RPM; affected throttle IDLE to relight; JFS-assist if windmill fails.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "JFS no-start",
            "back": "Retry JFS handle; check accumulator pressure; try cross-bleed from a running engine.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual flameout, no relight",
            "back": "By ~10,000 ft with no relight: squawk 7700, MAYDAY, abandon aircraft.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15e-electrical-failure",
        "module": "f-15e",
        "title": "Electrical Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "F-15E Strike Eagle Electrical Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15e",
          "electrical",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Generator caution(s), electrical bus/warning annunciations, or loss of powered displays/subsystems.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Symptoms consistent with a degraded bus: dropped avionics, lighting, or fuel-pump indications.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      },
      {
        "id": "f-15e-engine-fire-or-failure",
        "module": "f-15e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15E Strike Eagle Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-15e",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the jet first: keep control, trade for a safe airspeed, and identify the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Bring the affected-side throttle to OFF / cutoff.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set that engine's master control to OFF to cut fuel and bleed air.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Watch the fire warning; if it stays on after shutdown, work the fire-handle / extinguisher path for that side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Keep a safe single-engine speed (roughly 200 kt or above) and stay ready to abandon if the fire will not go out.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Recover as a single-engine emergency and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning indication for the affected side, plus possible caution/warning annunciations.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Abnormal engine instruments: falling/erratic RPM, rising or off-scale FTIT/temperature, low oil or nozzle anomalies.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine fire",
            "back": "Identify side; affected throttle OFF; engine master OFF; if fire warning persists, fire pushbutton/extinguisher that side; hold ~200+ kt; land ASAP.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire will not clear",
            "back": "Treat as critical; continue single-engine recovery or move to ejection criteria if control is lost.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15e-hydraulic-failure",
        "module": "f-15e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15E Strike Eagle Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-15e",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check hydraulic pressures across the systems and identify which is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "With a single system failed, reduce maneuvering and avoid high-rate/high-g inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Monitor CAS status for degradation as pressure is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "On a dual/major failure, take CAS off and fly manual reversion.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Limit airspeed (about 250 kt max) to keep control response manageable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Fly a straight-in approach and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution/warning and low or zero pressure on one or more systems.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sluggish or degraded flight-control response; CAS caution/annunciation.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single hydraulic failure",
            "back": "Identify failed system; reduce maneuvering; watch CAS; keep ~250 kt; plan straight-in.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual / major hydraulic failure",
            "back": "CAS off; fly manual reversion; limit airspeed; straight-in, land ASAP; expect gear/brake impact.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-15e-landing-gear-or-brake-abnormal",
        "module": "f-15e",
        "title": "Landing Gear / Brake Abnormal",
        "category": "Emergency",
        "severity": "high",
        "summary": "F-15E Strike Eagle Landing Gear / Brake Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15e",
          "landing",
          "gear",
          "brake",
          "abnormal"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Gear handle disagrees with position lights; an UNSAFE indication after gear command.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Nose/left/right light fails to show down-and-locked, or a gear caution/warning.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "f-16c",
    "name": "F-16C Viper",
    "shortName": "F-16C Viper",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-4",
        "title": "Source 4",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-5",
        "title": "Source 5",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-6",
        "title": "Source 6",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-7",
        "title": "Source 7",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-8",
        "title": "Source 8",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-16c-air-restart",
        "module": "f-16c",
        "title": "Air Restart (Engine Relight)",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Air Restart (Engine Relight) checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-16c",
          "air",
          "restart",
          "engine",
          "relight"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Trade altitude for airspeed and hold a glide near the source-cited relight speed (about 250 KIAS) before attempting a relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "For a windmilling relight, keep speed up so the engine keeps spinning, then bring the throttle back through OFF and forward to IDLE.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the engine will not spool on airflow alone, start the JFS to drive the engine, then advance the throttle to IDLE.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Watch RPM and FTIT for a successful light-off; the cited target is RPM rising above roughly 55%.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Confirm the EPU is providing emergency power (AUTO) while the engine is out.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If there is no relight by the source-cited altitude gate (about 10,000 ft), transition to a flameout landing or ejection decision.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM and FTIT rolling back, loss of thrust, and associated warnings/cautions.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "EPU running indications as emergency power picks up electrical/hydraulic loads.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, engine out",
            "back": "Glide ~250 KIAS; windmill or JFS start; throttle OFF then IDLE; watch RPM >~55% / FTIT; EPU AUTO.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "No relight by ~10,000 ft",
            "back": "Commit to flameout landing or ejection decision; do not keep trying below the gate.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-16c-ejection",
        "module": "f-16c",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-16c",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Commit to ejection and pull the ejection handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Rely on the ACES II seat's zero-zero capability if you are low or slow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If time permits, orient the aircraft into the wind and toward a survivable area.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time permits, squawk 7700 and make a MAYDAY call before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below the source-cited gate (about 6,000 ft AGL), eject immediately rather than troubleshooting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control that is not recovering, or a fire/failure with no viable recovery.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rapidly decreasing altitude with the aircraft unresponsive.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Unrecoverable aircraft",
            "back": "Pull the ejection handle; ACES II is zero-zero capable; do not delay if low.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Time permits before ejecting",
            "back": "Point into the wind; squawk 7700; MAYDAY; then eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-16c-electrical-failure",
        "module": "f-16c",
        "title": "Electrical Failure (EPU)",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Electrical Failure (EPU) checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-16c",
          "electrical",
          "failure",
          "epu"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Confirm the EPU is on / running (EPU light CHECK ON).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Recognize the EPU runs on hydrazine with a limited duration (source-cited about 10 minutes max).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Do not shut the EPU down in flight while it is carrying emergency loads.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Land immediately at the nearest suitable runway.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "After landing, notify ground crew because hydrazine is a hazmat concern.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Electrical warnings/cautions; loss of main and/or standby generator.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "EPU / GEN or EPU PMG indications; EPU running.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Electrical loss / EPU running",
            "back": "Confirm EPU ON; do not shut it off in flight; land immediately (hydrazine ~10 min); tell ground crew (hazmat).",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "EPU fails to hold loads",
            "back": "Treat as a worsening emergency; plan nearest-field recovery or ejection per control state.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f-16c-engine-fire-or-failure",
        "module": "f-16c",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-16c",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first: set attitude and airspeed, then work the failure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "For a confirmed fire, bring the throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Shut off the main fuel supply to the engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm the fire indication (fire light) rather than reacting to a single cue.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the aircraft is controllable, only attempt a restart above the source-cited altitude (about 15,000 ft).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If uncontrollable, eject; the cited minimum eject altitude is about 2,000 ft AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire / overheat warning light and abnormal FTIT.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Thrust loss, RPM rollback, or abnormal engine instruments.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Confirmed engine fire",
            "back": "Throttle OFF; main fuel OFF; confirm fire light; if controllable restart only above ~15,000 ft; if not, eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine failure / flameout",
            "back": "Fly the jet; protect airspeed; move to the Air Restart relight path.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-16c-hydraulic-failure",
        "module": "f-16c",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-16c",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check both hydraulic systems (HYD A / HYD B pressures) to identify what is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "On a single-system failure, expect reduced maneuvering and fly conservatively.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Expect automatic Terrain Following / Ground Collision functions to drop out and plan to fly manually.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "With a single-system failure, land as soon as practical (land immediately / nearest suitable).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "On a total dual-hydraulic failure with no flight-control authority, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "HYD A / HYD B (or System 1 / 2) pressure warnings or gauges reading low.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sluggish, degraded, or unresponsive flight-control response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single hydraulic system lost",
            "back": "Identify the failed system; fly conservatively; expect no auto TF/GCAS; land as soon as practical.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual hydraulic failure",
            "back": "No flight-control authority — eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-16c-landing-gear-emergency",
        "module": "f-16c",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-16c",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Gear-unsafe / gear-disagree indications after selecting gear down.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Missing \"three green\" (or module-equivalent) down-and-locked indication.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "f-4e",
    "name": "F-4E Phantom II",
    "shortName": "F-4E Phantom II",
    "sources": [
      {
        "id": "heatblur-f-4e-manual-in-flight-emergencies",
        "title": "Heatblur F-4E Manual - In-Flight Emergencies",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-4e-manual-landing-emergencies",
        "title": "Heatblur F-4E Manual - Landing Emergencies",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-4e-manual-hydraulics",
        "title": "Heatblur F-4E Manual - Hydraulics",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-4e-manual-electrics",
        "title": "Heatblur F-4E Manual - Electrics",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-4e-manual-gear-ground-handling",
        "title": "Heatblur F-4E Manual - Gear & Ground Handling",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "heatblur-f-4e-manual-emergency-systems",
        "title": "Heatblur F-4E Manual - Emergency Systems",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-4e-air-restart",
        "module": "f-4e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-4E Phantom II Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-4e",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Confirm the engine master switch is ON for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Airstart\""
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle OFF, then hold the ignition button depressed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Airstart\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Advance the throttle to IDLE.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Airstart\""
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Monitor RPM, EGT, oil pressure, and fuel flow for a successful light-off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Airstart\""
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Double failure: attempt an airstart on either engine and select the reference system to STANDBY; check fuel and that engine masters are ON.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Double Engine Failure\""
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If no engine restarts, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Double Engine Failure\""
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine rundown, RPM/EGT decay, or a flameout with no fire indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "With both engines out, plan an immediate glide: about 6 NM per 5,000 ft AGL at roughly 215 knots optimal glide (Heatblur F-4E, In-Flight, \"Double Engine Failure\").",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Airstart (single)",
            "back": "Master ON; throttle OFF; hold ignition; throttle IDLE; monitor RPM/EGT/oil/fuel flow.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Double failure",
            "back": "~215 kt glide (~6 NM/5,000 ft); airstart either engine, reference STANDBY, check fuel/masters; eject if none relight.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-4e-drag-chute-or-landing-abnormal",
        "module": "f-4e",
        "title": "Drag Chute / Landing Abnormal",
        "category": "Emergency",
        "severity": "warning",
        "summary": "F-4E Phantom II Drag Chute / Landing Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-4e",
          "drag",
          "chute",
          "landing",
          "abnormal"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly a stabilized 2-3 degree approach; hold the minimum maneuvering speed for your config (about 230 kt flaps up, 200 kt slats/flaps out, 250 kt single-engine).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Landing, emergency pattern"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single-engine landing: reduce gross weight to minimum practical, confirm the good engine inlet ramp fully retracted, turn off non-essential electrical loads, and fly a fully configured 17-unit AoA approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Landing, \"Single-Engine Landing\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Extend the air-refuel switch before landing as directed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Landing"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Deploy the drag chute only at or below 200 KIAS by rotating the front-cockpit handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Gear & Ground Handling, drag chute"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the chute fails, plan on brakes alone - the reserve accumulator gives roughly 10 brake applications, so brake deliberately and consider the departure-end arresting gear if available.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Gear & Ground Handling, drag chute/brakes"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If Utility hydraulics are lost, extend the gear with the compressed-air emergency system before the approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Gear & Ground Handling, emergency extension"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Single-engine, hydraulic, or gear/brake problem changing the safe approach speed and rollout plan.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Drag chute failed to deploy or streamed abnormally.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine landing",
            "back": "Min weight; good-engine ramp retracted; non-essential elec OFF; probe EXTEND; fully configured 17-unit AoA, ~250 kt until slowing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Drag chute",
            "back": "Deploy at/<=200 KIAS via front handle; if it fails, ~10 accumulator brake apps only - brake deliberately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-4e-electrical-failure",
        "module": "f-4e",
        "title": "Electrical Failure",
        "category": "Emergency",
        "severity": "warning",
        "summary": "F-4E Phantom II Electrical Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-4e",
          "electrical",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; confirm the failure from BUS TIE OPEN and from which systems have dropped.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Electrics"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single-generator failure: expect the remaining generator to power the jet through the bus tie; continue with the affected side's equipment lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Electrics, \"Single Generator Failure\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Both generators failed (no GEN OUT light): recognize you are on the battery bus with only critical items powered; plan an immediate recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Electrics, \"Complete Generator Failure\""
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Preserve battery power: shed non-essential electrical loads and get the aircraft configured for landing early.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Electrics (battery bus scope)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Recover as soon as practical; expect degraded instruments/avionics on battery power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Electrics"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "BUS TIE OPEN indication means one generator has dropped and the remaining generator is carrying the whole aircraft (Heatblur F-4E, Electrics, \"Single Generator Failure\").",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Important trap: if both generators fail, no GEN OUT light illuminates - diagnose from lost systems, not a single caption.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single generator",
            "back": "BUS TIE OPEN; remaining generator carries the jet; note lost side equipment; continue conservatively.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual generator",
            "back": "No GEN OUT light; you're on battery bus (critical items only); shed loads; land immediately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-4e-engine-fire-or-failure",
        "module": "f-4e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-4E Phantom II Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-4e",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and hold at least 300 knots minimum with one engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Single Engine Failure\""
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "On a fire/overheat indication, reduce the affected throttle toward IDLE and press the fire test button to confirm.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Engine Fire or Overheat During Flight\""
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the warning persists, secure the affected engine: generator OFF, throttle OFF, engine master switch OFF on that side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Engine Fire or Overheat During Flight\""
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Extend the air-refuel switch and avoid turns toward the bad engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Engine Fire or Overheat During Flight\""
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Do not attempt to restart the bad (fire-affected) engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight (caution)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the fire persists, eject; if it ceases, fly a single-engine landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, In-Flight, \"Engine Fire or Overheat During Flight\""
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire or overheat warning light, trailing vapor, or a confirmed fire (Heatblur F-4E, In-Flight, \"Engine Fire or Overheat During Flight\").",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "The fire/overheat detector can be verified with the fire test button.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire/overheat",
            "back": "Affected throttle IDLE; fire test; if it persists gen/throttle/master OFF that side; probe EXTEND; no restart; hold 300 kt; eject if fire persists else single-engine land.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Single-engine failure",
            "back": "Hold 300 kt minimum; airstart if no fire; land as soon as practical.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-4e-hydraulic-failure",
        "module": "f-4e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-4E Phantom II Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-4e",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and slow to a controllable speed; plan a gentle pattern with no abrupt maneuvers or large power changes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Landing (emergency pattern)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected system from CHK HYD GAGES and control response: PC-1, PC-2, or Utility.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Hydraulics"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Expect the stabilator auxiliary power path to assist longitudinal control if PC-1 falls below about 1,000 psi (equipped jets).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Hydraulics, stabilator aux"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the Utility system is lost, lower the gear with the compressed-air emergency extension (pull the gear handle aft; the rear cockpit EMERG LDG GEAR handle does the same).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Gear & Ground Handling, emergency extension"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Plan for reduced braking; the drag chute uses a reserve accumulator giving roughly 10 brake applications, and must not be deployed above 200 KIAS.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Gear & Ground Handling, drag chute"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land as soon as practical with a stabilized, shallow (2-3 degree) approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Heatblur F-4E, Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "CHK HYD GAGES telelight illuminates when a system drops below about 1,500 psi or a pump fails; it extinguishes above about 1,750 psi (Heatblur F-4E, Hydraulics).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded roll/pitch response, or gear/brakes not operating normally.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic loss",
            "back": "Slow down; ID PC-1/PC-2/Utility via CHK HYD GAGES; smooth inputs; compressed-air gear if Utility lost; drag chute <=200 KIAS (~10 brake apps); shallow stabilized land.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Utility lost",
            "back": "Emergency gear extension via gear handle aft (or rear EMERG LDG GEAR handle).",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "f-5e",
    "name": "F-5E Tiger II",
    "shortName": "F-5E Tiger II",
    "sources": [
      {
        "id": "official-dcs-f-5e-3-flight-manual-eagle-dynamics",
        "title": "Official DCS F-5E-3 Flight Manual (Eagle Dynamics)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-f-5e3-tiger-ii",
        "title": "Chuck's Guide - DCS F-5E3 Tiger II",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f-5e-kneeboard-checklists-dcs-user-files",
        "title": "F-5E Kneeboard Checklists (DCS User Files)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-5e-air-restart",
        "module": "f-5e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Windmill / assisted airstart of a flamed-out F-5E engine when it has not seized and is not on fire.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Confirm you are below 25,000 ft and inside the stable airstart envelope for your altitude/airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Airstart (p.261)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If needed, descend and accelerate to roughly 240-250 KIAS to generate windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.121-122)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set the failed engine throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.123)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Press (and hold) the START button for the failed engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (p.123)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Advance the failed engine throttle from OFF to IDLE (auto-ignition).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Airstart (p.262); Chuck's Guide, Engine Relight (p.123)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Watch for light-off / RPM rise; if idle RPM is not reached within the ignition window, repeat and use the IDLE-to-MIL / AB relight path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Airstart (p.262)"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Once RPM rises and combustion is stable, throttle up gradually.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (p.123)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine flameout with the engine still free to windmill (not seized, no fire, no severe damage).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sufficient airspeed/altitude to drive compressor windmill RPM into the stable airstart envelope.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, engine free",
            "back": "Get into airstart envelope (<25k ft, ~240-250 KIAS); failed throttle OFF; START; throttle OFF->IDLE; watch RPM; throttle up when stable.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.261-262"
              }
            ]
          },
          {
            "front": "Dual flameout",
            "back": "Restart LEFT engine first (drives utility hydraulics).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.121"
              }
            ]
          }
        ]
      },
      {
        "id": "f-5e-ejection",
        "module": "f-5e",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Decision criteria for abandoning the F-5E and use of the ejection seat. The official manual documents ejection primarily as a decision threshold within other emergencies rather than a long switch sequence.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: eject while still within seat envelope rather than pressing a losing recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Emergency Procedures"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirmed engine fire that cannot be controlled: EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Engine Fire (p.259)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Both hydraulic systems failed (flight control impossible): EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time allows, trade for a safe attitude/altitude and wings-level before pulling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Emergency Procedures"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Pull the ejection seat handle (F-5E is fitted with the SIII S-3 seat).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, cockpit (ejection seat)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control or an unrecoverable situation (confirmed fire, both hydraulic systems failed, structural/control loss).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Deteriorating aircraft state where continued recovery is more dangerous than leaving the aircraft.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Unrecoverable / confirmed fire / dual hydraulic loss",
            "back": "Wings-level if time allows; pull ejection handle; do not delay if low or out of control.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.259, p.268"
              }
            ]
          }
        ]
      },
      {
        "id": "f-5e-engine-fire-or-failure",
        "module": "f-5e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact simulator checklist for a fire warning or an engine failure on the twin-engine F-5E Tiger II.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first; maintain control and single-engine airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, In-Flight Engine Failure (p.260)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Fire: set the affected engine throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Engine Fire (p.259); Chuck's Guide, Engine Fire (p.119)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Fire: close the fuel shutoff valve for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Engine Fire (p.259); Chuck's Guide, Engine Fire (p.119)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Failure (no fire): set good engine thrust as required; jettison stores if needed to hold altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Single Engine Failure (p.120)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Identify the dead engine (dead foot / dead engine), verify by moving that throttle to IDLE then OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Single Engine Failure (p.120)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Retract gear and speed brake; balance fuel; hold at least 190 KIAS single-engine (gear/flaps up, no stores).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Single-Engine flight (p.261)"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If failure is not from damage or fire, attempt an airstart (see Air Restart). If fire is confirmed, EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Engine Fire (p.259)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Left or right engine FIRE warning light illuminated (indicates fire in that engine compartment).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Signs of engine failure: RPM rollback, EGT/nozzle anomaly, thrust asymmetry, loss of associated hydraulic/electrical services on the affected side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine FIRE light",
            "back": "Affected throttle OFF; fuel shutoff CLOSED; fly single-engine; if fire confirmed, EJECT.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.259"
              }
            ]
          },
          {
            "front": "Engine failure (no fire)",
            "back": "Good engine as required; stores jettison if needed; identify/verify dead engine; gear/brake up; 190+ KIAS; attempt airstart.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.120; Official Manual p.260-261"
              }
            ]
          }
        ]
      },
      {
        "id": "f-5e-hydraulic-failure",
        "module": "f-5e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Recognize and handle F-5E utility / flight-control hydraulic malfunctions, and know the dual-failure ejection threshold.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; confirm which system is affected (utility vs. flight control) and whether it is low pressure, high pressure, or overheat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single flight-control-hydraulic failure: control is still possible because both utility and flight-control systems power the control surfaces. Continue and recover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "High pressure + high temperature: retard the affected engine throttle until pressure returns below 3200 psi / caution light clears.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Expect loss of normal gear extension, nosewheel steering, smooth braking, airbrakes, and roll/pitch dampers; plan an alternate gear extension.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Both hydraulic systems failed: flight control becomes impossible. EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Hydraulic Systems Failure (p.268)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution light for a system, or hydraulic pressure indicator reading outside 1500-3200 psi.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Overtemperature indication: caution light on while the pressure gauge still reads normal.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "One hydraulic system fails",
            "back": "Controls still available (both systems feed surfaces); if high-pressure/overtemp, retard affected throttle; use alternate gear extension.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.268"
              }
            ]
          },
          {
            "front": "Both hydraulic systems fail",
            "back": "Flight control impossible - EJECT.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.268"
              }
            ]
          }
        ]
      },
      {
        "id": "f-5e-landing-gear-emergency",
        "module": "f-5e",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Alternate (gravity/airload) extension of the F-5E landing gear when the normal extension system fails.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Slow to a safe gear-extension speed and confirm the normal system has actually failed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99 / p.265)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pull the landing gear alternate release D-handle (left of the instrument panel).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "This deenergizes the gear hydraulic/electrical systems and releases the main gear uplocks, inboard door locks, nose gear, and nose gear forward door so the gear falls under gravity and airloads.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Apply a positive-G maneuver to help the gear lock down.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99, WARNING)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Check for down-and-locked; expect gear doors to remain open and nosewheel steering to be inoperative after landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Flight Manual, Landing Gear Alternate Extension (p.99, NOTE)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to extend or lock via the normal landing gear lever.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Missing/incomplete down-and-locked indications, or a known hydraulic/electrical failure affecting normal extension.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend normally",
            "back": "Slow down; pull alternate release D-handle; positive-G to lock; check down-and-locked; expect doors open + no nosewheel steering.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official F-5E Manual p.99"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "f-5e-fc",
    "name": "F-5E FC",
    "shortName": "F-5E FC",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-4",
        "title": "Source 4",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-5",
        "title": "Source 5",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-6",
        "title": "Source 6",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-7",
        "title": "Source 7",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-8",
        "title": "Source 8",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-5e-fc-ejection",
        "module": "f-5e-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is uncontrollable or the situation is unrecoverable, commit to ejecting while you still have altitude and airspeed margin.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Both hydraulic systems failed (control impossible): eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Engine fire confirmed and not clearing after throttle-off / fuel-off: eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time permits and smoke is the driver, consider jettisoning the canopy below 300 KIAS before committing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Pull the ejection seat handle to initiate ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Flight controls unresponsive or the aircraft departing beyond recovery.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire that persists after the engine is shut down and fuel cut.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Control lost",
            "back": "Dual hydraulic loss = eject; don't wait.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire won't clear",
            "back": "After throttle-off / fuel-off, a confirmed persistent fire = eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Eject action",
            "back": "Pull ejection seat handle; in DCS press the eject command three times.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-5e-fc-engine-fire-or-failure",
        "module": "f-5e-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Affected-engine throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Close the affected-engine fuel shutoff valve (left or right).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Continue flight and landing on the good engine (no extinguisher fitted).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fire is confirmed and does not clear, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Increase RPM on the good engine to hold safe airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Jettison stores if you cannot hold altitude/airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Retract landing gear and speed brake if extended.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-10",
            "kind": "action",
            "text": "Identify the dead engine (dead foot / dead engine), verify against instruments.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-11",
            "kind": "action",
            "text": "Failed-engine throttle to OFF; use fuel autobalancing to keep the aircraft in trim.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-12",
            "kind": "action",
            "text": "Attempt an airstart only if the failure is not from damage or fire (see Airstart card).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-13",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-14",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-15",
            "kind": "action",
            "text": "Descend below 25,000 ft and set roughly 240-250 KIAS for windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-16",
            "kind": "action",
            "text": "Failed-engine throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-17",
            "kind": "action",
            "text": "Press and hold the engine START button.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-18",
            "kind": "action",
            "text": "Advance the failed-engine throttle to IDLE and watch engine parameters.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-19",
            "kind": "action",
            "text": "Ignition runs about 40 s; if idle RPM is not reached, press START again and move the throttle toward AB.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-20",
            "kind": "action",
            "text": "If both engines flamed out, start the LEFT engine first (utility hydraulics run off the left pump).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Left or right engine FIRE warning light for a fire in that engine bay.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM/EGT rollback, thrust asymmetry, or a windmilling engine for failure or flameout.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected throttle OFF; fuel shutoff valve CLOSED; fly single-engine; eject if fire confirmed and persists.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Single-engine failure",
            "back": "Good engine set thrust; stores as needed; gear/speed brake up; identify + verify dead engine; failed throttle OFF; fuel autobalance.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Clean flameout",
            "back": "Below 25,000 ft, 240-250 KIAS; failed throttle OFF; hold START; throttle to IDLE; both out = start LEFT first.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-5e-fc-flight-control-damage",
        "module": "f-5e-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Both hydraulic systems failed = flight control impossible: eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "One flight-control hydraulic system failed: keep flying (both systems feed the surfaces) and land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "High hydraulic pressure with high temperature: retard the affected engine throttle until pressure/temperature return to normal.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Expect degraded nosewheel steering, brakes, airbrakes, and roll/pitch dampers with a hydraulic failure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "On AIR DATA COMPUTER caution (CADC / pitot-static fault): switch pitch damper OFF (pitch gets over-sensitive at high speed with it on).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Verify pitot heat ON; use the altimeter in PNEU mode; set flaps manually for approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Fly conservative airspeeds and gentle inputs while dampers/augmentation are degraded.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caution light for pressure drop or overtemperature.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sluggish, one-sided, or stiffening control response as a hydraulic system bleeds down.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Dual hydraulic loss",
            "back": "Control impossible: eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Single hydraulic loss",
            "back": "Still controllable; expect degraded gear/brakes/steering/dampers; land as soon as practical; use alternate gear extension.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "CADC / pitch twitch",
            "back": "Pitch damper OFF; pitot heat ON; altimeter PNEU; manual flaps; fly gently.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "f-5e-fc-landing-gear-emergency",
        "module": "f-5e-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "high",
        "summary": "F-5E FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-5e-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep airspeed below 260 KIAS (yellow mark).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm both engines above 96% RPM when below ~9,500 ft and under 220 KIAS.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set nose strut switch to RETRACT (dehike).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Cycle the gear lever UP, then DOWN; set throttle to MIL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the lever warning light stays on, leave gear DOWN and land; if it goes out, continue.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Slow below 260 KIAS.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Set the landing gear lever to DOWN (extended).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-10",
            "kind": "action",
            "text": "Pull the gear alternate release handle out to unlock the gear and door locks.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-11",
            "kind": "action",
            "text": "Stow the alternate release handle fully back in.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-12",
            "kind": "action",
            "text": "Confirm three green gear lights; allow ~35 s and use gentle positive-G / wing rock to help the locks seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Red warning light in the gear lever remaining on after a gear command.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fewer than three green down-and-locked indications.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend",
            "back": "Below 260 KIAS; gear lever DOWN; pull alternate release handle; stow handle; confirm 3 green; ~35 s, positive-G / rock wings.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Gear won't retract",
            "back": "Below 260 KIAS; engines above 96% RPM; nose strut RETRACT; cycle lever UP then DOWN, throttle MIL; if light stays on, land gear-down.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Nose gear won't lock",
            "back": "Landing still possible; lower nose smoothly on rollout; deploy drag chute.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "f-86f",
    "name": "F-86F Sabre",
    "shortName": "F-86F Sabre",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-f-86f-sabre-series-35",
        "title": "Chuck's Guide - DCS F-86F Sabre (Series 35)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f-86f-kneeboard-checklists-dcs-user-files",
        "title": "F-86F Kneeboard Checklists (DCS User Files)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-f-86f-sabre-emergency-page",
        "title": "FLIGHT Checklist F-86F Sabre emergency page",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-86f-air-restart",
        "module": "f-86f",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine relight (air start) of a flamed-out F-86F Sabre (J47) using the emergency in-air ignition and emergency fuel systems.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Stay calm; lower the nose and increase speed to roughly 185-225 kts.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set throttle to OFF (press END twice).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm Master Switch and Battery Switch are both ON.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Lift the red safety cover and switch ON the Emergency In-Air Ignition Switch (FWD).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Switch ON the Emergency Fuel Switch (UP).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Set throttle to IDLE (press HOME twice).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Once the engine is spooling up (about 90%+ RPM), switch OFF (AFT) the Emergency In-Air Ignition Switch.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Once smooth engine operation is established, switch OFF the Emergency Fuel Switch.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "In-flight engine failure/flameout with the engine free to spool (not seized, not on fire).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Airspeed available to build windmill RPM.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, engine free",
            "back": "Nose down 185-225 kts; throttle OFF; Master+Battery ON; Emergency In-Air Ignition ON (lift cover); Emergency Fuel ON; throttle IDLE; ignition OFF at ~90% RPM; fuel switch OFF when smooth.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.80"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-ejection",
        "module": "f-86f",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Decision criteria for abandoning the F-86F Sabre. The guide documents ejection mainly as a threshold inside the fire procedure, with an important low-altitude caveat.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If a fire is confirmed while airborne: jettison external stores, set maximum power, and climb to a safe ejection altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.81-82)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the aircraft is ON fire: EJECT. There is no fire-extinguishing system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If fire is not confirmed: maintain a safe ejection altitude at minimum practical power, get confirmation from other aircraft, and land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Prioritize altitude: the Sabre's early ejection seat is not survivable at ground level, so eject with altitude in hand rather than pressing a low, losing recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear note (p.99)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Confirmed fire, loss of control, or an unrecoverable engine/structural failure.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Situation deteriorating below the altitude where a recovery is realistic.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Confirmed fire / unrecoverable",
            "back": "Jettison stores; max power; climb to safe ejection altitude; EJECT if on fire.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.81-82"
              }
            ]
          },
          {
            "front": "Unconfirmed fire",
            "back": "Hold ejection altitude at min power; get confirmation; land ASAP.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.82"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-engine-fire-or-failure",
        "module": "f-86f",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Handle a fire warning, compressor stall, or engine failure on the single-engine F-86F Sabre (J47). The Sabre has no fire-extinguishing system.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Compressor stall: pull throttle back to IDLE, wait for normal temperature/RPM, then advance the throttle smoothly.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Compressor Stall (p.79)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Fire warning while airborne (with runway/overrun available to abort, otherwise continue): jettison external stores.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.81-82)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If clearly ON fire: EJECT. There is no extinguisher; do not try to save the aircraft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Fire warning during flight, not confirmed on fire: set throttle to IDLE, maintain a safe ejection altitude, seek confirmation from wingmen, and land as soon as possible at minimum practical power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Engine failure/flameout (engine not seized): attempt an air start (see Air Restart).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Engine Relight (Air Start) (p.80)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Forward fire warning light (fire in forward compressor/gearbox section) or aft fire warning light (overheat/possible fire in combustion/tailpipe section).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Compressor stall: sudden RPM loss / hang, RPM unresponsive to throttle, engine overheat (often from moving the throttle too quickly; the J47 is slow to respond).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Compressor stall",
            "back": "Throttle to IDLE; wait for normal temp/RPM; advance smoothly.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.79"
              }
            ]
          },
          {
            "front": "Fire, confirmed",
            "back": "Jettison stores; EJECT (no extinguisher).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.82"
              }
            ]
          },
          {
            "front": "Fire, unconfirmed",
            "back": "Throttle IDLE; hold ejection altitude; get confirmation; land ASAP min power.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.82"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-hydraulic-failure",
        "module": "f-86f",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Respond to a loss of flight-control boost hydraulic pressure on the F-86F Sabre by selecting the alternate booster hydraulic system.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; confirm degraded flight-control boost / loss of normal hydraulic pressure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Flight Control Switch (p.37)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set the Flight Control Switch to ALTERNATE ON so the Alternate Booster Hydraulic System powers the flight controls; confirm the ALTERNATE ON light and positive alternate pressure on the Hydraulic System Indication Selector.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Flight Control Switch (p.37); Start-Up alternate-hydraulic check (p.55)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the normal system is available again, use RESET, then NORMAL, to return flight controls to the Normal Booster Hydraulic System (confirm the ALTERNATE ON light extinguishes).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Flight Control Switch (p.37); Start-Up (p.56)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Plan the approach for degraded services; use the emergency landing gear deployment procedure if normal gear extension is affected.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Heavier / degraded flight-control response, or loss of normal booster hydraulic pressure indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "The Sabre's flight controls are hydraulically boosted; a Normal Booster Hydraulic System and an Alternate Booster Hydraulic System are available.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Loss of flight-control boost",
            "back": "Flight Control Switch -> ALTERNATE ON; confirm ALT light + pressure; RESET->NORMAL if normal system recovers; use emergency gear if needed.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.37, p.99"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-landing-gear-emergency",
        "module": "f-86f",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Emergency (alternate) landing gear deployment on the F-86F Sabre when the normal system fails to extend the gear.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce airspeed below 175 knots (higher airloads can hold the fairing doors closed).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set the Landing Gear Handle to DOWN.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull and hold the Emergency Landing Gear Release Handle to lower the gear.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If needed, yaw the aircraft with rudder pedals to help the main gear lock.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Check for safe gear indication on the Landing Gear Position Indicators, then release the Emergency Landing Gear handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide, Emergency Landing Gear Deployment (p.99)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to extend or indicate down-and-locked via the normal landing gear handle.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Known hydraulic/normal-system failure affecting gear extension.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend normally",
            "back": "Below 175 kts; gear handle DOWN; pull+hold Emergency Gear Release Handle; yaw to lock mains; confirm indicators; release handle.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.99"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "f-86f-fc",
    "name": "F-86F FC",
    "shortName": "F-86F FC",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-f-86f-sabre-series-35",
        "title": "Chuck's Guide - DCS F-86F Sabre (Series 35)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-f-86f-sabre-emergency-page",
        "title": "FLIGHT Checklist F-86F Sabre emergency page",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f-86f-kneeboard-checklists-dcs-user-files",
        "title": "F-86F Kneeboard Checklists (DCS User Files)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f-86f-fc-ejection",
        "module": "f-86f-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Decision criteria for abandoning the F-86F Sabre (Flaming Cliffs variant). Ejection is documented mainly as a threshold inside the fire procedure, with a low-altitude caveat.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If a fire is confirmed while airborne: jettison external stores, set maximum power, and climb to a safe ejection altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the aircraft is ON fire: EJECT. There is no fire-extinguishing system.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If fire is not confirmed: hold a safe ejection altitude at minimum practical power, get confirmation, and land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Prioritize altitude: the Sabre's early seat is not survivable at ground level, so eject with altitude in hand rather than pressing a low, losing recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear note (p.99)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Confirmed fire, loss of control, or an unrecoverable engine/structural failure.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Situation deteriorating below the altitude where recovery is realistic.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Confirmed fire / unrecoverable",
            "back": "Jettison stores; max power; climb to safe ejection altitude; EJECT if on fire.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.81-82"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-fc-engine-fire-or-failure",
        "module": "f-86f-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Handle a fire warning, compressor stall, or engine failure on the F-86F Sabre (Flaming Cliffs / simplified-systems variant, same J47 airframe). The Sabre has no fire-extinguishing system.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Compressor stall: pull throttle to IDLE, wait for normal temperature/RPM, then advance the throttle smoothly.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Engine Compressor Stall (p.79)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Fire warning while airborne: jettison external stores.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If clearly ON fire: EJECT. There is no extinguisher.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Fire warning not confirmed on fire: set throttle to IDLE, maintain a safe ejection altitude, seek wingman confirmation, and land as soon as possible at minimum practical power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.82)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Flameout with a free-spinning engine: attempt a relight (increase speed, use the emergency ignition/fuel path).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Engine Relight (Air Start) (p.80)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Forward fire warning light (forward compressor/gearbox section) or aft fire warning light (overheat/possible fire in combustion/tailpipe section).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Compressor stall: sudden RPM loss/hang and RPM unresponsive to throttle, often from moving the throttle too quickly (the J47 responds slowly).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Compressor stall",
            "back": "Throttle IDLE; wait for normal temp/RPM; advance smoothly.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.79"
              }
            ]
          },
          {
            "front": "Fire confirmed",
            "back": "Jettison stores; EJECT (no extinguisher).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.82"
              }
            ]
          },
          {
            "front": "Fire unconfirmed",
            "back": "Throttle IDLE; hold ejection altitude; confirm; land ASAP.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.82"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-fc-flight-control-damage",
        "module": "f-86f-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Respond to degraded or damaged flight-control boost on the F-86F Sabre (Flaming Cliffs variant) by selecting the alternate booster hydraulic system and flying within remaining control authority.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; unload and reduce speed to regain controllability.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Flight Control Switch (p.37)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If normal boost is lost, set the Flight Control Switch to ALTERNATE ON so the Alternate Booster Hydraulic System powers the controls; confirm the ALTERNATE ON light.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Flight Control Switch (p.37); Start-Up alternate-hydraulic check (p.55)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the normal system recovers, use RESET then NORMAL to return controls to the Normal Booster Hydraulic System.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Flight Control Switch (p.37); Start-Up (p.56)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Use available trim to hold attitude; plan a straight-in recovery at a controllable speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Flight Control Switch / trim (p.37)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If control is unrecoverable, transition to ejection criteria.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Fire Detection & Emergency (p.81-82)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Heavier/degraded or asymmetric control response, or loss of normal booster hydraulic pressure.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "The Sabre's flight controls are hydraulically boosted, with a Normal and an Alternate Booster Hydraulic System.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Degraded flight-control boost",
            "back": "Unload/slow; Flight Control Switch -> ALTERNATE ON; RESET->NORMAL if normal recovers; trim; straight-in; eject if unrecoverable.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.37"
              }
            ]
          }
        ]
      },
      {
        "id": "f-86f-fc-landing-gear-emergency",
        "module": "f-86f-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Emergency (alternate) landing gear deployment on the F-86F Sabre (Flaming Cliffs variant, same airframe) when the normal system fails.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "f-86f-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce airspeed below 175 knots (higher airloads can hold the fairing doors closed).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set the Landing Gear Handle to DOWN.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull and hold the Emergency Landing Gear Release Handle to lower the gear.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If needed, yaw the aircraft with rudder pedals to help the main gear lock.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Confirm safe gear indication on the Landing Gear Position Indicators, then release the Emergency Landing Gear handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide (F-86F), Emergency Landing Gear Deployment (p.99)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to extend or indicate down-and-locked via the normal handle.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Known hydraulic/normal-system failure affecting gear extension.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend normally",
            "back": "Below 175 kts; gear handle DOWN; pull+hold Emergency Gear Release Handle; yaw to lock mains; confirm indicators; release.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Chuck's Guide p.99"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "f4u-1d",
    "name": "F4U-1D Corsair",
    "shortName": "F4U-1D Corsair",
    "sources": [
      {
        "id": "dcs-f4u-1d-corsair-official-product-page",
        "title": "DCS: F4U-1D Corsair (official product page)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f4u-1d-procedural-checklist-and-emergency-procedures-v5-dcs-user-files-mike-busutil",
        "title": "F4U-1D Procedural Checklist and Emergency procedures (V5) - DCS User Files (Mike Busutil)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f4u-1d-corsair-kneeboards-updated-2025-11-14-dcs-user-files",
        "title": "F4U-1D Corsair Kneeboards (updated 2025-11-14) - DCS User Files",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "f4u-pilot-s-manual-vmfa-251-mirror",
        "title": "F4U Pilot's Manual (VMFA-251 mirror)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "f4u-1d-cooling-management",
        "module": "f4u-1d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F4U-1D Corsair Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f4u-1d",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f4u-1d-engine-failure-forced-landing",
        "module": "f4u-1d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F4U-1D Corsair Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f4u-1d",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f4u-1d-engine-overheat-and-power-loss",
        "module": "f4u-1d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F4U-1D Corsair Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f4u-1d",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "f4u-1d-spin-recovery",
        "module": "f4u-1d",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F4U-1D Corsair Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f4u-1d",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "fa-18c",
    "name": "F/A-18C Hornet",
    "shortName": "F/A-18C Hornet",
    "sources": [
      {
        "id": "ed-fa18c-early-access-guide",
        "title": "DCS: F/A-18C Early Access Guide",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Official ED documentation. Cite/link only; do not copy long passages. Public page lists file name and download.",
        "usage": "DCS cockpit/systems terminology and official module context"
      },
      {
        "id": "dcs-user-files-fa18c-kneeboard-suite",
        "title": "F/A-18C Kneeboard Suite - Checklists and Ordnance",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Listing shows freeware/unlimited distribution, but still use as cross-check unless reusing its assets intentionally.",
        "usage": "Kneeboard formatting, normal/combat checklist context, stores/recovery context"
      },
      {
        "id": "chucks-fa18c-guide",
        "title": "Chuck's Guide - DCS F/A-18C Hornet",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Cite and paraphrase. Do not copy guide pages.",
        "usage": "DCS-specific systems explanation and terminology; emergency sections located (see Verified Locators)"
      },
      {
        "id": "flightchecklist-fa18c-emergency",
        "title": "F/A-18C Hornet Emergency Procedures",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use topic coverage only. Do not import checklist text.",
        "usage": "Topic discovery and demand signal for six emergency procedures"
      },
      {
        "id": "napapilot-fa18c-combat-fundamentals",
        "title": "F/A-18C Hornet Combat Fundamentals Guide",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "No clear reuse license found in initial research. Use for coverage comparison only.",
        "usage": "Emergency topic coverage and training context"
      },
      {
        "id": "dcs-man-sim-fa18c-cockpit",
        "title": "F/A-18C Cockpit documentation mirror",
        "kind": "community-guide",
        "reliability": "secondary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Unofficial mirror/reference. Use as secondary; verify against installed/official docs when possible.",
        "usage": "Cockpit control names and broad control function, especially jettison controls"
      },
      {
        "id": "vbf12-fa18c-emergency-day",
        "title": "VBF-12 DCS F-18 Emergency of the Day",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "User-provided lead. Use as discovery/cross-check only; do not copy forum text.",
        "usage": "Practical scenario framing and common failure-training emphasis"
      },
      {
        "id": "source",
        "title": "URL",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "fa-18c-bolter-waveoff",
        "module": "fa-18c",
        "title": "Bolter / Wave-Off",
        "category": "Carrier Recovery",
        "severity": "urgent",
        "summary": "Build a carrier-recovery abnormal procedure for DCS F/A-18C bolter and wave-off scenarios. This belongs near emergency procedures because it is time-critical, but it should stay separate from aircraft-system failures.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "bolter",
          "wave",
          "off"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Advance power to military or afterburner as needed for climb-away.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set a positive climb attitude near the published sim-use pitch target.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Maintain landing gear and flap configuration during the initial bolter/wave-off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Climb back to the carrier pattern altitude used by the recovery case.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Re-enter downwind/pattern per the applicable CASE procedure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Missed arrestment/bolter.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "LSO-directed wave-off.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Bolter or wave-off",
            "back": "MIL/AB as needed; pitch up; maintain gear/flaps; climb to pattern altitude; re-enter downwind.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Bolter / Wave-Off"
              }
            ]
          },
          {
            "front": "Carrier recovery abnormal",
            "back": "Keep separate from aircraft-system emergencies.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "contributor-authored"
              }
            ]
          }
        ]
      },
      {
        "id": "fa-18c-dual-engine-flameout",
        "module": "fa-18c",
        "title": "Dual Engine Flameout",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Build a simulator decision aid for dual engine flameout, restart assessment, recovery, and abandon-aircraft criteria. The exact restart envelope and immediate actions remain blocked pending an authorized primary source.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "dual",
          "engine",
          "flameout"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Establish and hold approximately 250 KIAS while assessing restart options.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm altitude is below the windmill-start limit before relying on that path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Cycle the throttles from off/cutoff back to idle as the restart attempt requires.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Monitor engine spool-up and wait for a usable N2/RPM rise before assuming relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If windmill relight does not occur, transition to the APU-assisted start path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the aircraft is low and uncontrolled, prepare to abandon the aircraft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss or severe degradation of thrust on both engines.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine instruments inconsistent with powered flight.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Dual engine flameout",
            "back": "Hold 250 KIAS; confirm windmill-start altitude window; throttle off then idle; monitor N2/RPM; use APU start if no relight.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "front": "Low and uncontrolled",
            "back": "Prepare for ejection.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          }
        ]
      },
      {
        "id": "fa-18c-ejection-abandon-aircraft",
        "module": "fa-18c",
        "title": "Ejection / Abandon Aircraft",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Create a compact decision aid for when a DCS F/A-18C emergency should transition from recovery attempts to abandoning the aircraft. Exact decision criteria must come from an authorized primary source and DCS testing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "ejection",
          "abandon",
          "aircraft"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If time permits, lower/secure visor before ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Assume a braced ejection posture with head and spine aligned.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle when abandon-aircraft criteria are met.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Treat the DCS seat as zero-zero capable for sim-use planning.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If time and control permit before ejection, transmit distress / emergency transponder information.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncontrolled flight or no viable recovery path.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Structural/control/engine condition that prevents safe recovery.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Ejection is required",
            "back": "Visor down if time permits; head/spine aligned; pull ejection handle.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "front": "Low/no control margin",
            "back": "Stop troubleshooting and execute the ejection card.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AUDIT.md"
              }
            ]
          }
        ]
      },
      {
        "id": "fa-18c-engine-fire-single-engine",
        "module": "fa-18c",
        "title": "Engine Fire - Single Engine",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Provide a compact simulator checklist for a suspected or confirmed fire on one F/A-18C engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "engine",
          "fire",
          "single",
          "engine"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Retard the affected engine throttle fully to the shutoff/off position.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Do not try to restart or crank the affected engine while treating the fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Verify the fire indication before committing to fire-handle/extinguisher actions.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fire indication remains, use the affected side fire handle/T-handle path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Discharge the fire-extinguishing agent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Recover as a single-engine emergency and land without delay.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning or engine-specific fire indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Possible abnormal engine instruments, warning/caution/advisory state, or visual/smoke cue.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single engine fire",
            "back": "Affected throttle off; no crank/restart; confirm fire; pull affected fire handle if fire persists; discharge agent; land immediately.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - Single Engine"
              }
            ]
          },
          {
            "front": "Fire persists",
            "back": "Treat as critical; continue single-engine recovery or transition to ejection criteria if control is lost.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "AUDIT.md"
              }
            ]
          }
        ]
      },
      {
        "id": "fa-18c-hydraulic-failure",
        "module": "fa-18c",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Build a source-backed simulator checklist for hydraulic-system failure indications, affected systems, flight-control implications, and recovery planning.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check both hydraulic systems and identify which side has degraded pressure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If HYD 1 is affected, expect degraded flight-control behavior until confirmed otherwise.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If HYD 2 is affected, expect brake and nosewheel-steering impacts until confirmed otherwise.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If both systems are lost and the aircraft cannot be controlled, transition to abandon-aircraft criteria.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Slow to a conservative recovery speed before approach planning.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land as soon as practical and expect degraded handling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure or caution/advisory indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Flight-control, landing-gear, brake, nosewheel steering, or other subsystem effects, depending on failure scope.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "HYD pressure abnormal",
            "back": "Check both systems; identify affected side; plan degraded recovery.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "front": "Dual failure / no control",
            "back": "Transition to ejection criteria.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ]
      },
      {
        "id": "fa-18c-stores-jettison",
        "module": "fa-18c",
        "title": "Stores Jettison",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Create a DCS F/A-18C stores jettison reference that separates emergency jettison from selective jettison and records which cockpit-control facts are actually source-backed.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fa-18c",
          "stores",
          "jettison"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set the aircraft to an armed state if the selected jettison path requires it.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Jettison Stores; DCS cockpit control docs"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Choose all-stores release or a selective station/store release path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Jettison Stores; DCS cockpit control docs"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use the emergency jettison control when broad immediate release is required.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Jettison Stores; DCS cockpit control docs"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm that the intended stores have separated.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Jettison Stores"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Return the arm/safety state to safe when the emergency release is complete and conditions permit.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Jettison Stores"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Need to rapidly reduce aircraft weight or drag.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Need to remove external stores for emergency recovery or aircraft performance.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Emergency stores release",
            "back": "Arm as required; select all or selective; use emergency jettison for broad release; confirm release; return safe when able.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "DCS cockpit control docs; FLIGHT Checklist"
              }
            ]
          },
          {
            "front": "Selective release needed",
            "back": "Keep selective jettison separate from emergency jettison and verify intended stations/stores.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "DCS cockpit control docs; FLIGHT Checklist"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "fw-190-a-8",
    "name": "Fw 190 A-8",
    "shortName": "Fw 190 A-8",
    "sources": [
      {
        "id": "official-dcs-fw-190-a-8-flight-manual-eagle-dynamics",
        "title": "Official DCS Fw 190 A-8 Flight Manual (Eagle Dynamics)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-fw190a-8-pdf",
        "title": "\"Chuck's Guide FW190A-8\" PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-fw190-a8-web-page",
        "title": "Chuck's Guide FW190-A8 web page",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "fw-190-a-8-cooling-management",
        "module": "fw-190-a-8",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "caution",
        "summary": "Manage BMW 801 cooling on the Fw 190 A-8 to avoid overheat, using the engine cooling cowls and by monitoring oil temperature/pressure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-a-8",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Monitor the oil temperature gauge and keep it within the normal operating band.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Oil Temperature Gauge / oil system (p.30-31)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "To increase cooling, move the engine ventilation flap lever to \"Auf\" to open the cooling cowls; to reduce cooling (e.g., overcooling), move it toward \"Zu\".",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Ventilation Flap Manual Control Lever (p.52)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If overheating in a climb: level off, reduce power, and increase speed to restore airflow/cooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "On the ground, avoid prolonged running and be careful not to overheat while taxiing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, taxi/normal procedures"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If temperature stays high with cowls fully open (oil leak / damage): treat as an engine emergency - reduce to minimum power/speed and land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rising oil temperature toward or past the top of the gauge's normal band.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "High-power/low-speed flight (climbs), prolonged ground running, or damage driving temperature up.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Rising oil temp",
            "back": "Cowls \"Auf\" (open); if climbing, level off + reduce power + increase speed.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.52, p.112"
              }
            ]
          },
          {
            "front": "Overcooling",
            "back": "Move cowls toward \"Zu\" (close).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.52"
              }
            ]
          },
          {
            "front": "Temp high with cowls open",
            "back": "Oil leak/damage - min power/speed; land ASAP.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.112"
              }
            ]
          }
        ]
      },
      {
        "id": "fw-190-a-8-engine-failure-forced-landing",
        "module": "fw-190-a-8",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Handle a BMW 801 engine failure in flight on the Fw 190 A-8 and fly a forced / belly landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-a-8",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Immediately lower the nose to hold speed above stall and prevent a departure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison all external load, ideally over sparsely populated areas.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set the fuel shutoff lever to \"Zu\" (closed) and switch the ignition to \"0\" (off).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Emergency Landing in case of Engine Failure (p.118)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose a landing site (prefer airfield/bare field/grassland; avoid forest/hills/rough water) and turn into wind. Maintain ~220-230 km/h with the engine dead (200-210 km/h if it is still running).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Emergency Landing (p.117)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Deploy landing gear ONLY with a long runway and enough time/altitude for a proper approach; otherwise keep the gear up for a belly landing. Below ~1000 m, a belly landing is generally recommended.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Emergency Landing (p.117)"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Lower flaps 20 degrees on the glide path, then full flaps once the landing is assured; open/jettison the canopy before touchdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Failure in Flight (p.113) / Engine Failure after Liftoff (p.113)"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Switch the aircraft's electrical systems off before touchdown; after landing, exit and get clear immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Emergency Landing in case of Engine Failure (p.118)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sudden failure (combat damage, ignition failure, fuel exhaustion) or a gradual one signaled by engine roughness, dropping oil/boost pressure, and unstable RPM.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Power loss with insufficient thrust to sustain level flight.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure in flight",
            "back": "Nose down (above stall); jettison load; fuel \"Zu\"; ignition \"0\"; pick site into wind ~220-230 km/h; belly land (gear down only for long runway); flaps 20 then full; electrics off.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.113, p.117"
              }
            ]
          },
          {
            "front": "Failure after liftoff",
            "back": "Glide 260-270 km/h; prop low RPM; jettison load + canopy; land straight ahead; belly land if low.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.113"
              }
            ]
          }
        ]
      },
      {
        "id": "fw-190-a-8-engine-overheat-and-power-loss",
        "module": "fw-190-a-8",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Recognize and mitigate BMW 801 overheat and partial power loss on the Fw 190 A-8, and know when it is no longer recoverable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-a-8",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If overheating while climbing at high power/low speed: return to level flight, reduce power, and increase speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Open the engine cooling cowls (engine ventilation flap lever to \"Auf\") to increase cooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112); Engine Ventilation Flap lever (p.52)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If oil pressure is dropping (probable oil leak): the engine will keep overheating even with cowls open. Hold minimum speed/power and make an emergency landing as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112); System Failure (p.114)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If overheat is from exceeding engine limits or combat damage: it cannot be fixed in flight. Make an emergency landing or parachute.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, Engine Overheat (p.112)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "On a Kommandogerat (engine control unit) failure or loss of oil pressure: control boost via the throttle-to-shutter mechanical link and set RPM with the manual RPM control knob; land as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official Fw 190 A-8 Flight Manual, System Failure (p.114)"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Oil temperature exceeding the maximum allowable on the oil temperature gauge.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Falling oil pressure, falling boost pressure, unstable RPM, or engine roughness (signs of a developing failure).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overheat, climbing",
            "back": "Level off; reduce power; increase speed; cowls \"Auf\" (open).",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.112"
              }
            ]
          },
          {
            "front": "Overheat + oil pressure drop",
            "back": "Oil leak - min speed/power; land ASAP or parachute.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.112"
              }
            ]
          },
          {
            "front": "Kommandogerat failure",
            "back": "Manual boost via throttle link; manual RPM knob; land ASAP.",
            "verification": "paraphrased",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Official A-8 Manual p.114"
              }
            ]
          }
        ]
      },
      {
        "id": "fw-190-a-8-spin-recovery",
        "module": "fw-190-a-8",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Fw 190 A-8 Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "fw-190-a-8",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Approach to stall at low speed / high angle of attack, especially in hard maneuvering or a botched climb-out.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Wing drop / departure into autorotation.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "fw-190-d-9",
    "name": "Fw 190 D-9",
    "shortName": "Fw 190 D-9",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "fw-190-d-9-cooling-management",
        "module": "fw-190-d-9",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist to keep the Jumo 213 within coolant/oil limits on the Fw 190 D-9 using the radiator cowl flaps.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-d-9",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Scan coolant and oil temperatures about every 30 seconds; keep them in the safe band.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Radiator flaps (Kuehlerklappen) live in Automatic when the control wheel is set half-way between fully open (AUF) and fully closed (ZU).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If temperatures climb, rotate the flap control toward AUF (open, clockwise) to increase cooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If temperatures fall (oil below ~70 deg C), rotate toward ZU (closed) to prevent overcooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Keep within limits: coolant 70-120 deg C, oil 110-130 deg C, oil pressure 3-13 kg/cm2.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant temperature trending toward or above 120 deg C, or oil temperature above 130 deg C.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Oil temperature above ~120 deg C is the cue to open the radiator flaps; below ~70 deg C is the cue to close them (overcooling).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Temps rising",
            "back": "Open radiator flaps toward AUF; hold coolant <120, oil <130; scan every ~30 s.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Temps low",
            "back": "Close flaps toward ZU below ~70 deg C oil to avoid overcooling.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "fw-190-d-9-engine-failure-forced-landing",
        "module": "fw-190-d-9",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for a dead-stick / forced landing in the Fw 190 D-9 after an engine failure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-d-9",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and trade altitude for a stable glide toward a suitable field.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pick a landing area early; a taildragger dead-stick has no go-around, so commit before altitude is spent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the gear cannot extend normally, use the Landing Gear Emergency Release handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Fly the approach on the D-9's normal numbers: about 220 km/h on approach, ~200 km/h over the threshold, touchdown ~160-180 km/h in a three-point attitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Flaps as required (30 deg reduces aft-stick force; some pilots land flapless to avoid bouncing); do not add power expecting a bounce recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "After touchdown, keep straight with small rudder, tap brakes gently as rudder authority fades, and declare the emergency if able.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Power loss / seizure with rising or abnormal engine temperatures, or a fire; the propeller no longer producing usable thrust.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Descent that cannot be arrested with available power.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine out",
            "back": "Glide to a field (no go-around); emergency gear release if needed; approach ~220, threshold ~200, touchdown ~160-180 km/h three-point; rudder then gentle brakes.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "fw-190-d-9-engine-overheat-and-power-loss",
        "module": "fw-190-d-9",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for a Jumo 213 overheat or power problem on the Fw 190 D-9, including safe use of MW-50 and the MGB emergency mode.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "fw-190-d-9",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane; if overheating, enter a shallow dive to increase airspeed and airflow through the radiator.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce throttle (and RPM as needed) and decrease the rate of climb.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set the radiator flaps fully open (AUF).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Respect power/time limits: Emergency Power ~3 min, Take-off/Combat/Climb ~30 min, Continuous ~3000 RPM; limit MW-50 use and do not dwell at max power.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If normal engine control is failing, pull the MGB (Motorbedienergeraet) emergency handle - ideally at idle - to run in Notzug: keep boost at or below 1.55 ATA and RPM at or below 2700, watching speed/boost closely.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If temperatures/power will not stabilize, pick a landing option and be ready to force-land (see engine-failure-forced-landing.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant temperature above 120 deg C or oil temperature above 130 deg C.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rising temperatures during climb or sustained high power; power settings held too long above their permissible time.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overheat",
            "back": "Dive for airspeed; reduce throttle/RPM; stop climbing; radiator flaps AUF (open).",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine control failing",
            "back": "MGB handle at idle (Notzug); boost <=1.55 ATA, RPM <=2700; monitor closely.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "fw-190-d-9-spin-recovery",
        "module": "fw-190-d-9",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Placeholder for an Fw 190 D-9 spin/departure recovery procedure. Not yet supported by a verified source.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "fw-190-d-9",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Departure from controlled flight: uncommanded roll/yaw, nose drop, rotation, and high sink at low airspeed.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "i-16",
    "name": "I-16",
    "shortName": "I-16",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "i-16-cooling-management",
        "module": "i-16",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist to keep the Shvetsov M-63 radial within limits on the I-16 using the cowl louvres and oil radiator flaps.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "i-16",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Scan engine temperatures about every 30 seconds.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If running hot, open the engine cowl louvres (control lever forward) and open the oil radiator flaps.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If running cold (before landing or in a descent), close the cowl louvres and oil radiator flaps (aft) to prevent overcooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Hold the limits: oil 60-75 deg C normal (keep below 85, max ~3 min at 85); CHT keep above 120 deg C and do not exceed 235 deg C for more than ~5 min.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Do not use Boost Augmentation (WEP) for more than 5 minutes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Oil temperature drifting outside the 60-75 deg C normal band (approaching/exceeding 85 deg C).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Cylinder Head Temperature (CHT) trending toward the 235 deg C ceiling, or dropping below the 120 deg C minimum (overcooling).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Running hot",
            "back": "Open cowl louvres + oil radiator flaps; oil <85 C, CHT <235 C; reduce load.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Running cold",
            "back": "Close louvres/flaps; keep CHT >120 C.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "i-16-engine-failure-forced-landing",
        "module": "i-16",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for a dead-stick / forced landing in the I-16 after an engine failure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "i-16",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and set up a stable glide toward a suitable field.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Commit early - a taildragger dead-stick has no go-around; the I-16 gear is a slow manual crank, so decide with altitude in hand.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If landing gear-down, start the manual gear crank well out (about 43 turns; begin at least ~60 s from the field) with the Emergency Gear Lock unlocked (forward); many pilots instead land gear-up off-field.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If gear is extended, set the Emergency Gear Lock aft (locked) once the gear is down.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Fly the approach on the I-16's numbers: about 180-200 km/h with gear extension, touchdown near 140 km/h in a three-point attitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Flaps as required (often landed flapless to avoid bouncing); keep straight with rudder and use minimal braking.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Power loss / seizure, often after a temperature or overboost excursion; propeller no longer producing usable thrust.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Descent that cannot be arrested with available power.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine out",
            "back": "Glide to a field (no go-around); gear-up unless altitude allows the ~43-turn crank; approach ~180-200, touchdown ~140 km/h three-point; rudder + minimal brakes.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "i-16-engine-overheat-and-power-loss",
        "module": "i-16",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for an M-63 overheat or power problem on the I-16, and safe use of Boost Augmentation.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "i-16",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane; if overheating, enter a dive to increase airspeed and airflow to the engine intake.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce throttle and RPM, and decrease the rate of climb.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Open the engine cowl louvres and oil radiator flaps fully.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Respect power/time limits: Take-off 2300 RPM ~4 min; Emergency Power 2300 RPM ~5 min (manifold >910 mm Hg only briefly); Boost Augmentation (WEP) max 5 min; MCP 2200 RPM, Best Economy 1800 RPM continuous.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Match the supercharger gear to altitude: first gear (low blower) 0-3000 m, second gear (high blower) at/above 3000 m.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If temperatures/power will not stabilize, pick a field and be ready to force-land (see engine-failure-forced-landing.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Oil temperature above 85 deg C or CHT trending toward/over 235 deg C.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Power settings held beyond their permissible time (see limits), or Boost Augmentation used too long.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Overheat",
            "back": "Dive for airflow; reduce throttle/RPM; stop climbing; open cowl louvres + oil flaps.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Using WEP",
            "back": "Boost Augmentation max 5 min; manifold >910 mm Hg only briefly; watch CHT/oil.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "i-16-spin-recovery",
        "module": "i-16",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Placeholder for an I-16 spin/departure recovery procedure. Not yet supported by a verified DCS procedure source.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "i-16",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Departure at low airspeed: wing drop, nose fall, and rotation with high sink.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "j-11-fc",
    "name": "J-11 FC",
    "shortName": "J-11 FC",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "j-11-fc-ejection",
        "module": "j-11-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for abandoning the J-11A (shared Su-27 flight model) when recovery is no longer viable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "j-11-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is not controllable or cannot reach a safe landing, commit to ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time allows, wings-level, reduce speed, and point away from friendly/populated areas.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle (default DCS ejection command is pressing the eject key three times) to fire the K-36DM seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "The K-36DM is a zero-zero seat, so a successful ejection does not depend on minimum speed/altitude - do not delay if the situation is critical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If workload allows, make a MAYDAY call with position before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable engine/flight-control damage, or ground rush with no landing option.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Persistent fire or a failure that cannot be flown to a safe field.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Commit to eject",
            "back": "Lost control / no safe landing -> wings level, slow if able, pull handle (eject x3); zero-zero K-36DM seat.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "j-11-fc-engine-fire-or-failure",
        "module": "j-11-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Placeholder for a J-11A engine fire/failure procedure. Recognition is sourced; a step-by-step procedure is not yet supported.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "j-11-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Interstage (exhaust gas) turbine temperature indicators reading high or asymmetric between the two engines.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Tachometer (percent RPM) showing an engine spooling down relative to throttle.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      },
      {
        "id": "j-11-fc-flight-control-damage",
        "module": "j-11-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for degraded flight control on the J-11A (shared Su-27 flight model), including use of Direct Control mode after a fly-by-wire failure.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "j-11-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; unload and keep it away from terrain; reduce speed/AoA to whatever the airframe still accepts.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed to help controllability or reduce landing weight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the fly-by-wire system has failed, switch to Direct Control mode with the [S] key.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Expect degraded handling in Direct Control: reduced pitch stability, low aerodynamic damping, and increased longitudinal (pitch) stick sensitivity - make small, smooth inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Cross-check the Direct-Control on/off state (switch on the left panel); press [S] again to toggle it off if normal control is restored.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Recover to the nearest suitable field with a shallow, stabilized approach; eject if control is not maintainable (see ejection.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sluggish, wrong, or uncommanded pitch/roll/yaw response; control damage from battle or overstress.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fly-by-wire system failure indication or loss of normal augmented handling.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "FBW failure / control damage",
            "back": "Unload, slow down; jettison if needed; [S] = Direct Control; small smooth pitch inputs (low damping); recover or eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "j-11-fc-landing-gear-emergency",
        "module": "j-11-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "major",
        "summary": "Placeholder for a J-11A landing-gear emergency procedure. Recognition is sourced; an emergency-extension procedure is not yet supported.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "j-11-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Landing-gear warning: a red lamp in the mechanical-devices indicator when the gear is not fully extended or retracted.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Gear position not confirmed down-and-locked after normal selection.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "jf-17",
    "name": "JF-17 Thunder",
    "shortName": "JF-17 Thunder",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "jf-17-air-restart",
        "module": "jf-17",
        "title": "Air Restart / Aerial Parking Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist to restart the JF-17's RD-93 in flight after an in-air shutdown (\"aerial parking\"), using the automatic or manual air-start path.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "jf-17",
          "air",
          "restart",
          "aerial",
          "parking",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; note N2/T4 and confirm the in-air shutdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Auto-start: with the throttle at \"slow\" or above and N2 ~50% (+/-2%), let the engine restart automatically (START light on).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If auto-start fails, maneuver into the air-start range (trade altitude for speed) and restart manually with the throttle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Manual start: place the throttle above \"slow\"; if the START light is on but there is no ignition after ~20 s, or N2 grows slowly / T4 trends past ~800, pull throttle to STOP ~2-3 s, dive to build speed, and retry.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the START light does not come on at all, set throttle to STOP, turn the AIR (air start) switch ON, and when START lights, move the throttle to \"slow\" or above to repeat the air start.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the engine will not restart, fly a forced (\"parking\") landing - do not lower flaps or gear early, since both reduce glide ratio (see engine-fire-or-failure.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "N2 and T4 drop well below the values expected for the current throttle position.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "If N2 is at or above ~50% (throttle at \"slow\" or above), the engine attempts an automatic relight and the START light comes on.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "In-air shutdown",
            "back": "Throttle slow+, N2 ~50% = auto-start (START light); else dive into air-start range and manual start.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Manual start hangs",
            "back": "START on but no light-off in 20 s, or T4 -> 800 with slow N2: throttle STOP 2-3 s, dive for speed, retry; if no START, AIR switch ON.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "jf-17-ejection",
        "module": "jf-17",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for abandoning the JF-17 when recovery is no longer viable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "jf-17",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: a persistent primary failure (total FCS loss or engine fire that will not clear) is an eject case.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time allows, wings-level and reduce speed, and point the aircraft away from friendly/populated areas.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm the ejection-seat safety is removed (seat armed); with the safety in place the seat cannot fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pull the ejection handle to fire the seat; the canopy-rupture system clears the ejection path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "The seat is zero-zero capable; do not delay for airspeed or altitude if the situation is critical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "First-level (primary) failure that is unrecoverable: total flight-control failure or a persistent engine fire (dedicated red light, \"DANGER\" on HUD, continuous voice alarm, LMFD emergency checklist).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control or an unrecoverable engine-out with no safe landing option.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Commit to eject",
            "back": "Persistent FCS/fire failure or lost control -> wings level, slow if able, seat safety off, pull handle; zero-zero seat, canopy-rupture path.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "jf-17-engine-fire-or-failure",
        "module": "jf-17",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for a JF-17 engine fire/misfire, surge, or a failed engine leading to a forced landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "jf-17",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; on a FIRE indication, first confirm it is real - if all systems are normal it may be a false fire-signal alarm.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirmed misfire/fire: pull the throttle to STOP and set the FEED VALVE switch (fuel control box) to OFF; do not turn the FEED VALVE back on.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Engine surge: if boosting, cut the boost; if M < 1.2 set throttle to \"slow\" and get into the air-start range.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the surge will not clear (repeated START light or heavy vibration), throttle to STOP, then air-start within range (see air-restart.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Inlet surge: cut the \"power up\"/boost, throttle down to slow at M < 1.35, and slow into the engine air-start range.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Engine will not run: fly a forced (\"parking\") landing. Keep flaps and gear up until committed - both cut the glide ratio (roughly 7-14 depending on weight).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire / misfire: FIRE light flashing with a \"Fire\" voice alarm. An engine fire is a first-level (primary) failure - dedicated red light flashes, \"DANGER\" on the HUD, continuous voice alarm, and the left MFD auto-displays the emergency checklist.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine surge: M.WARNING and SURGE lights, N2 dropping and T4 rising, possible popping/longitudinal shock, START light at high altitude/Mach.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "FIRE light + voice",
            "back": "Confirm real; if misfire, throttle STOP + FEED VALVE OFF (leave off).",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "SURGE",
            "back": "Boost off; M<1.2 throttle slow into air-start range; if persistent, STOP + air-start.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine out",
            "back": "Forced landing; flaps/gear up until committed; manage glide (~7-14).",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "jf-17-hydraulic-failure",
        "module": "jf-17",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for a JF-17 Hydraulic System 1 or System 2 failure, and the landing consequences of each.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "jf-17",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; identify System 1 vs. System 2 from the pressure indication (P1/P2) and warning lights.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Cease the mission, minimize maneuvering, and return immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm the EMER HYD (emergency electro-hydraulic pump) green light - it should auto-start and back up flight controls (aileron, stabilator, rudder).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "System 2 failure: lower the landing gear on the emergency system (see landing-gear-emergency.md), fly without the decelerator, and land at ~160 knots.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "System 2 failure: after landing, brake sharply (normal wheel braking is degraded).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "System 1 failure: verify System 2 pressure is normal, then extend gear and flaps normally and brake normally after landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "HYD LOW red warning light (warning light box 2) at low system pressure (about < 2000 PSI), with a \"HYDRAULIC LOW\" voice cue on a System 1 loss.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "The emergency electro-hydraulic pump starts automatically and the EMER HYD green light illuminates.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "HYD 2 low",
            "back": "Cease mission, minimize maneuvers, RTB; emergency gear extension; no decelerator; land ~160 kt; brake sharply.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "HYD 1 low",
            "back": "Confirm EMER HYD green; check System 2 normal; gear/flaps normal; brake normally.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "jf-17-landing-gear-emergency",
        "module": "jf-17",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for emergency lowering of the JF-17 landing gear when normal (Hydraulic System 2) extension is unavailable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "jf-17",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; confirm normal gear extension has failed or System 2 pressure is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Locate the \"EMG LANDING GEAR\" emergency release switch on the right cockpit console.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Lift the \"EMG LANDING GEAR\" safety cover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pull the switch up to emergency-release the front and main gear.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Confirm gear-down indication; plan the approach without the decelerator and brake sharply after landing (per the System 2 failure flow).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear does not indicate down-and-locked after normal selection, or Hydraulic System 2 has failed (see hydraulic-failure.md).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend / HYD 2 loss",
            "back": "EMG LANDING GEAR: lift safety cover, pull switch up; confirm down; approach with no decelerator; land ~160 kt; brake sharply.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "l-39",
    "name": "L-39 Albatros",
    "shortName": "L-39 Albatros",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "l-39-air-restart",
        "module": "l-39",
        "title": "Air Restart / Engine Relight",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist to relight the L-39ZA AI-25TL engine in flight, choosing the windmilling or APU-assisted method by RPM.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "l-39",
          "air",
          "restart",
          "engine",
          "relight"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Throttle to STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Windmilling restart (N1 > 15%): keep airspeed above ~430 km/h (235 kts) and confirm RPM > 15%.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Windmilling: press the ENGINE starter button ~2 s; 3-6 s later move throttle STOP -> IDLE, then throttle up as RPM rises.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "APU-assisted restart (N1 < 15%): hold airspeed ~300-350 km/h (160-190 kts); press TURBO (APU) ~2 s.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "APU: when TURBINE STARTER caution shows, press the ENGINE starter ~2 s; 3-6 s later move throttle STOP -> IDLE and progressively throttle up.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Watch EGT/JPT during light-off (cross-check: keep below ~600 deg C); if relight fails, set up a forced landing or eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM (N1), EGT/JPT and fuel flow drop; engine spooling down in flight.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Decide method by N1: above 15% supports a windmilling restart; below 15% needs the APU (Sapphire-5 / \"Turbo\").",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, N1 > 15%",
            "back": "Throttle STOP; >430 km/h; ENGINE starter 2 s; +3-6 s throttle to IDLE; throttle up.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout, N1 < 15%",
            "back": "Throttle STOP; 300-350 km/h; TURBO 2 s; at TURBINE STARTER caution, ENGINE starter 2 s; throttle to IDLE.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "l-39-ejection",
        "module": "l-39",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for abandoning the L-39ZA when recovery is no longer viable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "l-39",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the fire persists or a safe landing is impractical, commit to ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time allows, reduce airspeed and wings-level, and confirm the seat is armed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Tighten and lock the harness.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pull the ejection seat handles firmly to initiate the escape sequence.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If workload allows, make a MAYDAY call with position before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine fire that will not extinguish after the fire procedure.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable failure, or an impractical forced landing.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Commit to eject",
            "back": "Persistent fire or no safe landing -> slow, wings level, harness locked, seat armed, pull handles.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "l-39-engine-fire-or-failure",
        "module": "l-39",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for an engine fire or failure on the single-engine L-39ZA.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "l-39",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and confirm the fire indication (FIRE light, master caution, JPT lights, visible smoke).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set throttle to STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Close the fuel shut-off valve lever (aft).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Flip the EXT (fire extinguisher) button cover and press it to discharge the extinguishing agent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Once the fire is out, decide between an emergency forced landing and ejection if a landing is impractical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Engine failure without fire: jettison external stores as needed, keep best glide, and attempt a relight if within envelope (see air-restart.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "FIRE signal light illuminated (fed by six DTBG thermal sensors in the engine nacelle) plus Master Caution.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "JPT 700 and JPT 730 deg C exceedance lights illuminated.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Confirm FIRE/JPT/smoke; throttle STOP; fuel shut-off aft; EXT cover up + press; if out, land or eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine failure, no fire",
            "back": "Jettison stores as needed; best glide; relight if in envelope; else forced landing/eject.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "l-39-landing-gear-emergency",
        "module": "l-39",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for a landing gear that will not extend normally on the L-39ZA, using the emergency extension system.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "l-39",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Slow to a safe extension speed and select the normal landing gear control lever down.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the gear does not extend/lock, use the emergency system: set the Emergency Landing Gear Hydraulic Control Lever to ON (aft).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If needed, arm the emergency hydraulic source (main + emergency hydraulic interconnect / RAT) so the emergency lever has pressure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm gear-down indication before the approach; expect degraded braking and plan a full-length runway.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Declare the emergency and land without delay.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Landing Gear Extend caution light and gear indicators do not show three-down after selecting gear down.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic system failure indication (main system pressure low), which can prevent normal extension.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear not down/locked",
            "back": "Slow down; normal lever down; if no lock, Emergency Landing Gear Hydraulic Lever ON (aft); arm emergency hyd source if needed; confirm down; full-length runway.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "m-2000c",
    "name": "M-2000C",
    "shortName": "M-2000C",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-3",
        "title": "Source 3",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "m-2000c-air-restart",
        "module": "m-2000c",
        "title": "Air Restart / In-Flight Relight",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist to relight the M-2000C engine in flight after a flameout, using the windmilling relight flow.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "m-2000c",
          "air",
          "restart",
          "in",
          "flight",
          "relight"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set throttle to IDLE, then press ENGINE SHUTDOWN to move the throttle to OFF/STOP.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm the starter fuel pump is ON (right) and the ignition selector is set to G or D.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Establish about a 20-degree dive to build airspeed (target roughly 300 KIAS) and windmill the engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "When RPM (N) rises past ~13% from windmilling, set the ENGINE RELIGHT switch ON (forward).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Advance the throttle slowly until RPM reaches ~50% N or more.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "When lit, the ENGINE RELIGHT switch resets to OFF on its own; at ~54% N, add power and recover from the dive.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If normal relight fails, consider SEC CALC then SEC CARB emergency modes; keep Tt7 below the ~950 deg C relight limit.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sudden loss of RPM (N), Tt7 turbine temperature, and fuel flow.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Common triggers: sustained inverted flight (fuel starvation after ~15 s), throttling below MIL above ~Mach 1.4, or engine malfunction.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, restart",
            "back": "Throttle OFF; fuel pump ON, ignition G/D; 20 deg dive to ~300 KIAS; at N>13% set RELIGHT ON; throttle up to ~50% N; recover at ~54%.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Normal relight fails",
            "back": "Try SEC CALC, then SEC CARB emergency fuel mode; watch Tt7 < ~950 C.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "m-2000c-ejection",
        "module": "m-2000c",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for abandoning the M-2000C when recovery is no longer viable.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "m-2000c",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the fire light stays illuminated or control is lost, commit to ejection rather than continuing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time allows, reduce speed and wings-level the aircraft, and point it away from friendly/populated areas.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Assume a good posture (upright, head back) and pull the ejection handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "The Mirage's zero-zero seat is designed to work at zero altitude and zero airspeed; do not delay for airspeed if the situation is critical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If workload allows, make a MAYDAY call with position and intentions before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Persistent engine or afterburner fire (SEC or PC fire light stays lit after fuel shutoff).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of controllability, unrecoverable flameout at low altitude, or structural/flight-control failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Commit to eject",
            "back": "Persistent fire or lost control -> wings level, decelerate if able, upright posture, pull handle; zero-zero seat.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "m-2000c-engine-fire-or-failure",
        "module": "m-2000c",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Compact sim checklist for an engine fire (chamber or afterburner) or a flameout/power loss on the single-engine M-2000C.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "m-2000c",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first; identify whether the SEC (engine chamber) or PC (afterburner) fire light is lit.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "SEC fire: throttle to CUTOFF/STOP, then set the Main Fuel Cock / Fuel Shutoff Valve to CLOSED (left).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "SEC fire: if the SEC fire light goes out, you may re-open the fuel shutoff valve (right) and attempt a relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "PC fire: throttle back out of afterburner and confirm the PC indicator is out; set the Afterburner Shutdown switch AFT (afterburner fuel valve closed) and stay off afterburner.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If either fire light stays illuminated, eject as soon as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Flameout without fire: run the air restart / relight procedure (see air-restart.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "SEC fire warning light illuminates for a fire in the main (secondary chamber) engine section.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "PC (Post-Combustion / afterburner) fire warning light illuminates for a fire in the afterburner section.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "SEC fire light",
            "back": "Throttle CUTOFF; fuel shutoff CLOSED; if out, reopen + relight; if it stays lit, eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "PC fire light",
            "back": "Throttle out of afterburner; Afterburner Shutdown AFT; stay off AB; if it stays lit, eject.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout, no fire",
            "back": "Go to air restart / relight flow.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "m-2000c-hydraulic-failure",
        "module": "m-2000c",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for a hydraulic system failure on the M-2000C, based on the two-system layout.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "m-2000c",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; identify which system is low using the dual hydraulic pressure indicators and the Hydraulic System selector.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "System 1 low: expect degraded airbrakes, slats, shock cones, normal gear and wheel brakes; reduce maneuvering and speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "System 2 low: expect degraded emergency gear actuators, nosewheel steering, emergency and parking brakes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Note that fly-by-wire flight control has an emergency (electrical / GAIN CDVE) mode; keep control inputs smooth.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Plan an early recovery to a suitable field; if normal gear extension is affected, use the emergency landing-gear system (see landing-gear-emergency.md).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic Failure advisory light and/or a drop on the dual hydraulic pressure indicators (x10 bar).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Degraded response from the affected system's services (airbrakes, slats, gear, brakes, nosewheel steering).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic advisory / pressure loss",
            "back": "Identify affected system on dual gauges; map lost services; smooth FBW inputs; use emergency gear if System 1 gear is lost; divert.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "m-2000c-landing-gear-emergency",
        "module": "m-2000c",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "major",
        "summary": "Compact sim checklist for a landing gear that will not extend normally on the M-2000C, using the emergency landing-gear system.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "m-2000c",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Slow to a safe gear-extension speed and confirm the normal Landing Gear Lever is selected DOWN.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the gear does not lock down and green indication is missing, use the Emergency Landing Gear Lever.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "The emergency extension is powered by Hydraulic System 2, which feeds the emergency landing-gear actuators, nosewheel steering, and emergency/parking brakes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm gear-down indication (green) before committing to the approach; expect degraded nosewheel steering / braking if System 1 is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Plan a full-length runway, declare the emergency, and land without delay.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear does not indicate three green (down) after selecting the landing gear lever down.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic System 1 failure/advisory: System 1 normally feeds the landing gear, so a System 1 problem can prevent normal extension.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear not down/locked",
            "back": "Slow down; normal lever DOWN; if no green, use Emergency Landing Gear Lever (Hyd 2); confirm green; full-length runway.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mb-339",
    "name": "MB-339",
    "shortName": "MB-339",
    "sources": [
      {
        "id": "official-dcs-mb-339-module-indiafoxtecho",
        "title": "Official DCS: MB-339 module (IndiaFoxtEcho)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-mb-339a-pan-quick-checklist-sydy-v1-1",
        "title": "DCS MB-339A/PAN Quick Checklist (Sydy, v1.1)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "open-flight-school-mb-339-basic-course-checklist",
        "title": "Open Flight School MB-339 Basic Course checklist",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mb-339-air-restart",
        "module": "mb-339",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "MB-339 Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mb-339",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mb-339-ejection",
        "module": "mb-339",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MB-339 Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mb-339",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mb-339-engine-fire-or-failure",
        "module": "mb-339",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MB-339 Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mb-339",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mb-339-landing-gear-emergency",
        "module": "mb-339",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MB-339 Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mb-339",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mi-24p",
    "name": "Mi-24P Hind",
    "shortName": "Mi-24P Hind",
    "sources": [
      {
        "id": "flight-checklist-mi-24p-hind-emergency",
        "title": "FLIGHT Checklist - Mi-24P Hind Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mi-24p-hind",
        "title": "Chuck's Guide - DCS Mi-24P Hind",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mi-24p-autorotation",
        "module": "mi-24p",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Total power loss (both engines) or drivetrain failure in the Mi-24P Hind. The goal is to trade rotor energy for a survivable descent and cushioned touchdown.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-24p",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective immediately to preserve main rotor RPM (NR).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish the autorotative descent and trim the aircraft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Declare a MAYDAY.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Select an into-wind landing area.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Hold roughly 150 km/h through the descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Begin the flare near 75 m AGL to arrest speed and rate of descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Raise collective at about 3-4 m to cushion the touchdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rapid main rotor RPM (NR) decay with loss of both engine power indications.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sinking/yaw with reduced or absent torque; low-rotor warning.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Dual power loss",
            "back": "Collective DOWN; establish autorotation; ~150 km/h; MAYDAY; into-wind area; flare ~75 m; cushion ~3-4 m.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Low rotor RPM",
            "back": "Lower collective further to recover NR before any flare.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-24p-engine-failure",
        "module": "mi-24p",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of one engine in the twin-engine Mi-24P Hind. With one engine running, the aim is to fly away and land under control rather than autorotate. Total (dual) power loss is handled as Autorotation.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-24p",
          "engine",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower collective as needed to protect main rotor RPM (NR) during the transient.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P (autorotation NR-preservation logic)"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the failed engine and close its fuel cock if it will not recover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire (affected-engine isolation)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Apply maximum available power on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire (single-engine handling)"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Maintain single-engine airspeed at or above ETL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire (single-engine handling)"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Declare an emergency and plan a shallow, running landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the second engine also fails, transition immediately to autorotation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Failure / Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One engine's parameters (RPM, temperature, torque) roll back or drop to zero.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Yaw/torque change and a step drop in available power.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "One engine fails",
            "back": "Protect NR; confirm/isolate failed engine; max power good engine; hold ETL; declare; running landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Second engine fails",
            "back": "Collective DOWN; enter autorotation now.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-24p-fire",
        "module": "mi-24p",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine/nacelle fire in the twin-engine Mi-24P Hind. Isolate the burning engine, fight the fire, and recover on the remaining engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-24p",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Close the fuel cock (shutoff valve) for the affected engine immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Discharge the fire extinguisher to the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Apply maximum available power on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Maintain single-engine airspeed at or above ETL (effective translational lift).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Declare an emergency.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Engine Fire"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning for a specific engine; smoke, flame, or abnormal engine temperatures.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Possible power loss or vibration on the affected side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected fuel cock CLOSED; extinguisher DISCHARGE; max power good engine; hold ETL; declare; land now.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire persists",
            "back": "Treat as critical; commit to immediate landing or abandon.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-24p-hydraulic-failure",
        "module": "mi-24p",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of hydraulic boost to the Mi-24P Hind flight controls. Expect much heavier controls, fly smoothly, and set up for a gentle running landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-24p",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Expect greatly increased control forces and brace for the heavier stick.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce speed and avoid abrupt control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Avoid hovering if possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Prefer a running landing over a zero-speed set-down.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land as soon as practical.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sudden increase in control forces; stick/pedals feel heavy and stiff.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure warning or gauge showing low/zero.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic loss",
            "back": "Expect heavy controls; slow down; smooth inputs; no hover; running landing ASAP.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-24p-tail-rotor-or-control-failure",
        "module": "mi-24p",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of tail-rotor thrust or yaw-control authority in the Mi-24P Hind. Use forward airspeed and reduced torque to keep the nose manageable and commit to a running landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-24p",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce collective to minimize torque reaction and the resulting yaw.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the spin becomes uncontrollable, enter autorotation (removes engine torque).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Build/hold airspeed above ETL so the fin provides directional stability.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If still controllable, set up for a running landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Do not attempt a hover; tail-rotor authority is insufficient at low speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land while maintaining forward speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-24P Tail Rotor Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncommanded yaw (typically a nose swing opposite normal torque reaction) not correctable with pedal.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Pedal input has little or no effect.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Tail rotor loss",
            "back": "Reduce collective/torque; hold speed above ETL; no hover; running landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Uncontrolled spin",
            "back": "Enter autorotation to remove engine torque.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mi-8mtv2",
    "name": "Mi-8MTV2",
    "shortName": "Mi-8MTV2",
    "sources": [
      {
        "id": "flight-checklist-mi-8mtv2-emergency",
        "title": "FLIGHT Checklist - Mi-8MTV2 Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mi-8mtv2-html",
        "title": "Chuck's Guide - DCS Mi-8MTV2 (HTML)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mi-8mtv2-pdf",
        "title": "Chuck's Guide - DCS Mi-8MTV2 (PDF)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mi-8mtv2-engine-failure-autorotation",
        "module": "mi-8mtv2",
        "title": "Engine Failure Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of engine power (both engines / total drive loss) in the Mi-8MTV2. Preserve main rotor RPM (NR), fly a stable autorotative descent, and cushion the touchdown.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-8mtv2",
          "engine",
          "failure",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective immediately to maintain main rotor RPM (NR).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish autorotation, targeting about 95% NR.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Declare a MAYDAY.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Select a landing area into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Hold roughly 120-130 km/h glide speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Begin the flare near 50-75 m AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Raise collective at about 2-3 m to cushion the touchdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Failure / Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Main rotor RPM decaying with loss of engine power indications.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sink, yaw, and low-rotor warning; reduced control response if NR bleeds.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Total power loss",
            "back": "Collective DOWN; ~95% NR; 120-130 km/h; MAYDAY; into-wind area; flare 50-75 m; cushion 2-3 m.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Low rotor RPM",
            "back": "Lower collective further to recover NR before the flare.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-8mtv2-fire",
        "module": "mi-8mtv2",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine/nacelle fire in the twin-engine Mi-8MTV2. Isolate and shut down the affected engine, fight the fire, and recover on the remaining engine.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-8mtv2",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Close the fuel cock (shutoff valve) for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Shut down the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Apply maximum available power on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Discharge the fire extinguisher to the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Maintain airspeed at or above ETL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Engine Fire"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning for a specific engine; smoke, flame, or abnormal temperatures.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Possible power loss or vibration on the affected side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Affected fuel cock CLOSED; shut down engine; max power good engine; extinguisher DISCHARGE; hold ETL; land now.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire persists",
            "back": "Treat as critical; commit to immediate landing or abandon.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-8mtv2-hydraulic-or-sas-failure",
        "module": "mi-8mtv2",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of hydraulic boost (and/or stability augmentation, SAS) in the Mi-8MTV2. Expect heavier controls and reduced stability; fly smoothly and land on a full-length surface.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-8mtv2",
          "hydraulic",
          "sas",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check the hydraulic pressure gauge to confirm the failure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Expect increased control forces.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Reduce speed and avoid abrupt inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Plan a landing on a full-length area.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If crewed, have the second pilot assist on the dual controls.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure warning or gauge low/zero.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Noticeably increased control forces; stiffer stick and pedals.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic loss",
            "back": "Confirm on gauge; expect heavy controls; slow down; smooth inputs; full-length landing; crew assist.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "SAS failure",
            "back": "Fly manually, small smooth inputs; treat as reduced stability.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mi-8mtv2-tail-rotor-or-control-failure",
        "module": "mi-8mtv2",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of tail-rotor thrust or yaw authority in the Mi-8MTV2. Use reduced torque and forward airspeed to hold heading, and commit to a running/minimum-speed landing.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mi-8mtv2",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce collective to cut torque reaction and the resulting yaw.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the spin becomes uncontrollable, enter autorotation (removes engine torque).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If still controllable, reduce speed and set up to land.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Head into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Touch down at minimum forward speed (wheeled gear; a slight roll is acceptable).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Shut down immediately after landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Mi-8MTV2 Tail Rotor Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncommanded yaw not correctable with pedal.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Pedal input has little or no effect.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Tail rotor loss",
            "back": "Reduce collective/torque; keep speed up; into wind; land at minimum speed; shut down.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Uncontrolled spin",
            "back": "Enter autorotation to remove engine torque.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-15bis",
    "name": "MiG-15bis",
    "shortName": "MiG-15bis",
    "sources": [
      {
        "id": "flight-checklist-mig-15bis-emergency",
        "title": "FLIGHT Checklist - MiG-15bis Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mig-15bis",
        "title": "Chuck's Guide - DCS MiG-15bis",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-user-files-mig-15bis-detailed-checklist-w-emergency-procedures",
        "title": "DCS User Files - MiG-15bis Detailed Checklist w/ Emergency Procedures",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-15bis-air-restart",
        "module": "mig-15bis",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Relight the MiG-15bis engine in flight after a flameout (not a fire). Establish gliding energy, meet relight conditions, and be ready to commit to a forced landing or ejection if the relight fails.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-15bis",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Establish best glide, about 340-380 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Confirm no fire before attempting a relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire (fire = do not relight)"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Throttle to IDLE, then attempt the relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Declare a MAYDAY with position.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Jettison drop tanks if fitted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Identify a landing area while the relight is attempted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If no relight above about 500 m AGL, eject; otherwise fly a forced landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine RPM/EGT decaying to windmill values with no fire indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust with the throttle still advanced.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout relight",
            "back": "Glide 340-380 km/h; confirm no fire; throttle IDLE then relight; MAYDAY; jettison tanks; land or eject above ~500 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-ejection",
        "module": "mig-15bis",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Abandon the MiG-15bis when the aircraft is unrecoverable (persistent fire, no relight, loss of control). The early ejection seat has limited performance, so altitude and timing matter.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-15bis",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Declare a MAYDAY before leaving the aircraft, if time permits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison the canopy (pull the canopy jettison handle).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Eject; minimum altitude about 200 m AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the seat is unavailable, release the harness and bail out manually.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "After separating from the aircraft, pull the parachute ripcord.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire that will not go out, or a failed relight with no landing option.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control or structural failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Abandon aircraft",
            "back": "MAYDAY (if time); jettison canopy; eject (>~200 m AGL); manual bailout if seat fails; ripcord after clear.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-engine-fire-or-failure",
        "module": "mig-15bis",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine fire or engine failure (flameout / power loss) on the single-engine MiG-15bis. Secure a fire, or preserve gliding energy and attempt a relight, then land or eject.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-15bis",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fire: throttle to IDLE, then OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Fire: close both fuel cocks.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Failure: hold best glide, about 340-380 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Declare a MAYDAY (guard frequency) with position.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Jettison drop tanks if fitted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Failure: attempt a relight (see Air Restart); Fire: do not relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Identify a landing area; if fire is out or a relight succeeds, fly a forced landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Forced Landing"
              }
            ]
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Eject if the fire continues, or if no relight, while above about 500 m AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire: fire warning, smoke/flame, rising or abnormal engine temperatures.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Failure: RPM/EGT rollback, loss of thrust, no response to throttle.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Throttle IDLE then OFF; both fuel cocks CLOSED; MAYDAY; jettison tanks; land if out, eject if it persists (>500 m).",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout",
            "back": "Glide 340-380 km/h; MAYDAY; jettison tanks; attempt relight; land or eject above ~500 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-hydraulic-failure",
        "module": "mig-15bis",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-15bis Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-landing-gear-emergency",
        "module": "mig-15bis",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-15bis Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-15bis-fc",
    "name": "MiG-15bis FC",
    "shortName": "MiG-15bis FC",
    "sources": [
      {
        "id": "flight-checklist-mig-15bis-emergency",
        "title": "FLIGHT Checklist - MiG-15bis Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mig-15bis",
        "title": "Chuck's Guide - DCS MiG-15bis",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-15bis-fc-ejection",
        "module": "mig-15bis-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Abandon the Flaming Cliffs MiG-15bis when unrecoverable (persistent fire, no relight, loss of control). Same early-seat limits as the full-fidelity airframe; executed via the FC ejection keybind.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-15bis-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Declare a MAYDAY before leaving the aircraft, if time permits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Eject (FC ejection keybind; canopy jettison and seat fire in sequence).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Minimum altitude about 200 m AGL, wings-level where possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Bailout / Ejection"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire that will not go out, or a failed relight with no landing option.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control or structural failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Abandon aircraft",
            "back": "MAYDAY if time; eject (keybind); min ~200 m AGL, wings-level.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-fc-engine-fire-or-failure",
        "module": "mig-15bis-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine fire or flameout on the Flaming Cliffs MiG-15bis (single engine). Same airframe logic as the full-fidelity module, executed with FC keybinds rather than clickable switches.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-15bis-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fire: throttle to OFF and shut off fuel (FC engine-off / fuel keybind).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Flameout: hold best glide, about 340-380 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Declare a MAYDAY with position.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Jettison drop tanks if fitted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Flameout only: attempt a relight; a fire means do NOT relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Fly a forced landing if the fire is out or the relight succeeds.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Forced Landing"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Eject if the fire persists or no relight, while above about 500 m AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-15bis Engine Fire / Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire: fire warning, smoke/flame, abnormal engine temperature.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Flameout: RPM/EGT rollback, loss of thrust, no throttle response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Throttle OFF/fuel off (keybind); MAYDAY; jettison tanks; land if out, eject if persists (>500 m).",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Flameout",
            "back": "Glide 340-380 km/h; MAYDAY; jettison; attempt relight; land or eject above ~500 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-fc-flight-control-damage",
        "module": "mig-15bis-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-15bis FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-15bis-fc-landing-gear-emergency",
        "module": "mig-15bis-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-15bis FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-19p",
    "name": "MiG-19P",
    "shortName": "MiG-19P",
    "sources": [
      {
        "id": "flight-checklist-mig-19p-emergency",
        "title": "FLIGHT Checklist - MiG-19P Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-dcs-mig-19p",
        "title": "Chuck's Guide - DCS MiG-19P",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "official-dcs-mig-19p-flight-manual-razbam-ed",
        "title": "Official DCS: MiG-19P Flight Manual (RAZBAM/ED)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-19p-air-restart",
        "module": "mig-19p",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Relight a flamed-out engine on the MiG-19P in flight. With the aircraft's poor glide ratio, manage altitude carefully and restart one engine at a time.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-19p",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Establish best glide, about 400 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Move the affected throttle(s) OFF, then to IDLE to set up the restart.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Attempt the restart one engine at a time.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Declare a MAYDAY and squawk 7700.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If no relight below about 2,000 m AGL, EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "One or both engines rolled back to windmill RPM with no fire indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of thrust with throttles advanced; fuel available.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "In-air restart",
            "back": "Glide ~400 km/h; throttle OFF then IDLE; restart one at a time; MAYDAY 7700; eject if no relight below ~2,000 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-19p-ejection",
        "module": "mig-19p",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Abandon the MiG-19P when the aircraft is unrecoverable (persistent fire, no relight, loss of control). The early seat needs altitude and some speed, so do not delay the decision.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-19p",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Make a MAYDAY call if time permits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Ejection"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time permits, orient into wind and wings-level.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Ejection"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Ejection"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Minimum altitude about 150 m in level flight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Ejection"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below about 2,000 m, eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Ejection"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire that will not go out, or a failed dual-engine relight with no landing option.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, especially below about 2,000 m AGL.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Abandon aircraft",
            "back": "MAYDAY if time; into wind/wings-level if time; pull handle; min ~150 m level; if uncontrolled below ~2,000 m, eject now.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-19p-engine-fire-or-failure",
        "module": "mig-19p",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Engine fire or engine failure on the twin-engine MiG-19P. Isolate a single-engine fire and recover on the good engine; handle dual failure as a poor-glide-ratio deadstick with a restart attempt or ejection.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-19p",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Single-engine fire: move the affected throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single-engine fire: activate the fire extinguisher.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Single-engine: hold single-engine airspeed at or above ~350 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Single-engine: land as soon as possible on the remaining engine; eject if the fire persists.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Engine Fire - Single Engine"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Dual failure: hold best glide, about 400 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Dual failure: throttles OFF then IDLE, attempt restart one engine at a time (see Air Restart).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Dual failure: MAYDAY, squawk 7700; if no relight below ~2,000 m, EJECT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Dual Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Single-engine fire: fire warning, smoke/flame, abnormal temperatures on one engine.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Failure: RPM/EGT rollback on one or both engines; asymmetric yaw with one engine out.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine fire",
            "back": "Affected throttle OFF; extinguisher; hold ~350 km/h; land soon; eject if fire persists.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual engine failure",
            "back": "Glide ~400 km/h; throttles OFF then IDLE; restart one at a time; MAYDAY 7700; eject if no relight below ~2,000 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-19p-hydraulic-failure",
        "module": "mig-19p",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Loss of hydraulic boost to the MiG-19P flight controls. Expect heavy, manual-reversion control forces; slow down, fly gently, and land straight-in without delay.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-19p",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check hydraulic pressure to confirm the failure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Expect manual-reversion heavy controls.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Reduce airspeed (about 400 km/h maximum).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Avoid aggressive control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land immediately, straight-in.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, MiG-19P Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure warning or gauge low/zero.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Controls become heavy and stiff (manual reversion).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic loss",
            "back": "Confirm on gauge; expect heavy manual controls; slow to ~400 km/h; smooth inputs; land straight-in now.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-19p-landing-gear-emergency",
        "module": "mig-19p",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-19P Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-19p",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-21bis",
    "name": "MiG-21bis",
    "shortName": "MiG-21bis",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-21bis-air-restart",
        "module": "mig-21bis",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-21bis",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set and hold airspeed in the relight band, roughly 400-500 km/h for the best windmill relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Zoom or trade altitude to buy time and reach the relight airspeed if needed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Throttle OFF, then to IDLE to reset before the relight attempt.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Use the start system to attempt the relight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If no relight by roughly 3,000 m, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "The MiG-21 glides poorly - decide early between relight, forced landing, and ejection.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM and EGT decaying to windmill values, loss of thrust, silence/quieting of the engine.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "No fire indication (if fire is present, see Engine Fire / Failure).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, no fire",
            "back": "Hold ~400-500 km/h; zoom for time; throttle OFF then IDLE; start system for relight; eject by ~3,000 m if no light.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-21bis-ejection",
        "module": "mig-21bis",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-21bis",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Commit to ejection and pull the KM-1 seat handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Respect the seat envelope: roughly 100 m altitude at 200 km/h as a usable minimum.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If time permits, orient into wind with wings level before firing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time permits, make a MAYDAY call.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below roughly 2,000 m, eject immediately - do not troubleshoot.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Altitude decaying toward the seat envelope limit.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Decision to eject",
            "back": "Pull KM-1 handle; if time, into wind + wings level + MAYDAY; if uncontrolled below ~2,000 m, eject immediately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-21bis-engine-fire-or-failure",
        "module": "mig-21bis",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-21bis",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the jet first: hold attitude and airspeed, confirm the indication is real.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle of the affected engine to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Close the fuel shutoff.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Activate the fire extinguisher.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the fire persists or control is lost, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If control is retained, declare MAYDAY and squawk 7700.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning, engine-bay fire indication, or visible flame/smoke.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rapid RPM/EGT divergence, thrust loss, or abnormal engine noise/vibration.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Confirm fire; affected throttle OFF; fuel shutoff OFF; fire extinguisher ACTIVATE; eject if it persists; else MAYDAY + squawk 7700.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Fire persists / control lost",
            "back": "Eject before the jet departs controlled flight; poor glide gives little margin.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-21bis-hydraulic-failure",
        "module": "mig-21bis",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-21bis",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Check hydraulic pressure on both systems and identify which has failed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Expect reduced control response if a single system is lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If control boost is lost, fly carefully on the remaining/manual reversion path.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Reduce airspeed; hold roughly 500 km/h maximum.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land immediately with a straight-in approach.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure warning or gauge decay on one or both systems.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Heavier, sluggish, or degraded control response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic failure",
            "back": "Check both systems; expect reduced control; fly carefully; hold <=500 km/h; land immediately straight-in.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-21bis-landing-gear-emergency",
        "module": "mig-21bis",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-21bis Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-21bis",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-29-fc",
    "name": "MiG-29 FC",
    "shortName": "MiG-29 FC",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-29-fc-ejection",
        "module": "mig-29-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29 FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Commit to ejection and pull the handle on the K-36DM seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "The K-36DM functions at zero altitude and zero speed (zero-zero capable).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Both the overhead and lower handles are available.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time allows, orient into wind with wings level.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below roughly 6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Altitude decaying while control is in doubt.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Decision to eject",
            "back": "Pull K-36DM handle (zero-zero capable); if time, into wind + wings level; if uncontrolled below ~6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29-fc-engine-fire-or-failure",
        "module": "mig-29-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the affected engine; set that throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Activate the fire extinguisher for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Maintain roughly 200+ knots.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fire continues, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Otherwise recover and land on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Maintain roughly 250 knots for the best windmill speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Trade altitude for airspeed to hold windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-10",
            "kind": "action",
            "text": "Set throttles off, then to idle before the restart attempt.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-11",
            "kind": "action",
            "text": "Attempt a single-engine restart.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-12",
            "kind": "action",
            "text": "If no relight by roughly 10,000 ft, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-13",
            "kind": "action",
            "text": "Transmit MAYDAY and squawk 7700.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning for a specific engine, or visible flame/smoke.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM/EGT divergence, thrust loss on one or both engines, or asymmetric yaw with a single-engine failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine fire",
            "back": "Affected throttle OFF; fire extinguisher; hold 200+ kt; eject if fire persists; else land on the good engine.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual flameout",
            "back": "Hold ~250 kt windmill; trade altitude; throttles off then idle; attempt restart; eject by ~10,000 ft if no light; MAYDAY + squawk 7700.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29-fc-flight-control-damage",
        "module": "mig-29-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29-fc-landing-gear-emergency",
        "module": "mig-29-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29 FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-29a",
    "name": "MiG-29A / MiG-29 family",
    "shortName": "MiG-29A / MiG-29",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-29a-ejection",
        "module": "mig-29a",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29A / MiG-29 family Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29a",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Commit to ejection and pull the handle on the K-36DM seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "The K-36DM functions at zero altitude and zero speed (zero-zero capable).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Both the overhead and lower handles are available.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time allows, orient into wind with wings level.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below roughly 6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Altitude decaying while control is in doubt.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Decision to eject",
            "back": "Pull K-36DM handle (zero-zero capable); if time, into wind + wings level; if uncontrolled below ~6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29a-engine-fire-or-failure",
        "module": "mig-29a",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29A / MiG-29 family Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29a",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the affected engine; set that throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Activate the fire extinguisher for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Maintain roughly 200+ knots.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fire continues, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Otherwise recover and land on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Maintain roughly 250 knots for the best windmill speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Trade altitude for airspeed to hold windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-10",
            "kind": "action",
            "text": "Set throttles off, then to idle before the restart attempt.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-11",
            "kind": "action",
            "text": "Attempt a single-engine restart.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-12",
            "kind": "action",
            "text": "If no relight by roughly 10,000 ft, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-13",
            "kind": "action",
            "text": "Transmit MAYDAY and squawk 7700.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning for a specific engine, or visible flame/smoke.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM/EGT divergence, thrust loss on one or both engines, or asymmetric yaw with a single-engine failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine fire",
            "back": "Affected throttle OFF; fire extinguisher; hold 200+ kt; eject if fire persists; else land on the good engine.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual flameout",
            "back": "Hold ~250 kt windmill; trade altitude; throttles off then idle; attempt restart; eject by ~10,000 ft if no light; MAYDAY + squawk 7700.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29a-flight-control-damage",
        "module": "mig-29a",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29A / MiG-29 family Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29a",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29a-landing-gear-emergency",
        "module": "mig-29a",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29A / MiG-29 family Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29a",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mig-29s-fc",
    "name": "MiG-29S FC",
    "shortName": "MiG-29S FC",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mig-29s-fc-ejection",
        "module": "mig-29s-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29S FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29s-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Commit to ejection and pull the handle on the K-36DM seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "The K-36DM functions at zero altitude and zero speed (zero-zero capable).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Both the overhead and lower handles are available.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If time allows, orient into wind with wings level.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If uncontrolled below roughly 6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable departure, a fire that will not clear, or an unavoidable impact.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Altitude decaying while control is in doubt.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Decision to eject",
            "back": "Pull K-36DM handle (zero-zero capable); if time, into wind + wings level; if uncontrolled below ~6,000 ft, eject immediately.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29s-fc-engine-fire-or-failure",
        "module": "mig-29s-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29S FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mig-29s-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the affected engine; set that throttle to OFF.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Activate the fire extinguisher for the affected engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Maintain roughly 200+ knots.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If the fire continues, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Otherwise recover and land on the remaining engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Action",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "---",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-8",
            "kind": "action",
            "text": "Maintain roughly 250 knots for the best windmill speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-9",
            "kind": "action",
            "text": "Trade altitude for airspeed to hold windmill RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-10",
            "kind": "action",
            "text": "Set throttles off, then to idle before the restart attempt.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-11",
            "kind": "action",
            "text": "Attempt a single-engine restart.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-12",
            "kind": "action",
            "text": "If no relight by roughly 10,000 ft, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-13",
            "kind": "action",
            "text": "Transmit MAYDAY and squawk 7700.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning for a specific engine, or visible flame/smoke.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM/EGT divergence, thrust loss on one or both engines, or asymmetric yaw with a single-engine failure.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single-engine fire",
            "back": "Affected throttle OFF; fire extinguisher; hold 200+ kt; eject if fire persists; else land on the good engine.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual flameout",
            "back": "Hold ~250 kt windmill; trade altitude; throttles off then idle; attempt restart; eject by ~10,000 ft if no light; MAYDAY + squawk 7700.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29s-fc-flight-control-damage",
        "module": "mig-29s-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29S FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29s-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mig-29s-fc-landing-gear-emergency",
        "module": "mig-29s-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-29S FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29s-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mirage-f1",
    "name": "Mirage F1",
    "shortName": "Mirage F1",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mirage-f1-air-restart",
        "module": "mirage-f1",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mirage-f1",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Trade speed for altitude via a zoom to buy time.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish best glide speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set the throttle to idle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Attempt an engine relight via ignition/airstart within the relight envelope.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Confirm control power via hydraulics / RAT.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If no relight by the minimum altitude, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM and temperature decaying to windmill values, thrust loss, engine spooling down.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "No fire indication (if fire is present, see Engine Fire / Failure).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Flameout, no fire",
            "back": "Zoom for time; best glide; throttle idle; ignition/airstart relight; confirm hydraulics/RAT; eject at min altitude if no light.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mirage-f1-ejection",
        "module": "mirage-f1",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mirage-f1",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If able, reduce speed and altitude toward a survivable ejection state.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Assume an upright body position: head back, feet on the rests.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Hold a firm position through seat firing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "After chute deployment, steer clear of the wreckage.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Prepare harness releases and survival kit before landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control, unrecoverable departure, fire that will not clear, or an unavoidable impact.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Altitude/energy decaying toward the seat envelope limit.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Decision to eject",
            "back": "If able, slow/descend; head back, feet on rests; pull handle; hold firm; after chute, steer clear + prep releases.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mirage-f1-engine-fire-or-failure",
        "module": "mirage-f1",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mirage-f1",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce throttle to idle and assess the indication.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Close the LP fuel cock (coupe-feu) on the affected side.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Discharge the fire extinguisher.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Turn the fuel pumps off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Trade speed for altitude to establish a glide.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If the fire continues or control is lost, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning/light, visible flame or smoke, or engine-bay overheat indication.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Thrust loss, RPM/temperature divergence, or abnormal engine noise.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Throttle idle; close LP fuel cock (coupe-feu); discharge extinguisher; fuel pumps off; zoom to glide; eject if fire persists.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mirage-f1-hydraulic-failure",
        "module": "mirage-f1",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "mirage-f1",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Identify the affected system from the warning panel.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce airspeed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm the standby/emergency hydraulics are activated.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Use emergency gear extension if the normal system is unavailable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Avoid high-G and abrupt control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Plan a straight-in approach and expect a longer landing roll.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic warning on the panel, pressure gauge decay, or degraded/heavier control response.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Possible loss of normal gear, flaps, or wheel braking depending on the affected system.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic failure",
            "back": "Identify system on warning panel; reduce speed; confirm standby/emergency hydraulics; emergency gear if needed; no high-G; straight-in, long roll.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "mirage-f1-landing-gear-emergency",
        "module": "mirage-f1",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mirage F1 Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mirage-f1",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "mosquito-fb-vi",
    "name": "Mosquito FB VI",
    "shortName": "Mosquito FB VI",
    "sources": [
      {
        "id": "source-1",
        "title": "Source 1",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source-2",
        "title": "Source 2",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "mosquito-fb-vi-cooling-management",
        "module": "mosquito-fb-vi",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Mosquito FB VI Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mosquito-fb-vi",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mosquito-fb-vi-engine-failure-forced-landing",
        "module": "mosquito-fb-vi",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mosquito FB VI Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mosquito-fb-vi",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mosquito-fb-vi-engine-overheat-and-power-loss",
        "module": "mosquito-fb-vi",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Mosquito FB VI Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mosquito-fb-vi",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "mosquito-fb-vi-spin-recovery",
        "module": "mosquito-fb-vi",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Mosquito FB VI Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mosquito-fb-vi",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "oh-58d",
    "name": "OH-58D Kiowa Warrior",
    "shortName": "OH-58D Kiowa Warrior",
    "sources": [
      {
        "id": "flight-checklist-oh-58d-kiowa-emergency",
        "title": "FLIGHT Checklist - OH-58D Kiowa Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-rotorcraft-power-loss",
        "title": "Shared - Rotorcraft Power Loss",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-oh-58d-early-release-manual-thread",
        "title": "ED OH-58D early-release manual thread",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "real-aircraft-tm-1-1520-248-10",
        "title": "Real-aircraft TM 1-1520-248-10",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "oh-58d-engine-failure-autorotation",
        "module": "oh-58d",
        "title": "Engine Failure Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "OH-58D Kiowa Warrior Engine Failure Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "oh-58d",
          "engine",
          "failure",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective immediately to arrest NR decay and enter autorotation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set an autorotative attitude and hold roughly 60-70 KIAS with cyclic.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Keep the aircraft in trim with pedals to preserve rotor energy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Keep NR inside the green range throughout the descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Pick a landing area into wind and transmit MAYDAY.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Flare at roughly 75-100 ft, level, then cushion touchdown with remaining collective.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sudden loss of engine torque with rotor RPM (NR) starting to droop.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Left/right yaw change as anti-torque demand drops, plus engine-out audio/caption.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure in flight",
            "back": "Collective down now; 60-70 KIAS; trim; NR in green; pick field; flare ~75-100 ft; cushion.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "NR drooping",
            "back": "Add more collective-down; unload; protect rotor RPM before anything else.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "oh-58d-fire",
        "module": "oh-58d",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "OH-58D Kiowa Warrior Fire checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "oh-58d",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Close the throttle (engine to OFF) to cut fuel to the fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Turn the fuel boost off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Turn battery and generators off to remove electrical ignition sources.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Land immediately; treat as a land-now emergency, not a troubleshoot.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Once down, evacuate the crew.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning/caption, smoke, or visible flame.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Abnormal engine temperature or torque with a fire indication.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire in flight",
            "back": "Throttle OFF; fuel boost OFF; battery/gen OFF; land immediately; evacuate.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine shut for fire",
            "back": "Fly it down as an autorotation; protect NR; nearest survivable spot.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "oh-58d-hydraulic-or-sas-failure",
        "module": "oh-58d",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "OH-58D Kiowa Warrior Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "oh-58d",
          "hydraulic",
          "sas",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce airspeed to lower control loads and workload.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Anticipate higher control forces and fly smoothly.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Check and cycle the SCAS/boost per the module's controls.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Avoid abrupt or large control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land as soon as practical at a suitable site.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure - SCAS / Boost Loss"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Heavier or stiffer cyclic/collective forces than normal.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caption or SCAS/boost failure indication.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic / SCAS loss",
            "back": "Slow down; expect heavy controls; cycle SCAS; no abrupt inputs; land soon.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "oh-58d-tail-rotor-or-control-failure",
        "module": "oh-58d",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "OH-58D Kiowa Warrior Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "oh-58d",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce torque to limit the yaw: close the throttle as needed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce collective/power to cut torque reaction.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Maintain airspeed above ETL so the fuselage weathervanes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Enter autorotation to remove main-rotor torque.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Touch down slightly nose-low with forward speed (running landing).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure - Loss of Anti-Torque"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncommanded yaw (typically a nose swing) that pedals cannot correct.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of anti-torque authority, especially at high power / low airspeed.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Loss of anti-torque",
            "back": "Cut torque (throttle/collective); keep speed above ETL; autorotate; run it on nose-low.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "p-47d",
    "name": "P-47D Thunderbolt",
    "shortName": "P-47D Thunderbolt",
    "sources": [
      {
        "id": "flight-checklist-p-47d-thunderbolt-emergency",
        "title": "FLIGHT Checklist - P-47D Thunderbolt Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-p-47d-thunderbolt",
        "title": "Chuck's Guide - P-47D Thunderbolt",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-warbird-engine-overheat",
        "title": "Shared - Warbird Engine Overheat",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-official-p-47d-flight-manual-pdf",
        "title": "ED official P-47D flight manual PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-p-47d-full-pdf",
        "title": "Chuck's Guide P-47D full PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "p-47d-cooling-management",
        "module": "p-47d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "high",
        "summary": "P-47D Thunderbolt Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "p-47d",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Open the cowl flaps to increase cooling airflow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce power to lower heat generation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Enrich the mixture for additional internal cooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Increase airspeed and stop climbing to improve cooling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Monitor temperatures; if they will not come down, plan to land.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "CHT or oil temperature drifting toward the top of the normal range.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sustained high power at low airspeed, especially in a climb.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Temps rising",
            "back": "Cowl flaps open; reduce power; mixture rich; speed up; stop climb; monitor.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "p-47d-engine-failure-forced-landing",
        "module": "p-47d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-47D Thunderbolt Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "p-47d",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set best glide, about 160-180 MPH, and trim.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Attempt a restart: switch to an alternate/fullest tank, boost pump on, mixture full rich, mags on both, throttle advanced gently.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If no restart, identify a suitable landing field into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "For a forced/wheels-up landing, secure the engine: fuel off, mixture idle cut-off, ignition off.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing / Wheels-Up"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Configure with flaps for the approach and lower the gear only when the field is assured.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight / Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land at minimum safe speed; consider wheels-up on unprepared surfaces.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing / Wheels-Up"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of engine power, severe roughness, or a failed restart.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Falling manifold pressure/RPM with no throttle response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure",
            "back": "Best glide ~160-180 MPH; try restart (tank/boost/mixture/mags/throttle); field if none.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Committed forced landing",
            "back": "Fuel OFF; mixture idle cut-off; ignition OFF; flaps; gear only if field assured; land slow / wheels-up if rough.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "p-47d-engine-overheat-and-power-loss",
        "module": "p-47d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-47D Thunderbolt Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "p-47d",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve airspeed/energy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce power to lower engine stress if CHT/oil is high.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Open the cowl flaps to increase cooling airflow.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Enrich the mixture and increase airspeed to help cool the engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Discontinue any climb and level or descend.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Overheating"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If power is failing, set best glide (about 160-180 MPH) and attempt a restart: alternate tank, boost pump on, mixture full rich, mags both, throttle advanced gently.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If temps/power do not stabilize, pick a field and commit to a landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - In Flight"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Cylinder head temperature (CHT) or oil temperature climbing beyond the normal band.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Power loss, roughness, or reduced manifold pressure/RPM response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "CHT / oil high",
            "back": "Reduce power; cowl flaps open; mixture rich; speed up; stop climbing; monitor.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Power failing",
            "back": "Best glide ~160-180 MPH; alternate tank; boost on; mixture rich; mags both; gentle throttle; field if no restart.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "p-47d-spin-recovery",
        "module": "p-47d",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-47D Thunderbolt Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "p-47d",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Departure from controlled flight with autorotative yaw/roll (nose drops, aircraft rotates).",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Rapid, stabilized rotation with high sink and low, stalled airspeed.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "p-51d",
    "name": "P-51D Mustang",
    "shortName": "P-51D Mustang",
    "sources": [
      {
        "id": "flight-checklist-p-51d-mustang-emergency",
        "title": "FLIGHT Checklist - P-51D Mustang Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-p-51d-mustang",
        "title": "Chuck's Guide - P-51D Mustang",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-warbird-engine-overheat",
        "title": "Shared - Warbird Engine Overheat",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "research-handoff-emergproc-md",
        "title": "Research handoff (emergproc.md)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-official-p-51d-flight-manual-pdf",
        "title": "ED official P-51D flight manual PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-p-51d-full-pdf",
        "title": "Chuck's Guide P-51D full PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "p-51d-cooling-management",
        "module": "p-51d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "high",
        "summary": "P-51D Mustang Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "p-51d",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Coolant (glycol) or oil temperature drifting toward the top of the normal range.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Sustained high power at low airspeed, especially in a climb or prolonged combat.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      },
      {
        "id": "p-51d-engine-failure-forced-landing",
        "module": "p-51d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-51D Mustang Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "p-51d",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set best glide, about 155 MPH, and trim.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Attempt a restart: reposition the fuel selector to a good tank, mixture full rich, carburetor heat as needed, primer locked, magnetos both.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the restart fails, declare the emergency and pick a field into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Forced Landing"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Drop external tanks if equipped.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Lower the gear only when the field is assured; approach around 120-130 MPH with flaps.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Land tail-low at minimum safe speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of power, severe roughness, rising coolant/oil temperature, or a failed restart.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Falling manifold pressure/RPM with no throttle response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure",
            "back": "Best glide ~155 MPH; restart (fuel selector/mixture/carb heat/primer/mags); field if none.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Committed forced landing",
            "back": "Drop tanks; into wind; gear only if field assured; ~120-130 MPH with flaps; tail-low, minimum speed.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "p-51d-engine-overheat-and-power-loss",
        "module": "p-51d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-51D Mustang Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-checked",
        "tags": [
          "p-51d",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and preserve energy.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce power if temperature or engine roughness is developing.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Research handoff; Chuck's Engine Operation & Limits"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Open radiator/coolant controls as required.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Research handoff; Chuck's Engine Operation & Limits"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Check mixture, prop RPM, fuel pressure, and fuel selector per current configuration.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Turn toward a suitable landing area or runway.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If power continues to decay, set best glide (about 155 MPH) and commit to a forced landing.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Forced Landing"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Before touchdown, configure for a survivable landing and secure the engine as time permits.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "note",
            "text": "Coolant/oil temperature rising beyond the normal range.",
            "verification": "source-checked"
          },
          {
            "level": "note",
            "text": "Engine roughness, power loss, smoke, or pressure abnormalities.",
            "verification": "source-checked"
          }
        ],
        "flashcards": [
          {
            "front": "Temps rising",
            "back": "Reduce power; open coolant/radiator; preserve energy; monitor.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "Power loss / diagnose",
            "back": "Mixture, prop RPM, fuel pressure, fuel selector, engine response.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "Forced landing",
            "back": "If temp/power will not stabilize, ~155 MPH best glide, pick field, land.",
            "verification": "source-checked",
            "citations": []
          }
        ]
      },
      {
        "id": "p-51d-spin-recovery",
        "module": "p-51d",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "P-51D Mustang Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "p-51d",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Departure from controlled flight with autorotative yaw/roll (nose drops, aircraft rotates).",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Stabilized rotation with high sink and low, stalled airspeed.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "sa342",
    "name": "SA342 Gazelle",
    "shortName": "SA342 Gazelle",
    "sources": [
      {
        "id": "flight-checklist-sa342-gazelle-emergency",
        "title": "FLIGHT Checklist - SA342 Gazelle Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-sa-342-gazelle",
        "title": "Chuck's Guide - SA-342 Gazelle",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-rotorcraft-power-loss",
        "title": "Shared - Rotorcraft Power Loss",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-sa-342-full-pdf",
        "title": "Chuck's Guide SA-342 full PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "sa342-engine-failure-autorotation",
        "module": "sa342",
        "title": "Engine Failure Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "SA342 Gazelle Engine Failure Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "sa342",
          "engine",
          "failure",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower the collective immediately to maintain NR and enter autorotation.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish a stable autorotative descent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Declare MAYDAY with position.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose a landing area into wind and hold roughly 100-120 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Begin the flare around 30-50 m AGL.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Raise collective near 2 m AGL to cushion the touchdown.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Autorotation"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of engine power/torque with rotor RPM (NR) beginning to droop.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine-out warning and yaw change as anti-torque demand falls.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure in flight",
            "back": "Collective down; stabilize auto; MAYDAY; ~100-120 km/h into wind; flare 30-50 m; cushion at 2 m.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "sa342-fire",
        "module": "sa342",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "SA342 Gazelle Fire checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "sa342",
          "fire"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Close the throttle immediately to cut power/fuel to the fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Close the fuel cock.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Discharge the fire extinguisher if fitted.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Enter autorotation immediately (engine is being shut down).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Declare MAYDAY and select a landing area for a forced landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning/caption, smoke, or visible flame.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Abnormal engine parameters accompanying a fire indication.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Throttle closed; fuel cock closed; extinguisher if fitted; autorotate; MAYDAY; forced landing.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "sa342-hydraulic-or-sas-failure",
        "module": "sa342",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "high",
        "summary": "SA342 Gazelle Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "sa342",
          "hydraulic",
          "sas",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Expect and prepare for increased control forces.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Avoid abrupt control inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Reduce speed to roughly 100 km/h for controllable handling.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Land at the nearest suitable area.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Prefer a running landing over a hover.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Increased control forces on cyclic and collective.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic caption/warning.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Hydraulic failure",
            "back": "Expect heavy controls; no abrupt inputs; ~100 km/h; nearest site; run it on.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "sa342-tail-rotor-or-control-failure",
        "module": "sa342",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "SA342 Gazelle Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "sa342",
          "tail",
          "rotor",
          "control",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Reduce collective to lower torque reaction.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Increase speed above roughly 100 km/h so the fuselage weathervanes.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Avoid hovering.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Execute a running landing into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Prefer a power-off landing if pitch/heading control allows, and land immediately.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Tail Rotor Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncommanded yaw not correctable with pedals.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of anti-torque (fenestron) authority, worst at low speed / high power.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Loss of anti-torque",
            "back": "Reduce collective; keep speed >~100 km/h; no hover; run it on into wind; power-off if able.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "spitfire-lf-mk-ix",
    "name": "Spitfire LF Mk IX",
    "shortName": "Spitfire LF Mk",
    "sources": [
      {
        "id": "flight-checklist-spitfire-lf-mk-ix-emergency",
        "title": "FLIGHT Checklist - Spitfire LF Mk IX Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-spitfire-lf-mk-ix",
        "title": "Chuck's Guide - Spitfire LF Mk IX",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-warbird-engine-overheat",
        "title": "Shared - Warbird Engine Overheat",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "chuck-s-guide-spitfire-full-pdf",
        "title": "Chuck's Guide Spitfire full PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "spitfire-lf-mk-ix-cooling-management",
        "module": "spitfire-lf-mk-ix",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "high",
        "summary": "Spitfire LF Mk IX Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "spitfire-lf-mk-ix",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Coolant (glycol) or oil temperature drifting toward the top of the normal range.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Prolonged ground running or a sustained low-speed climb (classic Spitfire overheat triggers).",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      },
      {
        "id": "spitfire-lf-mk-ix-engine-failure-forced-landing",
        "module": "spitfire-lf-mk-ix",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Spitfire LF Mk IX Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "spitfire-lf-mk-ix",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Set best glide, around 150 MPH, and trim.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Attempt a restart: switch fuel tanks, mixture rich, check carburetor air, confirm the primer is locked, check magnetos.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If the restart fails, declare MAYDAY and select a suitable field into wind.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure / Forced Landing"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Lower the landing gear when the field is assured.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Apply full flaps below 140 MPH and approach at 90-95 MPH.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Touch down tail-low at minimum safe speed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Forced Landing"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of power, severe roughness, rising coolant/oil temperature, or a failed restart.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Falling boost/RPM with no throttle response.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine failure",
            "back": "Best glide ~150 MPH; restart (tanks/mixture/carb air/primer/mags); field if none.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Committed forced landing",
            "back": "MAYDAY; into wind; gear when field assured; full flaps <140 MPH; approach 90-95; tail-low.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "spitfire-lf-mk-ix-engine-overheat-and-power-loss",
        "module": "spitfire-lf-mk-ix",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Spitfire LF Mk IX Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "spitfire-lf-mk-ix",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and preserve airspeed/energy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce power to lower engine stress if temperature is rising.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow; Chuck's Engine Operation & Limits"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Open the radiator/coolant controls and increase airspeed to improve cooling.",
            "verification": "cross-check",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Check mixture, prop/RPM, fuel, and temperatures.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared warbird flow; FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If power is failing, set best glide (~150 MPH) and attempt a restart: switch tanks, mixture rich, carb air, primer locked, magnetos.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If temperature/power will not stabilize, pick a field and commit to a forced landing.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant (glycol) or oil temperature rising beyond the normal range - the Spitfire overheats quickly on the ground and in sustained climbs.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine roughness, power loss, smoke, or pressure abnormalities.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Temps rising",
            "back": "Reduce power; open coolant/radiator; speed up; monitor temps.",
            "verification": "cross-check",
            "citations": []
          },
          {
            "front": "Power failing",
            "back": "Best glide ~150 MPH; restart (tanks/mixture/carb air/primer/mags); field if none.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "spitfire-lf-mk-ix-spin-recovery",
        "module": "spitfire-lf-mk-ix",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Spitfire LF Mk IX Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "spitfire-lf-mk-ix",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "verify",
            "text": "Review source queue and author exact module procedure before operational use.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Departure from controlled flight with autorotative yaw/roll.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Stabilized rotation with high sink and low, stalled airspeed.",
            "verification": "source-located"
          }
        ],
        "flashcards": []
      }
    ]
  },
  {
    "id": "su-25-fc",
    "name": "Su-25 FC",
    "shortName": "Su-25 FC",
    "sources": [
      {
        "id": "flight-checklist-su-25a-frogfoot-emergency",
        "title": "FLIGHT Checklist - Su-25A Frogfoot Emergency",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-jet-single-engine-recovery",
        "title": "Shared - Jet Single-Engine Recovery",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "source",
        "title": "Source",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "",
        "title": "---",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-su-25-flaming-cliffs-flight-manual-pdf",
        "title": "ED Su-25 Flaming Cliffs flight manual PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "ed-fc3-flight-manual-pdf",
        "title": "ED FC3 flight manual PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "su-25-fc-ejection",
        "module": "su-25-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25 FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-25-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "If time allows, reduce airspeed below ~900 km/h to improve ejection survivability.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set the wings level and the aircraft as upright as possible.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If able, climb above ~100 m AGL to give the seat/chute working altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pull the canopy jettison handle.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Pull the ejection handle firmly and let the seat fire.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "After landing, clear the aircraft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Ejection"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control that cannot be recovered.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire that keeps spreading after the engine is secured.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Unrecoverable / spreading fire",
            "back": "If time: <900 km/h, wings level, >100 m AGL; jettison canopy; pull ejection handle; clear aircraft after landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Low-altitude loss of control",
            "back": "Eject now, level if you can; do not keep fighting a lost aircraft near the ground.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25-fc-engine-fire-or-failure",
        "module": "su-25-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-25-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft; keep control and terrain clearance.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "Shared jet recovery flow"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Single engine fire/failure: set the affected throttle to idle, then close its fuel cock.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire / Engine Failure - Single Engine"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Apply military power on the good engine and hold at least ~300 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Single Engine"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Correct the asymmetric-thrust yaw with rudder; reduce electrical load.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Failure - Single Engine"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Declare the emergency and land at the nearest suitable airfield; if fire persists, prepare to eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Engine Fire - In Flight"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Dual flameout: both throttles idle, glide about 350-400 km/h, attempt a restart within limits.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "If the restart fails below ~1500 m AGL, eject; otherwise attempt a deadstick landing, ejecting no lower than ~100 m AGL above ~250 km/h.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Dual Engine Flameout"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire warning, engine flame/smoke, or a rundown on one engine's RPM/temperature.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Asymmetric thrust yaw toward the failed/affected side.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Single engine fire/fail",
            "back": "Affected throttle idle; fuel cock closed; mil power good engine; >300 km/h; rudder for yaw; land; eject if fire persists.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Dual flameout",
            "back": "Both idle; glide 350-400 km/h; try restart; eject if no relight below ~1500 m AGL; else deadstick.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25-fc-flight-control-damage",
        "module": "su-25-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-25-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep the aircraft controlled and clear of terrain.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Battle Damage / Uncontrolled Fire"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Check the hydraulic pressure gauges and expect increased control resistance.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use smooth, cautious control inputs; avoid abrupt or large deflections.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Assess the damage: check whether the flight controls still respond usefully.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Battle Damage / Uncontrolled Fire"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If controllable, climb to a safe altitude and set up a gentle recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Battle Damage / Uncontrolled Fire"
              }
            ]
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If control is lost or a fire keeps spreading, eject.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Battle Damage / Uncontrolled Fire"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Sluggish, heavy, or asymmetric control response after damage or hydraulic loss.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure low/zero, or visible battle damage to wings/tail.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Control damage / hydraulic loss",
            "back": "Fly it; check hyd pressure; smooth inputs only; test control authority high; land gentle or eject if uncontrollable.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25-fc-landing-gear-emergency",
        "module": "su-25-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "high",
        "summary": "Su-25 FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-25-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Confirm the gear problem and check hydraulic pressure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Use the emergency gear extension if the gear will not lower normally.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Plan for the emergency brake system, since normal braking may be lost.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Add roughly 20-30 km/h to the approach speed for the degraded configuration.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Land promptly at a suitable, long runway and use emergency braking as needed.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": [
              {
                "sourceId": "module-source-queue",
                "locator": "FLIGHT Checklist, Hydraulic Failure"
              }
            ]
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to extend or indicate down-and-locked on the normal system.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure low/zero (the usual cause of a gear-extension problem).",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend",
            "back": "Check hyd pressure; emergency gear extension; plan emergency brake; +20-30 km/h approach; long runway.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "su-25t",
    "name": "Su-25T",
    "shortName": "Su-25T",
    "sources": [
      {
        "id": "dcs-world-su-25t-flight-manual-eagle-dynamics",
        "title": "DCS World Su-25T Flight Manual (Eagle Dynamics)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "mike-polinowski-dcs-su-25t-frogfoot-notes",
        "title": "Mike Polinowski - DCS Su-25T Frogfoot notes",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-su-25t",
        "title": "FLIGHT Checklist Su-25T",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "su-25t-ejection",
        "module": "su-25t",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25T Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-25t",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25t-engine-fire-or-failure",
        "module": "su-25t",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25T Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-25t",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first: hold attitude and airspeed, climb or hold altitude away from terrain.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected engine (the Su-25T is twin-engine, 2x R-195).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If an engine is burning, shut that engine down promptly. In DCS a sustained engine fire can reach the fuel tanks and cause an explosion.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Continue on the remaining engine and treat this as a single-engine recovery.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Recover to the nearest suitable field; eject if the aircraft becomes uncontrollable.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire or failure warning, thrust asymmetry, or an engine parameter dropping out of the normal band.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Yaw toward the failed side, vibration, smoke, or visible flame.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine fire",
            "back": "Fly the jet; identify affected engine; shut it down before the fire reaches fuel; recover single-engine or eject if uncontrollable.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine failure (no fire)",
            "back": "Identify failed engine; continue on the good engine; land at nearest suitable field.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25t-flight-control-damage",
        "module": "su-25t",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-25T Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-25t",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "su-25t-landing-gear-emergency",
        "module": "su-25t",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-25T Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-25t",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "su-27-fc",
    "name": "Su-27 FC",
    "shortName": "Su-27 FC",
    "sources": [
      {
        "id": "su-27-dcs-flaming-cliffs-flight-manual-eagle-dynamics-official-pdf",
        "title": "Su-27 DCS Flaming Cliffs Flight Manual (Eagle Dynamics), official PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "su-27-dcs-fc-manual-slideshare-text-mirror",
        "title": "Su-27 DCS FC Manual, slideshare text mirror",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "su-33-dcs-fc-flight-manual-ed-for-shared-flanker-systems",
        "title": "Su-33 DCS FC Flight Manual (ED), for shared Flanker systems",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-su-27",
        "title": "FLIGHT Checklist Su-27",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "su-27-fc-ejection",
        "module": "su-27-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-27 FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-27-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is uncontrollable or recovery is not achievable, commit to ejecting while you still have altitude and control.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time and altitude allow, wings level and nose up to trade speed for altitude before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle. The Flanker family uses the K-36DM ejection seat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "After separation, let the automatic seat/parachute sequence complete.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control not recoverable with available altitude.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire or structural damage that makes continued flight unsafe.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Uncontrollable aircraft",
            "back": "Wings level, nose up if time allows, pull ejection handle (K-36DM seat), let the sequence complete.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-27-fc-engine-fire-or-failure",
        "module": "su-27-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-27 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-27-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first: hold attitude and airspeed, keep away from terrain.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected engine (the Su-27 is twin-engine, AL-31F).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "On a clean flameout, run the in-flight engine restart within the allowed envelope.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If an engine is damaged or on fire, shut it down and continue single-engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Recover to the nearest suitable field; eject if control cannot be maintained.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire/failure warning, thrust asymmetry, or an engine dropping out of its normal band.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Yaw toward the failed side, vibration, smoke, or flame.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine flameout",
            "back": "Fly the jet; identify engine; run in-flight engine restart; if it won't relight, continue single-engine and recover.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine fire/damage",
            "back": "Shut down the affected engine; continue single-engine; eject if uncontrollable.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-27-fc-flight-control-damage",
        "module": "su-27-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-27 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-27-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "su-27-fc-landing-gear-emergency",
        "module": "su-27-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-27 FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-27-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "su-33-fc",
    "name": "Su-33 FC",
    "shortName": "Su-33 FC",
    "sources": [
      {
        "id": "su-33-dcs-flaming-cliffs-flight-manual-eagle-dynamics-text-mirror",
        "title": "Su-33 DCS Flaming Cliffs Flight Manual (Eagle Dynamics), text mirror",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "flight-checklist-su-33",
        "title": "FLIGHT Checklist Su-33",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "su-33-fc-ejection",
        "module": "su-33-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-33 FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-33-fc",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is uncontrollable or recovery is not achievable, commit to ejecting while you still have altitude and control.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If time and altitude allow, wings level and nose up to trade speed for altitude before ejecting.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Pull the ejection handle. The Su-33 uses a K-36DM seat (2-second sequence, capable across a wide envelope).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "After separation, let the automatic seat/parachute sequence complete.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control not recoverable with available altitude.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire or structural damage that makes continued flight unsafe.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Uncontrollable aircraft",
            "back": "Wings level, nose up if time allows, pull ejection handle (K-36DM seat), let the sequence complete.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-33-fc-engine-fire-or-failure",
        "module": "su-33-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-33 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-33-fc",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft first: hold attitude and airspeed, keep away from terrain and the sea.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Identify the affected engine (the Su-33 is twin-engine, AL-31F family).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If an engine has flamed out, attempt an in-flight relight/airstart within the allowed envelope.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If an engine is damaged or on fire, shut it down and continue single-engine.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Recover to the nearest suitable field or the carrier; eject if control cannot be maintained.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Fire/failure warning, thrust asymmetry, or an engine dropping out of its normal band.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Yaw toward the failed side, vibration, smoke, or flame.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine flameout",
            "back": "Fly the jet; identify engine; attempt relight in the envelope; if it won't relight, continue single-engine and recover.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine fire/damage",
            "back": "Shut down the affected engine; continue single-engine to field/carrier; eject if uncontrollable.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "su-33-fc-flight-control-damage",
        "module": "su-33-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-33 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-33-fc",
          "flight",
          "control",
          "damage"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Keep aircraft controlled and away from terrain.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Jettison stores if needed for controllability or landing weight.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Recover to nearest suitable field or eject if control is lost.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "su-33-fc-landing-gear-emergency",
        "module": "su-33-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-33 FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "su-33-fc",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and set up a stable approach configuration with time in hand.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If normal gear extension fails, use the emergency (autonomous pneumatic) undercarriage release.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "For a carrier recovery, the same autonomous pneumatic system also provides emergency release of the landing hook.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "If weight is high for a deck landing, the emergency fuel drain can dump fuel to reduce landing weight.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Confirm gear (and hook) indications before committing to land.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to indicate down/locked after a normal extension command.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Hydraulic pressure abnormality affecting the normal gear system.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend",
            "back": "Stabilize approach; use emergency pneumatic undercarriage release; confirm down-and-locked before landing.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Carrier recovery, hook won't extend",
            "back": "Emergency pneumatic hook release; dump fuel via emergency drain if heavy.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "tf-51d",
    "name": "TF-51D",
    "shortName": "TF-51D",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-p-51d-mustang",
        "title": "Chuck's Guide - DCS P-51D Mustang",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-p-51d-flight-manual-eagle-dynamics-official-pdf",
        "title": "DCS P-51D Flight Manual (Eagle Dynamics), official PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "p-51d-hoggit-dcs-world-wiki",
        "title": "P-51D - Hoggit DCS World Wiki",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "tf-51d-cooling-management",
        "module": "tf-51d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "TF-51D Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "tf-51d",
          "cooling",
          "management"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Treat engine cooling as an active task; the DCS Mustang needs hands-on management, not set-and-forget.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Control the coolant (water) and oil radiators. Open them for high power/low speed and climbs; they can be run manually or on auto.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Keep power within limits; sustained high manifold pressure/RPM builds heat quickly.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "On the ground, minimise idle time and avoid overheating the starter (short bursts only).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If temperature still climbs, see Engine Overheat and Power Loss.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Coolant/oil temperature trending up in climbs, at low speed, or at high power.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Radiators closed when they should be open for the flight condition.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "High power / climb",
            "back": "Open coolant + oil radiators; keep power in limits; watch temps.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "tf-51d-engine-failure-forced-landing",
        "module": "tf-51d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "TF-51D Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "tf-51d",
          "engine",
          "failure",
          "forced",
          "landing"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane: lower the nose and hold a steady gliding airspeed to preserve control and range.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pick a landing area early, into wind where possible, before altitude is spent.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Over doubtful/rough terrain, plan a gear-up belly landing rather than risking a nose-over on unknown ground.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Manage energy for the approach; do not stretch the glide. Accept a firm arrival in a clear area over a stall short of the field.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Before touchdown, cut fuel and ignition to reduce fire risk if the engine is dead.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine roughness, power loss, or stoppage; falling manifold pressure/RPM.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "In DCS the Mustang most often loses power from fuel starvation/mismanagement or engine damage rather than pure overheat.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Engine stopped",
            "back": "Nose down for glide speed; pick a field into wind; belly-land on doubtful terrain; fuel/ignition off before touchdown.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "tf-51d-engine-overheat-and-power-loss",
        "module": "tf-51d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "TF-51D Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "tf-51d",
          "engine",
          "overheat",
          "and",
          "power",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Watch coolant (and oil) temperature; the Merlin needs an alert, hands-on approach and is easy to overheat.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Open the coolant and oil radiators (manual control) to increase cooling airflow, or set them to auto.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "If temperature is climbing, reduce power (manifold pressure/RPM) to lower heat load.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Increase airspeed if safe to drive more air through the radiators.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If power is lost or the engine is damaged, transition to the forced-landing procedure.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rising coolant/oil temperature toward or past limits.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Roughness, detonation, or dropping power with high temperatures.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Coolant temp rising",
            "back": "Radiators open (or auto); reduce power; increase speed for airflow; if power lost, forced-landing.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "tf-51d-spin-recovery",
        "module": "tf-51d",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "TF-51D Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "tf-51d",
          "spin",
          "recovery"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the airplane and preserve energy.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce stress on the engine if temperature, oil, or power cues are abnormal.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Pick a landing option before altitude is spent.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Commit to forced landing if engine response does not stabilize.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "uh-1h",
    "name": "UH-1H Huey",
    "shortName": "UH-1H Huey",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-uh-1h-huey",
        "title": "Chuck's Guide - DCS UH-1H Huey",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-uh-1h-flight-manual-eagle-dynamics-official-pdf",
        "title": "DCS UH-1H Flight Manual (Eagle Dynamics), official PDF",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "shared-rotorcraft-power-loss-procedure-this-repo",
        "title": "Shared rotorcraft power-loss procedure (this repo)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "research-handoff",
        "title": "Research handoff",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "uh-1h-battle-damage-rtb",
        "module": "uh-1h",
        "title": "Battle Damage RTB",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "UH-1H Huey Battle Damage RTB checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "uh-1h",
          "battle",
          "damage",
          "rtb"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower collective / preserve rotor RPM.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish safe attitude and airspeed for recovery.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm engine, rotor, warning, and control cues.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Decide: restart, autorotate, land immediately, or RTB.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Communicate intentions and prepare landing area.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "uh-1h-engine-failure-autorotation",
        "module": "uh-1h",
        "title": "Engine Failure and Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "UH-1H Huey Engine Failure and Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-checked",
        "tags": [
          "uh-1h",
          "engine",
          "failure",
          "and",
          "autorotation"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Collective - DOWN to preserve rotor RPM.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Pedals - trim yaw; cyclic - establish autorotation attitude.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Airspeed - establish safe autorotation profile.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Throttle / engine state - verify failure, idle/off as applicable.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Select landing area and turn only as needed.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "Flare to reduce descent and forward speed.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Cushion touchdown with collective while preserving rotor energy.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "note",
            "text": "Sudden loss of engine audio and torque.",
            "verification": "source-checked"
          },
          {
            "level": "note",
            "text": "Rotor RPM decay if collective is not reduced quickly.",
            "verification": "source-checked"
          }
        ],
        "flashcards": [
          {
            "front": "Engine quits?",
            "back": "Collective DOWN, trim yaw, cyclic for autorotation.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "What matters most?",
            "back": "Rotor RPM first, landing area second, restart only if time permits.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "How to finish?",
            "back": "Flare, level, cushion with remaining rotor energy.",
            "verification": "source-checked",
            "citations": []
          }
        ]
      },
      {
        "id": "uh-1h-governor-failure",
        "module": "uh-1h",
        "title": "Governor Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "UH-1H Huey Governor Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "uh-1h",
          "governor",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and keep rotor RPM in the green; guard against overspeed or droop.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Set the GOV (governor) switch to EMERGENCY.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "In EMERGENCY governing, control rotor/engine RPM manually with the throttle; make small, smooth twist inputs.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Coordinate throttle with collective: as you raise collective, add throttle; as you lower it, reduce throttle, to hold RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Reduce workload and land as soon as practical while manually managing RPM.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Rotor/engine RPM wandering, overspeeding, or drooping without a matching collective change.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "RPM not holding steady when it normally would under the automatic governor.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Governor failure",
            "back": "GOV switch to EMERGENCY; govern RPM manually with throttle; coordinate throttle with collective; land as soon as practical.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "RPM uncontrollable",
            "back": "If RPM cannot be held and power is lost, lower collective and autorotate.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "uh-1h-hydraulic-failure",
        "module": "uh-1h",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "UH-1H Huey Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "uh-1h",
          "hydraulic",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower collective / preserve rotor RPM.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish safe attitude and airspeed for recovery.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm engine, rotor, warning, and control cues.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Decide: restart, autorotate, land immediately, or RTB.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Communicate intentions and prepare landing area.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "uh-1h-tail-rotor-thrust-loss",
        "module": "uh-1h",
        "title": "Tail Rotor Thrust Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "UH-1H Huey Tail Rotor Thrust Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "uh-1h",
          "tail",
          "rotor",
          "thrust",
          "loss"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Lower collective / preserve rotor RPM.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Establish safe attitude and airspeed for recovery.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm engine, rotor, warning, and control cues.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Decide: restart, autorotate, land immediately, or RTB.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Communicate intentions and prepare landing area.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      }
    ]
  },
  {
    "id": "yak-52",
    "name": "Yak-52",
    "shortName": "Yak-52",
    "sources": [
      {
        "id": "chuck-s-guide-dcs-yak-52",
        "title": "Chuck's Guide - DCS Yak-52",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-yak-52-guide-pdf-chuck",
        "title": "DCS Yak-52 Guide PDF (Chuck)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "dcs-yak-52-flight-manual-eagle-dynamics-steam-mirror",
        "title": "DCS Yak-52 Flight Manual (Eagle Dynamics), Steam mirror",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      },
      {
        "id": "yak-52-simple-checklists-dcs-user-files",
        "title": "Yak-52 Simple Checklists (DCS User Files)",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module source queue entry."
      }
    ],
    "procedures": [
      {
        "id": "yak-52-air-restart",
        "module": "yak-52",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Yak-52 Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "yak-52",
          "air",
          "restart"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: attitude, altitude, airspeed.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Throttle / fuel / fire handle / emergency control as applicable to the failure.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Choose restart, single-engine recovery, emergency landing, or ejection.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Clean up configuration and declare emergency.",
            "verification": "source-located",
            "confidence": "low",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Warning lights, caution panel, master caution, audio cues, or degraded control response.",
            "verification": "source-located"
          },
          {
            "level": "note",
            "text": "Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.",
            "verification": "source-located"
          }
        ],
        "flashcards": [
          {
            "front": "First action?",
            "back": "Fly the aircraft and preserve controllability.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "Continue, recover, or leave?",
            "back": "Use altitude, control state, fire/smoke, and landing options to decide.",
            "verification": "source-located",
            "citations": []
          },
          {
            "front": "What call?",
            "back": "MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions.",
            "verification": "source-located",
            "citations": []
          }
        ]
      },
      {
        "id": "yak-52-bailout",
        "module": "yak-52",
        "title": "Bailout / Abandon Aircraft (no ejection seat)",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Yak-52 Bailout / Abandon Aircraft (no ejection seat) checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "yak-52",
          "bailout",
          "abandon",
          "aircraft",
          "no",
          "ejection"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Decide early: if the aircraft is unrecoverable (uncontrolled fire, structural failure, unrecoverable spin) commit to bailing out while you still have altitude.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce speed and trim as able; a lower airspeed makes leaving the aircraft safer.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Jettison/open the canopy.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Release the harness, climb out over the side, and clear the airframe (mind the tail).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Deploy the parachute once clear of the aircraft.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Uncontrolled fire that cannot be extinguished.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Loss of control (e.g. unrecoverable spin) with no altitude to recover.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Aircraft unrecoverable",
            "back": "Slow down; open/jettison canopy; release harness; climb out over the side clear of the tail; deploy parachute.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "yak-52-engine-fire-or-failure",
        "module": "yak-52",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Yak-52 Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "yak-52",
          "engine",
          "fire",
          "failure"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft: lower the nose to hold gliding airspeed and keep control.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "For an in-flight fire, shut off the fuel and turn the magnetos/ignition off to remove the fire's fuel and spark.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Sideslip if needed to keep flame and smoke away from the cockpit.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Set up an emergency landing with a dead (windmilling) engine toward the best available field.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the fire is uncontrolled and the aircraft is unsafe, bail out (see Bailout).",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Engine roughness, shaking, propeller overspeed, or falling fuel pressure (all listed engine-trouble cues in the guide).",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Smoke or flame from the cowling; rising temperatures.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "In-flight fire",
            "back": "Fuel OFF, magnetos OFF, sideslip away from cockpit, force-land dead-engine or bail out.",
            "verification": "paraphrased",
            "citations": []
          },
          {
            "front": "Engine failure (no fire)",
            "back": "Glide speed; pick a field; emergency landing with dead engine.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      },
      {
        "id": "yak-52-landing-gear-emergency",
        "module": "yak-52",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Yak-52 Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Paraphrased cross-check content; exact locators and DCS test required.",
        "citations": [],
        "verification": "paraphrased",
        "tags": [
          "yak-52",
          "landing",
          "gear",
          "emergency"
        ],
        "steps": [
          {
            "id": "step-1",
            "kind": "action",
            "text": "Fly the aircraft and set up a stable approach with time in hand.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "If the gear does not extend normally, use the emergency undercarriage deployment.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "The Yak-52 gear runs on the pneumatic (compressed-air) system; use the emergency air to blow the gear down.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Confirm the gear indicates down and locked before committing to land.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "If the gear cannot be confirmed down, plan a reduced-damage landing and declare the emergency.",
            "verification": "paraphrased",
            "confidence": "medium",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "warning",
            "text": "Not ready for operational use until exact source locators and DCS version test notes are added.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Gear fails to indicate down/locked after a normal extension command.",
            "verification": "paraphrased"
          },
          {
            "level": "note",
            "text": "Low pneumatic (air) pressure affecting normal gear operation.",
            "verification": "paraphrased"
          }
        ],
        "flashcards": [
          {
            "front": "Gear won't extend",
            "back": "Stabilize approach; use emergency undercarriage (air) deployment; confirm down-and-locked before landing.",
            "verification": "paraphrased",
            "citations": []
          }
        ]
      }
    ]
  }
];

export const generatedModules = generatedModuleInputs.map((module) => moduleSchema.parse(module));
