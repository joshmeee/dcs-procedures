import { moduleSchema } from "../lib/types";

const generatedModuleInputs = [
  {
    "id": "a-10a-fc",
    "name": "A-10A FC",
    "shortName": "A-10A FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "summary": "A-10A FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "severity": "urgent",
        "summary": "A-10C II Tank Killer Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "a-10c-ii",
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
        "id": "a-10c-ii-landing-gear-emergency",
        "module": "a-10c-ii",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "A-10C II Tank Killer Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "a-10c-ii-manual-reversion",
        "module": "a-10c-ii",
        "title": "Manual Reversion",
        "category": "Emergency",
        "severity": "normal",
        "summary": "A-10C II Tank Killer Manual Reversion checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "a-10c-ii",
          "manual",
          "reversion"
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
        "id": "a-10c-ii-single-engine-landing",
        "module": "a-10c-ii",
        "title": "Single Engine Landing",
        "category": "Emergency",
        "severity": "normal",
        "summary": "A-10C II Tank Killer Single Engine Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "ah-64d",
    "name": "AH-64D Apache",
    "shortName": "AH-64D Apache",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "ah-64d-autorotation",
        "module": "ah-64d",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "AH-64D Apache Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ah-64d",
          "autorotation"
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
        "id": "ah-64d-engine-failure",
        "module": "ah-64d",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AH-64D Apache Engine Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ah-64d",
          "engine",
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
        "id": "ah-64d-fire",
        "module": "ah-64d",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "AH-64D Apache Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ah-64d",
          "fire"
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
        "id": "ah-64d-hydraulic-or-sas-failure",
        "module": "ah-64d",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AH-64D Apache Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "ah-64d-tail-rotor-or-control-failure",
        "module": "ah-64d",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "AH-64D Apache Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "ajs-37",
    "name": "AJS-37 Viggen",
    "shortName": "AJS-37 Viggen",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "ajs-37-air-restart",
        "module": "ajs-37",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "AJS-37 Viggen Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ajs-37",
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
        "summary": "AJS-37 Viggen Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "av-8b-air-restart",
        "module": "av-8b",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "AV-8B Night Attack V/STOL Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "av-8b",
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
        "summary": "AV-8B Night Attack V/STOL Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "bf-109-k-4-cooling-management",
        "module": "bf-109-k-4",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Bf 109 K-4 Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "bf-109-k-4",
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
        "id": "bf-109-k-4-engine-failure-forced-landing",
        "module": "bf-109-k-4",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Bf 109 K-4 Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "bf-109-k-4-engine-overheat-and-power-loss",
        "module": "bf-109-k-4",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Bf 109 K-4 Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "bf-109-k-4-spin-recovery",
        "module": "bf-109-k-4",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Bf 109 K-4 Spin Recovery checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "bf-109-k-4",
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
    "id": "black-shark-3",
    "name": "Black Shark 3",
    "shortName": "Black Shark 3",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "black-shark-3-autorotation",
        "module": "black-shark-3",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Black Shark 3 Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "black-shark-3",
          "autorotation"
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
        "id": "black-shark-3-engine-failure",
        "module": "black-shark-3",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Black Shark 3 Engine Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "black-shark-3",
          "engine",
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
        "id": "black-shark-3-fire",
        "module": "black-shark-3",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Black Shark 3 Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "black-shark-3",
          "fire"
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
        "id": "black-shark-3-hydraulic-failure",
        "module": "black-shark-3",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Black Shark 3 Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "black-shark-3",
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
        "id": "black-shark-3-rotor-or-control-damage",
        "module": "black-shark-3",
        "title": "Rotor / Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Black Shark 3 Rotor / Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "c-101",
    "name": "C-101 Aviojet",
    "shortName": "C-101 Aviojet",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "c-101-air-restart",
        "module": "c-101",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "C-101 Aviojet Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "c-101",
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
        "id": "c-101-ejection",
        "module": "c-101",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "C-101 Aviojet Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "c-101",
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
        "id": "c-101-engine-fire-or-failure",
        "module": "c-101",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "C-101 Aviojet Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "c-101-landing-gear-emergency",
        "module": "c-101",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "C-101 Aviojet Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "c-130j",
    "name": "C-130J",
    "shortName": "C-130J",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "c-130j-cargo-or-crew-emergency",
        "module": "c-130j",
        "title": "Cargo / Crew Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "C-130J Cargo / Crew Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "c-130j-engine-fire-or-failure",
        "module": "c-130j",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "C-130J Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "c-130j-engine-out-landing",
        "module": "c-130j",
        "title": "Engine Out Landing",
        "category": "Emergency",
        "severity": "normal",
        "summary": "C-130J Engine Out Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "c-130j-hydraulic-failure",
        "module": "c-130j",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "C-130J Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "c-130j",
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
      }
    ]
  },
  {
    "id": "ch-47f",
    "name": "CH-47F",
    "shortName": "CH-47F",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "ch-47f-engine-failure-autorotation",
        "module": "ch-47f",
        "title": "Engine Failure Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "CH-47F Engine Failure Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "ch-47f-fire",
        "module": "ch-47f",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "CH-47F Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "ch-47f",
          "fire"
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
        "id": "ch-47f-hydraulic-or-sas-failure",
        "module": "ch-47f",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "CH-47F Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "ch-47f-tail-rotor-or-control-failure",
        "module": "ch-47f",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "CH-47F Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "christen-eagle-ii",
    "name": "Christen Eagle II",
    "shortName": "Christen Eagle II",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-14-carrier-recovery-abnormal",
        "module": "f-14",
        "title": "Carrier Recovery Abnormal",
        "category": "Carrier Recovery",
        "severity": "normal",
        "summary": "F-14 Tomcat Carrier Recovery Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-14-compressor-stall",
        "module": "f-14",
        "title": "Compressor Stall",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-14 Tomcat Compressor Stall checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-14",
          "compressor",
          "stall"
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
        "id": "f-14-crew-coordination-emergency",
        "module": "f-14",
        "title": "Crew Coordination Emergency",
        "category": "Emergency",
        "severity": "urgent",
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
        "id": "f-14-engine-fire-or-failure",
        "module": "f-14",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-14 Tomcat Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-14-hydraulic-failure",
        "module": "f-14",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-14 Tomcat Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-14",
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
      }
    ]
  },
  {
    "id": "f-15c-fc",
    "name": "F-15C FC",
    "shortName": "F-15C FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "f-15c-fc-flight-control-damage",
        "module": "f-15c-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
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
        "id": "f-15c-fc-landing-gear-emergency",
        "module": "f-15c-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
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
    "id": "f-15e",
    "name": "F-15E Strike Eagle",
    "shortName": "F-15E Strike Eagle",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-15e-air-restart",
        "module": "f-15e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-15E Strike Eagle Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15e",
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
        "id": "f-15e-electrical-failure",
        "module": "f-15e",
        "title": "Electrical Failure",
        "category": "Emergency",
        "severity": "urgent",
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
        "id": "f-15e-engine-fire-or-failure",
        "module": "f-15e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-15E Strike Eagle Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-15e-hydraulic-failure",
        "module": "f-15e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-15E Strike Eagle Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-15e",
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
        "id": "f-15e-landing-gear-or-brake-abnormal",
        "module": "f-15e",
        "title": "Landing Gear / Brake Abnormal",
        "category": "Emergency",
        "severity": "normal",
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
    "id": "f-16c",
    "name": "F-16C Viper",
    "shortName": "F-16C Viper",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-16c-air-restart",
        "module": "f-16c",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-16C Viper Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-16c",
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
        "id": "f-16c-ejection",
        "module": "f-16c",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-16c",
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
        "id": "f-16c-electrical-failure",
        "module": "f-16c",
        "title": "Electrical Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-16C Viper Electrical Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-16c",
          "electrical",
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
        "id": "f-16c-engine-fire-or-failure",
        "module": "f-16c",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-16C Viper Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-16c-hydraulic-failure",
        "module": "f-16c",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-16C Viper Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-16c",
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
        "id": "f-16c-landing-gear-emergency",
        "module": "f-16c",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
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
    "id": "f-4e",
    "name": "F-4E Phantom II",
    "shortName": "F-4E Phantom II",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-4e-air-restart",
        "module": "f-4e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-4E Phantom II Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-4e",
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
        "id": "f-4e-drag-chute-or-landing-abnormal",
        "module": "f-4e",
        "title": "Drag Chute / Landing Abnormal",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-4E Phantom II Drag Chute / Landing Abnormal checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-4e-electrical-failure",
        "module": "f-4e",
        "title": "Electrical Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-4E Phantom II Electrical Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-4e",
          "electrical",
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
        "id": "f-4e-engine-fire-or-failure",
        "module": "f-4e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-4E Phantom II Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-4e-hydraulic-failure",
        "module": "f-4e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-4E Phantom II Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-4e",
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
      }
    ]
  },
  {
    "id": "f-5e",
    "name": "F-5E Tiger II",
    "shortName": "F-5E Tiger II",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-5e-air-restart",
        "module": "f-5e",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-5E Tiger II Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-5e",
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
        "id": "f-5e-ejection",
        "module": "f-5e",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E Tiger II Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-5e",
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
        "id": "f-5e-engine-fire-or-failure",
        "module": "f-5e",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E Tiger II Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-5e-hydraulic-failure",
        "module": "f-5e",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-5E Tiger II Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-5e",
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
        "id": "f-5e-landing-gear-emergency",
        "module": "f-5e",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-5E Tiger II Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "f-5e-fc",
    "name": "F-5E FC",
    "shortName": "F-5E FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-5e-fc",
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
        "id": "f-5e-fc-engine-fire-or-failure",
        "module": "f-5e-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-5E FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-5e-fc-flight-control-damage",
        "module": "f-5e-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-5E FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-5e-fc-landing-gear-emergency",
        "module": "f-5e-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-5E FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "f-86f",
    "name": "F-86F Sabre",
    "shortName": "F-86F Sabre",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-86f-air-restart",
        "module": "f-86f",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "F-86F Sabre Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-86f",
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
        "id": "f-86f-ejection",
        "module": "f-86f",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-86F Sabre Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-86f",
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
        "id": "f-86f-engine-fire-or-failure",
        "module": "f-86f",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-86F Sabre Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-86f-hydraulic-failure",
        "module": "f-86f",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-86F Sabre Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-86f",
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
        "id": "f-86f-landing-gear-emergency",
        "module": "f-86f",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-86F Sabre Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "f-86f-fc",
    "name": "F-86F FC",
    "shortName": "F-86F FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "f-86f-fc-ejection",
        "module": "f-86f-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-86F FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "f-86f-fc",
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
        "id": "f-86f-fc-engine-fire-or-failure",
        "module": "f-86f-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "F-86F FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-86f-fc-flight-control-damage",
        "module": "f-86f-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-86F FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "f-86f-fc-landing-gear-emergency",
        "module": "f-86f-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "F-86F FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "f4u-1d",
    "name": "F4U-1D Corsair",
    "shortName": "F4U-1D Corsair",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "usage": "DCS-specific systems explanation and terminology"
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "fw-190-a-8-cooling-management",
        "module": "fw-190-a-8",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Fw 190 A-8 Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "fw-190-a-8",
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
        "id": "fw-190-a-8-engine-failure-forced-landing",
        "module": "fw-190-a-8",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Fw 190 A-8 Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "fw-190-a-8-engine-overheat-and-power-loss",
        "module": "fw-190-a-8",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Fw 190 A-8 Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "fw-190-a-8-spin-recovery",
        "module": "fw-190-a-8",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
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
    "id": "fw-190-d-9",
    "name": "Fw 190 D-9",
    "shortName": "Fw 190 D-9",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "fw-190-d-9-cooling-management",
        "module": "fw-190-d-9",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Fw 190 D-9 Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "fw-190-d-9",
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
        "id": "fw-190-d-9-engine-failure-forced-landing",
        "module": "fw-190-d-9",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Fw 190 D-9 Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "fw-190-d-9-engine-overheat-and-power-loss",
        "module": "fw-190-d-9",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Fw 190 D-9 Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "fw-190-d-9-spin-recovery",
        "module": "fw-190-d-9",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Fw 190 D-9 Spin Recovery checklist for DCS/simulation use only.",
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
    "id": "i-16",
    "name": "I-16",
    "shortName": "I-16",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "i-16-cooling-management",
        "module": "i-16",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "I-16 Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "i-16",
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
        "id": "i-16-engine-failure-forced-landing",
        "module": "i-16",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "I-16 Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "i-16-engine-overheat-and-power-loss",
        "module": "i-16",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "I-16 Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "i-16-spin-recovery",
        "module": "i-16",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
        "summary": "I-16 Spin Recovery checklist for DCS/simulation use only.",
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
    "id": "j-11-fc",
    "name": "J-11 FC",
    "shortName": "J-11 FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "j-11-fc-ejection",
        "module": "j-11-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "J-11 FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "j-11-fc",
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
        "id": "j-11-fc-engine-fire-or-failure",
        "module": "j-11-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "J-11 FC Engine Fire / Failure checklist for DCS/simulation use only.",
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
        "id": "j-11-fc-flight-control-damage",
        "module": "j-11-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "J-11 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "j-11-fc-landing-gear-emergency",
        "module": "j-11-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "J-11 FC Landing Gear Emergency checklist for DCS/simulation use only.",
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
    "id": "jf-17",
    "name": "JF-17 Thunder",
    "shortName": "JF-17 Thunder",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "jf-17-air-restart",
        "module": "jf-17",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "JF-17 Thunder Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "jf-17",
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
        "id": "jf-17-ejection",
        "module": "jf-17",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "JF-17 Thunder Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "jf-17",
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
        "id": "jf-17-engine-fire-or-failure",
        "module": "jf-17",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "JF-17 Thunder Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "jf-17-hydraulic-failure",
        "module": "jf-17",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "JF-17 Thunder Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "jf-17",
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
        "id": "jf-17-landing-gear-emergency",
        "module": "jf-17",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "JF-17 Thunder Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "l-39",
    "name": "L-39 Albatros",
    "shortName": "L-39 Albatros",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "l-39-air-restart",
        "module": "l-39",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "L-39 Albatros Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "l-39",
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
        "id": "l-39-ejection",
        "module": "l-39",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "L-39 Albatros Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "l-39",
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
        "id": "l-39-engine-fire-or-failure",
        "module": "l-39",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "L-39 Albatros Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "l-39-landing-gear-emergency",
        "module": "l-39",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "L-39 Albatros Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "m-2000c",
    "name": "M-2000C",
    "shortName": "M-2000C",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "m-2000c-air-restart",
        "module": "m-2000c",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "M-2000C Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "m-2000c",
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
        "id": "m-2000c-ejection",
        "module": "m-2000c",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "M-2000C Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "m-2000c",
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
        "id": "m-2000c-engine-fire-or-failure",
        "module": "m-2000c",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "M-2000C Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "m-2000c-hydraulic-failure",
        "module": "m-2000c",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "M-2000C Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "m-2000c",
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
        "id": "m-2000c-landing-gear-emergency",
        "module": "m-2000c",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "M-2000C Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "mb-339",
    "name": "MB-339",
    "shortName": "MB-339",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mi-24p-autorotation",
        "module": "mi-24p",
        "title": "Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mi-24P Hind Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mi-24p",
          "autorotation"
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
        "id": "mi-24p-engine-failure",
        "module": "mi-24p",
        "title": "Engine Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mi-24P Hind Engine Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mi-24p",
          "engine",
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
        "id": "mi-24p-fire",
        "module": "mi-24p",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mi-24P Hind Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mi-24p",
          "fire"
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
        "id": "mi-24p-hydraulic-failure",
        "module": "mi-24p",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mi-24P Hind Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mi-24p",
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
        "id": "mi-24p-tail-rotor-or-control-failure",
        "module": "mi-24p",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mi-24P Hind Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "mi-8mtv2",
    "name": "Mi-8MTV2",
    "shortName": "Mi-8MTV2",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mi-8mtv2-engine-failure-autorotation",
        "module": "mi-8mtv2",
        "title": "Engine Failure Autorotation",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mi-8MTV2 Engine Failure Autorotation checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "mi-8mtv2-fire",
        "module": "mi-8mtv2",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mi-8MTV2 Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mi-8mtv2",
          "fire"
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
        "id": "mi-8mtv2-hydraulic-or-sas-failure",
        "module": "mi-8mtv2",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mi-8MTV2 Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "mi-8mtv2-tail-rotor-or-control-failure",
        "module": "mi-8mtv2",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mi-8MTV2 Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "mig-15bis",
    "name": "MiG-15bis",
    "shortName": "MiG-15bis",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mig-15bis-air-restart",
        "module": "mig-15bis",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "MiG-15bis Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis",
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
        "id": "mig-15bis-ejection",
        "module": "mig-15bis",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-15bis Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis",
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
        "id": "mig-15bis-engine-fire-or-failure",
        "module": "mig-15bis",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-15bis Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mig-15bis-fc-ejection",
        "module": "mig-15bis-fc",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-15bis FC Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-15bis-fc",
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
        "id": "mig-15bis-fc-engine-fire-or-failure",
        "module": "mig-15bis-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-15bis FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mig-19p-air-restart",
        "module": "mig-19p",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "MiG-19P Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-19p",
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
        "id": "mig-19p-ejection",
        "module": "mig-19p",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-19P Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-19p",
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
        "id": "mig-19p-engine-fire-or-failure",
        "module": "mig-19p",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-19P Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "mig-19p-hydraulic-failure",
        "module": "mig-19p",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-19P Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-19p",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mig-21bis-air-restart",
        "module": "mig-21bis",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "MiG-21bis Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-21bis",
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
        "id": "mig-21bis-ejection",
        "module": "mig-21bis",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-21bis",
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
        "id": "mig-21bis-engine-fire-or-failure",
        "module": "mig-21bis",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-21bis Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "mig-21bis-hydraulic-failure",
        "module": "mig-21bis",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "MiG-21bis Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-21bis",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29-fc",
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
        "id": "mig-29-fc-engine-fire-or-failure",
        "module": "mig-29-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29a",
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
        "id": "mig-29a-engine-fire-or-failure",
        "module": "mig-29a",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29A / MiG-29 family Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mig-29s-fc",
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
        "id": "mig-29s-fc-engine-fire-or-failure",
        "module": "mig-29s-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "MiG-29S FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "mirage-f1-air-restart",
        "module": "mirage-f1",
        "title": "Air Restart",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Mirage F1 Air Restart checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mirage-f1",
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
        "id": "mirage-f1-ejection",
        "module": "mirage-f1",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mirage-f1",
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
        "id": "mirage-f1-engine-fire-or-failure",
        "module": "mirage-f1",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Mirage F1 Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "mirage-f1-hydraulic-failure",
        "module": "mirage-f1",
        "title": "Hydraulic Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Mirage F1 Hydraulic Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "mirage-f1",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "oh-58d-fire",
        "module": "oh-58d",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "OH-58D Kiowa Warrior Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "oh-58d",
          "fire"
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
        "id": "oh-58d-hydraulic-or-sas-failure",
        "module": "oh-58d",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "OH-58D Kiowa Warrior Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "oh-58d-tail-rotor-or-control-failure",
        "module": "oh-58d",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "OH-58D Kiowa Warrior Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "p-47d",
    "name": "P-47D Thunderbolt",
    "shortName": "P-47D Thunderbolt",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "p-47d-cooling-management",
        "module": "p-47d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
        "summary": "P-47D Thunderbolt Cooling Management checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "p-47d",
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
        "id": "p-47d-engine-failure-forced-landing",
        "module": "p-47d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "P-47D Thunderbolt Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "p-47d-engine-overheat-and-power-loss",
        "module": "p-47d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "P-47D Thunderbolt Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "p-47d-spin-recovery",
        "module": "p-47d",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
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
    "id": "p-51d",
    "name": "P-51D Mustang",
    "shortName": "P-51D Mustang",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "p-51d-cooling-management",
        "module": "p-51d",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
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
        "id": "p-51d-engine-failure-forced-landing",
        "module": "p-51d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "P-51D Mustang Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "p-51d-engine-overheat-and-power-loss",
        "module": "p-51d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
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
            "citations": []
          },
          {
            "id": "step-2",
            "kind": "action",
            "text": "Reduce power if temperature or engine roughness is developing.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-3",
            "kind": "action",
            "text": "Open radiator/cooling controls as required.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-4",
            "kind": "action",
            "text": "Check mixture, prop RPM, fuel pressure, and fuel selector per current configuration.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-5",
            "kind": "action",
            "text": "Turn toward a suitable landing area or runway.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-6",
            "kind": "action",
            "text": "If power continues to decay, commit to forced landing.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          },
          {
            "id": "step-7",
            "kind": "action",
            "text": "Before touchdown, configure for survivable landing and secure engine as time permits.",
            "verification": "source-checked",
            "confidence": "high",
            "citations": []
          }
        ],
        "notes": [
          {
            "level": "note",
            "text": "Coolant/oil temperature rising beyond normal range.",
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
            "front": "Temps rising?",
            "back": "Reduce power, open cooling, preserve energy.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "What checks?",
            "back": "Mixture, prop RPM, fuel pressure, fuel selector, engine response.",
            "verification": "source-checked",
            "citations": []
          },
          {
            "front": "When commit?",
            "back": "If power/temperature does not stabilize, pick field and land.",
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
        "severity": "normal",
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
    "id": "sa342",
    "name": "SA342 Gazelle",
    "shortName": "SA342 Gazelle",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "sa342-fire",
        "module": "sa342",
        "title": "Fire",
        "category": "Emergency",
        "severity": "critical",
        "summary": "SA342 Gazelle Fire checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "sa342",
          "fire"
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
        "id": "sa342-hydraulic-or-sas-failure",
        "module": "sa342",
        "title": "Hydraulic / SAS Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "SA342 Gazelle Hydraulic / SAS Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "sa342-tail-rotor-or-control-failure",
        "module": "sa342",
        "title": "Tail Rotor / Control Failure",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "SA342 Gazelle Tail Rotor / Control Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "spitfire-lf-mk-ix",
    "name": "Spitfire LF Mk IX",
    "shortName": "Spitfire LF Mk",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
      }
    ],
    "procedures": [
      {
        "id": "spitfire-lf-mk-ix-cooling-management",
        "module": "spitfire-lf-mk-ix",
        "title": "Cooling Management",
        "category": "Emergency",
        "severity": "normal",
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
        "id": "spitfire-lf-mk-ix-engine-failure-forced-landing",
        "module": "spitfire-lf-mk-ix",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Spitfire LF Mk IX Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "spitfire-lf-mk-ix-engine-overheat-and-power-loss",
        "module": "spitfire-lf-mk-ix",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "Spitfire LF Mk IX Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "spitfire-lf-mk-ix-spin-recovery",
        "module": "spitfire-lf-mk-ix",
        "title": "Spin Recovery",
        "category": "Emergency",
        "severity": "normal",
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
    "id": "su-25-fc",
    "name": "Su-25 FC",
    "shortName": "Su-25 FC",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-25-fc",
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
        "id": "su-25-fc-engine-fire-or-failure",
        "module": "su-25-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-25 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "su-25-fc-flight-control-damage",
        "module": "su-25-fc",
        "title": "Flight Control Damage",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-25 FC Flight Control Damage checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "su-25-fc-landing-gear-emergency",
        "module": "su-25-fc",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Su-25 FC Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "su-25t",
    "name": "Su-25T",
    "shortName": "Su-25T",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-27-fc",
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
        "id": "su-27-fc-engine-fire-or-failure",
        "module": "su-27-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-27 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "su-33-fc",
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
        "id": "su-33-fc-engine-fire-or-failure",
        "module": "su-33-fc",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Su-33 FC Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
    "id": "tf-51d",
    "name": "TF-51D",
    "shortName": "TF-51D",
    "sources": [
      {
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "tf-51d",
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
        "id": "tf-51d-engine-failure-forced-landing",
        "module": "tf-51d",
        "title": "Engine Failure Forced Landing",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "TF-51D Engine Failure Forced Landing checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "tf-51d-engine-overheat-and-power-loss",
        "module": "tf-51d",
        "title": "Engine Overheat and Power Loss",
        "category": "Emergency",
        "severity": "normal",
        "summary": "TF-51D Engine Overheat and Power Loss checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "uh-1h",
          "governor",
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
        "id": "official-dcs-module-manual-guide",
        "title": "Official DCS module manual / guide",
        "kind": "community-guide",
        "reliability": "primary",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Primary switchology and modeled limits"
      },
      {
        "id": "chuck-s-guide-if-available",
        "title": "Chuck's Guide, if available",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check for DCS-specific cockpit flow"
      },
      {
        "id": "eagle-dynamics-forum-posts",
        "title": "Eagle Dynamics forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Clarify modeled behavior, patches, and known limitations"
      },
      {
        "id": "developer-documentation-forum-posts",
        "title": "Developer documentation / forum posts",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Module-specific implementation detail"
      },
      {
        "id": "dcs-user-files-and-community-checklists",
        "title": "DCS user files and community checklists",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Cross-check kneeboard-friendly procedure shape"
      },
      {
        "id": "hoggit-reddit-discord-derived-discussions",
        "title": "Hoggit / Reddit / Discord-derived discussions",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Triage conflicts and common pilot failure modes"
      },
      {
        "id": "youtube-tutorials-and-training-clips",
        "title": "YouTube tutorials and training clips",
        "kind": "community-guide",
        "reliability": "cross-check",
        "access": "public-web",
        "retrieved": "2026-07-08",
        "licenseNote": "Use as citation or cross-check only.",
        "usage": "Visual cue validation and cockpit locator references"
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
        "id": "yak-52-ejection",
        "module": "yak-52",
        "title": "Ejection",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Yak-52 Ejection checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
        "tags": [
          "yak-52",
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
        "id": "yak-52-engine-fire-or-failure",
        "module": "yak-52",
        "title": "Engine Fire / Failure",
        "category": "Emergency",
        "severity": "critical",
        "summary": "Yak-52 Engine Fire / Failure checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
        "id": "yak-52-landing-gear-emergency",
        "module": "yak-52",
        "title": "Landing Gear Emergency",
        "category": "Emergency",
        "severity": "urgent",
        "summary": "Yak-52 Landing Gear Emergency checklist for DCS/simulation use only.",
        "sourceRef": "Starter module procedure from source queue; exact locators and DCS test required.",
        "citations": [],
        "verification": "source-located",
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
  }
];

export const generatedModules = generatedModuleInputs.map((module) => moduleSchema.parse(module));
