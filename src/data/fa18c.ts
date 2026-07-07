import { moduleSchema, type DcsModuleInput } from "../lib/types";

const fa18cDraft: DcsModuleInput = {
  id: "fa-18c",
  name: "F/A-18C Hornet",
  shortName: "FA-18C",
  sources: [
    {
      id: "ed-fa18c-early-access-guide",
      title: "DCS: F/A-18C Early Access Guide",
      kind: "official-manual",
      reliability: "secondary",
      access: "public-web",
      url: "https://www.digitalcombatsimulator.com/en/downloads/documentation/dcs-hornet_early_access_guide_en/",
      publisher: "Eagle Dynamics",
      retrieved: "2026-07-07",
      licenseNote: "Official DCS documentation. Use as citation and simulator context; do not copy long passages.",
      usage: "Systems and cockpit-control context. Search results indicate emergency procedures are not the guide's focus.",
    },
    {
      id: "dcs-user-files-fa18c-kneeboard-suite",
      title: "F/A-18C Kneeboard Suite - Checklists and Ordnance",
      kind: "community-kneeboard",
      reliability: "cross-check",
      access: "public-web",
      url: "https://files.digitalcombatsimulator.com/en/files/3314313/",
      author: "Minsky",
      publisher: "DCS User Files",
      retrieved: "2026-07-07",
      licenseNote: "Community file. Verify license on the download page before reuse; use as cross-check unless permission is clear.",
      usage: "Kneeboard structure, checklist scope, and simulator naming cross-check.",
    },
    {
      id: "chucks-fa18c-guide",
      title: "Chuck's Guide - DCS F/A-18C Hornet",
      kind: "community-guide",
      reliability: "secondary",
      access: "public-web",
      url: "https://chucksguides.com/aircraft/dcs/fa-18c/",
      author: "Chuck Owl",
      retrieved: "2026-07-07",
      licenseNote: "Community guide. Cite and paraphrase; do not copy checklist pages.",
      usage: "DCS-specific system explanations and normal procedure context.",
    },
    {
      id: "flightchecklist-fa18c-emergency",
      title: "F/A-18C Hornet Emergency Procedures",
      kind: "community-guide",
      reliability: "cross-check",
      access: "public-web",
      url: "https://flightchecklist.app/dcs/fa-18c-hornet/emergency",
      publisher: "FLIGHT Checklist",
      retrieved: "2026-07-07",
      licenseNote: "Public checklist page for flight simulation. Use as topic/demand signal and cross-check only.",
      usage: "Identifies common emergency procedure topics to prioritize; do not copy procedure text.",
    },
    {
      id: "napapilot-fa18c-combat-fundamentals",
      title: "F/A-18C Hornet Combat Fundamentals Guide",
      kind: "community-guide",
      reliability: "cross-check",
      access: "public-web",
      url: "https://forum.dcs.world/topic/374403-fa-18c-hornet-combat-fundamentals-guide/",
      author: "NapaPilot81 / NAPA SPEEDY",
      publisher: "ED Forums",
      retrieved: "2026-07-07",
      licenseNote: "No clear reuse license found in initial research. Use for coverage comparison only.",
      usage: "Emergency topic coverage, engine-out and recovery concepts, and DCS-specific training context.",
    },
  ],
  procedures: [
    {
      id: "fa18c-engine-fire-draft",
      module: "fa-18c",
      title: "Engine Fire - Authoring Template",
      category: "Fire",
      severity: "critical",
      summary:
        "Draft template only. Replace every step with source-checked F/A-18C emergency procedure text before operational use.",
      sourceRef: "Source required: DCS F/A-18C manual / NATOPS-compatible reference owned by user",
      citations: [
        {
          sourceId: "ed-fa18c-early-access-guide",
          locator: "Documentation landing page",
          note: "Useful for cockpit/system terminology, not enough by itself for emergency steps.",
        },
      ],
      verification: "needs-source",
      tags: ["fire", "engine", "template"],
      notes: [
        {
          level: "warning",
          text: "This is a content template, not an authoritative emergency checklist.",
        },
        {
          level: "note",
          text: "Use short imperative steps. Keep kneeboard pages readable at 768 x 1024.",
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Confirm exact emergency condition from source material.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
        {
          id: "step-2",
          kind: "action",
          text: "Enter first verified checklist action here.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
        {
          id: "step-3",
          kind: "decision",
          text: "If condition persists, choose the verified branch.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
          branches: [
            {
              label: "Persists",
              next: "Add source-checked follow-on actions",
              verification: "needs-source",
              citations: [],
            },
            {
              label: "Cleared",
              next: "Add source-checked recovery actions",
              verification: "needs-source",
              citations: [],
            },
          ],
        },
      ],
      flashcards: [
        {
          front: "What makes a procedure eligible for source-checked status?",
          back: "Every step, branch, warning, and recovery action has been checked against the cited source.",
        },
      ],
    },
    {
      id: "fa18c-hydraulic-failure-draft",
      module: "fa-18c",
      title: "Hydraulic Failure - Authoring Template",
      category: "Flight Controls",
      severity: "urgent",
      summary:
        "Draft template for building a verified hydraulic failure checklist from source material.",
      sourceRef: "Source required before use",
      citations: [],
      verification: "needs-source",
      tags: ["hydraulic", "flight-controls", "template"],
      notes: [
        {
          level: "caution",
          text: "Separate indication checks from corrective actions so procedure cards stay useful.",
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Record verified indications from the source.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
        {
          id: "step-2",
          kind: "action",
          text: "Record verified cockpit action.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
        {
          id: "step-3",
          kind: "action",
          text: "Record verified recovery or landing consideration.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
      ],
      flashcards: [
        {
          front: "Why split indications and actions?",
          back: "It supports quick recognition practice without training the wrong muscle memory.",
        },
      ],
    },
    {
      id: "fa18c-dual-engine-flameout-draft",
      module: "fa-18c",
      title: "Dual Engine Flameout - Research Candidate",
      category: "Engines",
      severity: "critical",
      summary:
        "Research located this as a common F/A-18C emergency topic. Steps are intentionally blank until source-authored and checked.",
      sourceRef: "Candidate identified from cross-check sources; primary source still required",
      citations: [
        {
          sourceId: "flightchecklist-fa18c-emergency",
          locator: "Emergency procedures topic list",
          note: "Used only to identify topic coverage.",
        },
      ],
      verification: "source-located",
      tags: ["engine", "flameout", "restart", "candidate"],
      notes: [
        {
          level: "warning",
          text: "No operational checklist steps have been authored for this procedure yet.",
          verification: "needs-source",
          citations: [],
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Author recognition cues and restart decision points from a primary source.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
      ],
      flashcards: [],
    },
    {
      id: "fa18c-ejection-draft",
      module: "fa-18c",
      title: "Ejection / Abandon Aircraft - Research Candidate",
      category: "Survival",
      severity: "critical",
      summary:
        "High-priority decision aid candidate. Needs source-checked decision criteria and any DCS-specific constraints.",
      sourceRef: "Candidate identified from cross-check sources; primary source still required",
      citations: [
        {
          sourceId: "flightchecklist-fa18c-emergency",
          locator: "Emergency procedures topic list",
          note: "Used only to identify topic coverage.",
        },
      ],
      verification: "source-located",
      tags: ["ejection", "survival", "decision-aid", "candidate"],
      notes: [
        {
          level: "warning",
          text: "Decision criteria must be checked carefully before this is exported for kneeboard use.",
          verification: "needs-source",
          citations: [],
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Author source-checked abandon-aircraft criteria and immediate actions.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
      ],
      flashcards: [],
    },
    {
      id: "fa18c-jettison-stores-draft",
      module: "fa-18c",
      title: "Stores Jettison - Research Candidate",
      category: "Stores",
      severity: "urgent",
      summary:
        "Emergency stores jettison candidate. Needs primary-source handling for selective versus emergency jettison.",
      sourceRef: "Candidate identified from cross-check sources; primary source still required",
      citations: [
        {
          sourceId: "flightchecklist-fa18c-emergency",
          locator: "Emergency procedures topic list",
          note: "Used only to identify topic coverage.",
        },
        {
          sourceId: "dcs-user-files-fa18c-kneeboard-suite",
          locator: "Ordnance and kneeboard suite listing",
          note: "Useful for stores terminology and kneeboard structure.",
        },
      ],
      verification: "source-located",
      tags: ["stores", "jettison", "ordnance", "candidate"],
      notes: [
        {
          level: "caution",
          text: "Keep emergency jettison, selective jettison, and normal stores management clearly separated.",
          verification: "needs-source",
          citations: [],
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Author source-checked jettison mode selection and confirmation steps.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
      ],
      flashcards: [],
    },
    {
      id: "fa18c-bolter-waveoff-draft",
      module: "fa-18c",
      title: "Bolter / Wave-Off - Research Candidate",
      category: "Carrier Recovery",
      severity: "urgent",
      summary:
        "Carrier recovery abnormal candidate. Needs source-checked carrier procedure and DCS Supercarrier context.",
      sourceRef: "Candidate identified from cross-check sources; carrier-source verification required",
      citations: [
        {
          sourceId: "flightchecklist-fa18c-emergency",
          locator: "Emergency procedures topic list",
          note: "Used only to identify topic coverage.",
        },
        {
          sourceId: "dcs-user-files-fa18c-kneeboard-suite",
          locator: "CASE recovery kneeboard references",
          note: "Useful for kneeboard structure and recovery context.",
        },
      ],
      verification: "source-located",
      tags: ["carrier", "bolter", "waveoff", "candidate"],
      notes: [
        {
          level: "note",
          text: "Treat this separately from aircraft-system emergencies; it belongs in carrier recovery abnormal procedures.",
          verification: "needs-source",
          citations: [],
        },
      ],
      steps: [
        {
          id: "step-1",
          kind: "verify",
          text: "Author source-checked wave-off/bolter actions and pattern re-entry criteria.",
          verification: "needs-source",
          confidence: "low",
          citations: [],
        },
      ],
      flashcards: [],
    },
  ],
};

export const fa18c = moduleSchema.parse(fa18cDraft);
