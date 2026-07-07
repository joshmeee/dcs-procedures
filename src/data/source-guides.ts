import type { DcsModule } from "../lib/types";

export type ModuleSeed = Pick<DcsModule, "id" | "name" | "shortName" | "sources" | "procedures">;

export const sourceTiers = [
  {
    tier: "primary",
    use: "Anchor source for procedure wording and verification status.",
    examples: ["official DCS manual", "module developer manual", "owned NATOPS-style reference"],
  },
  {
    tier: "secondary",
    use: "Useful for simulator-specific interpretation and UI/control naming.",
    examples: ["Chuck's Guides", "developer forum posts", "official training notes"],
  },
  {
    tier: "cross-check",
    use: "Good for finding omissions, kneeboard layout ideas, and common pilot workflow variants.",
    examples: ["DCS User Files kneeboard packs", "Mudspike", "Hoggit/Reddit", "YouTube tutorials"],
  },
  {
    tier: "unverified",
    use: "Discovery only. Never marks a step source-checked.",
    examples: ["uncited forum comments", "old posts", "reuploaded manuals with unclear rights"],
  },
] as const;

export const extractionRules = [
  "Do not paste whole manual sections into the data file.",
  "Paraphrase into sim-use checklist steps unless the source license allows reuse.",
  "Every source-checked step needs at least one primary or secondary citation locator.",
  "Use cross-check sources to find missing branches, not to override primary references.",
  "Keep kneeboard pages short: one emergency or one branch per PNG when possible.",
  "Mark procedures needs-source until all steps, notes, and branches have citations.",
] as const;

export const sourceDiscoveryChannels = [
  {
    channel: "Official DCS documentation",
    queryPattern: "site:digitalcombatsimulator.com/en/downloads/documentation/ DCS <module> manual",
    reliability: "primary",
    caveat: "Some official early-access guides omit emergency procedures.",
  },
  {
    channel: "Developer module manuals",
    queryPattern: "<developer> <module> manual emergency procedures",
    reliability: "primary",
    caveat: "Strong for third-party modules such as Heatblur F-14/F-4. Link and cite, do not mirror.",
  },
  {
    channel: "DCS User Files",
    queryPattern: "site:files.digitalcombatsimulator.com/en/files/ <module> kneeboard checklist emergency",
    reliability: "cross-check",
    caveat: "Check each file license. Many are freeware, but scope varies by author.",
  },
  {
    channel: "ED forums",
    queryPattern: "site:forum.dcs.world <module> emergency procedures checklist",
    reliability: "cross-check",
    caveat: "Forum posts are good leads, not final authority.",
  },
  {
    channel: "Chuck's Guides",
    queryPattern: "Chuck's Guide DCS <module>",
    reliability: "secondary",
    caveat: "Excellent DCS-specific explanation; cite and paraphrase.",
  },
  {
    channel: "Hoggit / Reddit",
    queryPattern: "site:reddit.com/r/hoggit <module> checklist kneeboard emergency",
    reliability: "unverified",
    caveat: "Use for demand signals and missing-topic discovery only.",
  },
  {
    channel: "Hoggit Wiki",
    queryPattern: "site:wiki.hoggitworld.com/view <module> Manuals Documents",
    reliability: "cross-check",
    caveat: "Useful index layer for manual and tutorial links; not a primary procedure source.",
  },
  {
    channel: "YouTube",
    queryPattern: "DCS <module> emergency procedure tutorial",
    reliability: "cross-check",
    caveat: "Cite video and timestamp. Do not transcribe long procedural sequences.",
  },
  {
    channel: "Mudspike and other sim forums",
    queryPattern: "site:forums.mudspike.com <module> checklist DCS",
    reliability: "cross-check",
    caveat: "Good curation signal; follow through to original files when possible.",
  },
  {
    channel: "Checklist repositories",
    queryPattern: "GitHub DCS kneeboard <module> emergency checklist",
    reliability: "cross-check",
    caveat: "Check repository license and accuracy disclaimers per project.",
  },
] as const;

export const moduleBacklogSeeds = [
  "F/A-18C",
  "F-16C",
  "A-10C II",
  "F-14A/B",
  "F-4E",
  "F-5E",
  "AV-8B",
  "MiG-21bis",
  "AH-64D",
  "Ka-50",
  "UH-1H",
  "F-15E",
] as const;
