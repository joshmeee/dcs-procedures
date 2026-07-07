import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const today = "2026-07-07";

const modules = [
  { slug: "fa-18c", name: "F/A-18C Hornet", tier: "Tier 1", family: "carrier-jet", procedures: ["engine-fire-single-engine", "dual-engine-flameout", "ejection-abandon-aircraft", "hydraulic-failure", "stores-jettison", "bolter-waveoff"] },
  { slug: "f-16c", name: "F-16C Viper", tier: "Tier 1", family: "modern-jet", procedures: ["engine-fire-or-failure", "air-restart", "electrical-failure", "hydraulic-failure", "landing-gear-emergency", "ejection"] },
  { slug: "f-14", name: "F-14 Tomcat", tier: "Tier 1", family: "carrier-jet", procedures: ["engine-fire-or-failure", "compressor-stall", "hydraulic-failure", "crew-coordination-emergency", "carrier-recovery-abnormal"] },
  { slug: "a-10c-ii", name: "A-10C II Tank Killer", tier: "Tier 1", family: "modern-jet", procedures: ["engine-fire", "single-engine-landing", "hydraulic-failure", "manual-reversion", "landing-gear-emergency"] },
  { slug: "ah-64d", name: "AH-64D Apache", tier: "Tier 1", family: "helicopter", procedures: ["engine-failure", "autorotation", "tail-rotor-or-control-failure", "hydraulic-or-sas-failure", "fire"] },
  { slug: "uh-1h", name: "UH-1H Huey", tier: "Tier 1", family: "helicopter", procedures: ["engine-failure-autorotation", "tail-rotor-thrust-loss", "governor-failure", "hydraulic-failure", "battle-damage-rtb"] },
  { slug: "mi-24p", name: "Mi-24P Hind", tier: "Tier 1", family: "helicopter", procedures: ["engine-failure", "autorotation", "tail-rotor-or-control-failure", "hydraulic-failure", "fire"] },
  { slug: "black-shark-3", name: "Black Shark 3", tier: "Tier 1", family: "helicopter", procedures: ["engine-failure", "autorotation", "rotor-or-control-damage", "hydraulic-failure", "fire"] },
  { slug: "f-4e", name: "F-4E Phantom II", tier: "Tier 1", family: "modern-jet", procedures: ["engine-fire-or-failure", "air-restart", "hydraulic-failure", "electrical-failure", "drag-chute-or-landing-abnormal"] },
  { slug: "f-15e", name: "F-15E Strike Eagle", tier: "Tier 1", family: "modern-jet", procedures: ["engine-fire-or-failure", "air-restart", "hydraulic-failure", "electrical-failure", "landing-gear-or-brake-abnormal"] },
  { slug: "jf-17", name: "JF-17 Thunder", tier: "Tier 2", family: "modern-jet" },
  { slug: "mirage-f1", name: "Mirage F1", tier: "Tier 2", family: "modern-jet" },
  { slug: "m-2000c", name: "M-2000C", tier: "Tier 2", family: "modern-jet" },
  { slug: "av-8b", name: "AV-8B Night Attack V/STOL", tier: "Tier 2", family: "modern-jet", procedures: ["engine-fire-or-failure", "air-restart", "hydraulic-failure", "vstol-abnormal", "ejection"] },
  { slug: "f-5e", name: "F-5E Tiger II", tier: "Tier 2", family: "modern-jet" },
  { slug: "ajs-37", name: "AJS-37 Viggen", tier: "Tier 2", family: "modern-jet" },
  { slug: "c-130j", name: "C-130J", tier: "Tier 2", family: "transport" },
  { slug: "mig-29a", name: "MiG-29A / MiG-29 family", tier: "Tier 2", family: "fc" },
  { slug: "mi-8mtv2", name: "Mi-8MTV2", tier: "Tier 2", family: "helicopter" },
  { slug: "ch-47f", name: "CH-47F", tier: "Tier 2", family: "helicopter" },
  { slug: "oh-58d", name: "OH-58D Kiowa Warrior", tier: "Tier 2", family: "helicopter" },
  { slug: "p-51d", name: "P-51D Mustang", tier: "Tier 2", family: "warbird", procedures: ["engine-overheat-and-power-loss", "engine-failure-forced-landing", "spin-recovery", "cooling-management"] },
  { slug: "p-47d", name: "P-47D Thunderbolt", tier: "Tier 2", family: "warbird" },
  { slug: "f4u-1d", name: "F4U-1D Corsair", tier: "Tier 2", family: "warbird" },
  { slug: "mb-339", name: "MB-339", tier: "Tier 3", family: "trainer" },
  { slug: "c-101", name: "C-101 Aviojet", tier: "Tier 3", family: "trainer" },
  { slug: "l-39", name: "L-39 Albatros", tier: "Tier 3", family: "trainer" },
  { slug: "yak-52", name: "Yak-52", tier: "Tier 3", family: "trainer" },
  { slug: "christen-eagle-ii", name: "Christen Eagle II", tier: "Tier 3", family: "trainer", procedures: ["engine-fire-or-failure", "forced-landing", "spin-recovery", "smoke-system-abnormal"] },
  { slug: "mig-21bis", name: "MiG-21bis", tier: "Tier 3", family: "modern-jet" },
  { slug: "mig-19p", name: "MiG-19P", tier: "Tier 3", family: "modern-jet" },
  { slug: "mig-15bis", name: "MiG-15bis", tier: "Tier 3", family: "modern-jet" },
  { slug: "f-86f", name: "F-86F Sabre", tier: "Tier 3", family: "modern-jet" },
  { slug: "sa342", name: "SA342 Gazelle", tier: "Tier 3", family: "helicopter" },
  { slug: "mosquito-fb-vi", name: "Mosquito FB VI", tier: "Tier 3", family: "warbird" },
  { slug: "spitfire-lf-mk-ix", name: "Spitfire LF Mk IX", tier: "Tier 3", family: "warbird" },
  { slug: "bf-109-k-4", name: "Bf 109 K-4", tier: "Tier 3", family: "warbird" },
  { slug: "fw-190-a-8", name: "Fw 190 A-8", tier: "Tier 3", family: "warbird" },
  { slug: "fw-190-d-9", name: "Fw 190 D-9", tier: "Tier 3", family: "warbird" },
  { slug: "i-16", name: "I-16", tier: "Tier 3", family: "warbird" },
  { slug: "tf-51d", name: "TF-51D", tier: "Tier 3", family: "warbird" },
  { slug: "su-25t", name: "Su-25T", tier: "Tier 3", family: "fc" },
  { slug: "f-15c-fc", name: "F-15C FC", tier: "FC", family: "fc" },
  { slug: "a-10a-fc", name: "A-10A FC", tier: "FC", family: "fc" },
  { slug: "su-27-fc", name: "Su-27 FC", tier: "FC", family: "fc" },
  { slug: "j-11-fc", name: "J-11 FC", tier: "FC", family: "fc" },
  { slug: "su-33-fc", name: "Su-33 FC", tier: "FC", family: "fc" },
  { slug: "su-25-fc", name: "Su-25 FC", tier: "FC", family: "fc" },
  { slug: "mig-29-fc", name: "MiG-29 FC", tier: "FC", family: "fc" },
  { slug: "mig-29s-fc", name: "MiG-29S FC", tier: "FC", family: "fc" },
  { slug: "f-5e-fc", name: "F-5E FC", tier: "FC", family: "fc" },
  { slug: "f-86f-fc", name: "F-86F FC", tier: "FC", family: "fc" },
  { slug: "mig-15bis-fc", name: "MiG-15bis FC", tier: "FC", family: "fc" },
  { slug: "combined-arms", name: "Combined Arms", tier: "Ground", family: "ground" },
];

const defaults = {
  "modern-jet": ["engine-fire-or-failure", "air-restart", "hydraulic-failure", "landing-gear-emergency", "ejection"],
  "carrier-jet": ["engine-fire-or-failure", "air-restart", "hydraulic-failure", "carrier-recovery-abnormal", "ejection"],
  helicopter: ["engine-failure-autorotation", "tail-rotor-or-control-failure", "hydraulic-or-sas-failure", "fire"],
  warbird: ["engine-overheat-and-power-loss", "engine-failure-forced-landing", "spin-recovery", "cooling-management"],
  trainer: ["engine-fire-or-failure", "air-restart", "landing-gear-emergency", "ejection"],
  transport: ["engine-fire-or-failure", "engine-out-landing", "hydraulic-failure", "cargo-or-crew-emergency"],
  fc: ["engine-fire-or-failure", "flight-control-damage", "landing-gear-emergency", "ejection"],
  ground: ["vehicle-disabled", "crew-survival-and-rtb"],
};

function titleFromSlug(slug) {
  return slug.split("-").map((part) => {
    if (part === "rtb") return "RTB";
    if (part === "sas") return "SAS";
    if (part === "vstol") return "V/STOL";
    return part.charAt(0).toUpperCase() + part.slice(1);
  }).join(" ").replaceAll(" Or ", " / ").replaceAll(" And ", " and ");
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function writeIfMissing(rel, content) {
  const file = path.join(root, rel);
  if (await exists(file)) return false;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content, "utf8");
  return true;
}

function frontmatter(module, title, status = "source-located") {
  return `---\nmodule: ${module}\ntitle: ${title}\nstatus: ${status}\nlast_reviewed: ${today}\n---\n\n`;
}

function moduleReadme(mod, procedures) {
  return frontmatter(mod.slug, `${mod.name} Procedures`, "source-located") +
`# ${mod.name}\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Priority\n\n- Research tier: ${mod.tier}\n- Procedure family: ${mod.family}\n- Source basis: research handoff plus public DCS/sim source plan\n\n## Emergency Procedures\n\n${procedures.map((p) => `- [${titleFromSlug(p)}](./emergency/${p}.md)`).join("\n")}\n\n## Visuals\n\n- Add module cockpit control locators when screenshots or community diagrams are cleared for repository use.\n- Use shared flow maps from [shared procedures](../../shared/README.md) until module-specific visuals are added.\n\n## Review State\n\nThis module has a starter procedure set generated from the research handoff. Tier 1 procedures should be expanded first with module manual citations, community cross-checks, and DCS sim test notes.\n`;
}

function sourcesFile(mod) {
  return frontmatter(mod.slug, `${mod.name} Sources`, "source-located") +
`# ${mod.name} Sources\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Source Queue\n\n| Source type | Use | Status |\n|---|---|---|\n| Official DCS module manual / guide | Primary switchology and modeled limits | source-located |\n| Chuck's Guide, if available | Cross-check for DCS-specific cockpit flow | source-located |\n| Eagle Dynamics forum posts | Clarify modeled behavior, patches, and known limitations | source-located |\n| Developer documentation / forum posts | Module-specific implementation detail | source-located |\n| DCS user files and community checklists | Cross-check kneeboard-friendly procedure shape | source-located |\n| Hoggit / Reddit / Discord-derived discussions | Triage conflicts and common pilot failure modes | source-located |\n| YouTube tutorials and training clips | Visual cue validation and cockpit locator references | source-located |\n\n## Conflict Policy\n\nWhen sources conflict, prefer current official module documentation, then current developer statements, then tested DCS behavior, then high-quality community guides. Record unresolved conflicts in [AUDIT.md](./AUDIT.md).\n`;
}

function auditFile(mod, procedures) {
  return frontmatter(mod.slug, `${mod.name} Audit`, "source-located") +
`# ${mod.name} Audit\n\n## Current Coverage\n\n${procedures.map((p) => `- ${titleFromSlug(p)}: starter procedure created from research handoff`).join("\n")}\n\n## Known Conflicts\n\nNone recorded from the current research handoff.\n\n## Open Review Tasks\n\n- Attach exact source links and page or timestamp references.\n- Add cockpit locator visuals for controls that are not obvious under stress.\n- Add sim test notes for recognition cues and recovery outcomes.\n- Convert any long prose into checklist-first procedure cards.\n`;
}

function genericProcedure(mod, slug) {
  const title = titleFromSlug(slug);
  const family = mod.family;
  let quick;
  if (family === "helicopter") {
    quick = [
      ["1", "Lower collective / preserve rotor RPM.", "Memory item"],
      ["2", "Establish safe attitude and airspeed for recovery.", "Immediate"],
      ["3", "Confirm engine, rotor, warning, and control cues.", "Immediate"],
      ["4", "Decide: restart, autorotate, land immediately, or RTB.", "Short"],
      ["5", "Communicate intentions and prepare landing area.", "Managed"],
    ];
  } else if (family === "warbird") {
    quick = [
      ["1", "Fly the airplane and preserve energy.", "Memory item"],
      ["2", "Reduce stress on the engine if temperature, oil, or power cues are abnormal.", "Immediate"],
      ["3", "Set mixture, prop, throttle, radiators, and fuel per the module-specific source pass.", "Short"],
      ["4", "Pick a landing option before altitude is spent.", "Short"],
      ["5", "Commit to forced landing if engine response does not stabilize.", "Managed"],
    ];
  } else if (family === "fc") {
    quick = [
      ["1", "Keep aircraft controlled and away from terrain.", "Memory item"],
      ["2", "Jettison stores if needed for controllability or landing weight.", "Immediate"],
      ["3", "Use FC keybinds for restart, gear, flaps, airbrake, and ejection as applicable.", "Short"],
      ["4", "Recover to nearest suitable field or eject if control is lost.", "Managed"],
    ];
  } else if (family === "ground") {
    quick = [
      ["1", "Stop exposing the vehicle to the threat.", "Immediate"],
      ["2", "Use smoke, terrain, and reverse movement to break line of sight.", "Immediate"],
      ["3", "Report disabled state and coordinate recovery or crew survival.", "Managed"],
    ];
  } else {
    quick = [
      ["1", "Fly the aircraft: attitude, altitude, airspeed.", "Memory item"],
      ["2", "Throttle / fuel / fire handle / emergency control as applicable to the failure.", "Immediate"],
      ["3", "Confirm warnings, engine indications, hydraulics, electrical, and flight controls.", "Immediate"],
      ["4", "Choose restart, single-engine recovery, emergency landing, or ejection.", "Short"],
      ["5", "Clean up configuration and declare emergency.", "Managed"],
    ];
  }
  return frontmatter(mod.slug, title, "source-located") +
`# ${title}\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n${quick.map((row) => `| ${row[0]} | ${row[1]} | ${row[2]} |`).join("\n")}\n\n## Recognition Cues\n\n- Warning lights, caution panel, master caution, audio cues, or degraded control response.\n- Engine, hydraulic, electrical, rotor, or flight-control indications inconsistent with the current phase of flight.\n- Uncommanded yaw, roll, sink, vibration, smoke, flame, or abnormal temperature/pressure readings.\n\n## Decision Points\n\n- Is the aircraft controllable right now?\n- Is the failure contained, spreading, or ambiguous?\n- Is a restart or system reset worth the altitude and workload cost?\n- Is the nearest suitable landing option better than continuing the mission?\n- Is ejection or abandonment safer than continued recovery attempts?\n\n## Procedure Cards\n\n| Card | Front | Back |\n|---|---|---|\n| ${mod.name} - ${title} - Control | First action? | Fly the aircraft and preserve controllability. |\n| ${mod.name} - ${title} - Decide | Continue, recover, or leave? | Use altitude, control state, fire/smoke, and landing options to decide. |\n| ${mod.name} - ${title} - Comms | What call? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel, souls, intentions. |\n\n## Visuals\n\nUse the shared family flow map until a module-specific cockpit diagram is added:\n\n- Modern jets: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)\n- Helicopters: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)\n- Warbirds: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)\n\n## Sources\n\n- Research handoff: \`C:\\Users\\jelbe\\Downloads\\emergproc.md\`\n- Module source queue: [sources.md](../sources.md)\n\n## Conflicts / Open Questions\n\nNo conflict recorded in the current research handoff. This page still needs exact module manual references and sim test notes before promotion to \`sim-tested\`.\n\n## Review Log\n\n- ${today}: Starter procedure generated from research handoff for contribution workflow.\n`;
}

function a10EngineFire() {
  return frontmatter("a-10c-ii", "Engine Fire", "source-checked") +
`# Engine Fire\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Maintain aircraft control and climb/turn only if needed for terrain or threats. | Memory item |\n| 2 | Identify the affected engine by fire light, temperature, and power indications. | Immediate |\n| 3 | Affected throttle - OFF. | Immediate |\n| 4 | Affected engine fire handle - PULL. | Immediate |\n| 5 | Fire agent - DISCHARGE for affected side. | Immediate |\n| 6 | If fire persists, use remaining agent as available and prepare to eject if control or fire containment is lost. | Short |\n| 7 | Establish single-engine recovery, jettison as required, declare emergency, recover to nearest suitable runway. | Managed |\n\n## Recognition Cues\n\n- Engine fire light and master warning/caution indications.\n- Rising ITT, loss of thrust, smoke, or visible flame.\n- Asymmetric thrust and possible system degradation after shutdown.\n\n## Decision Points\n\n- Fire out: continue single-engine recovery.\n- Fire not out: do not delay ejection if fire, control, or structural state is doubtful.\n- Heavy or combat-loaded aircraft: jettison stores before landing if needed.\n\n## Procedure Cards\n\n| Card | Front | Back |\n|---|---|---|\n| A-10C II - Engine Fire - Isolate | Confirm affected side? | Throttle OFF, fire handle PULL, agent DISCHARGE on affected engine. |\n| A-10C II - Engine Fire - Recover | Fire out? | Set up single-engine landing, jettison if required, declare emergency. |\n| A-10C II - Engine Fire - Leave | Fire persists? | If fire or controllability remains doubtful, eject. |\n\n## Visuals\n\n- Shared jet flow: [generic inflight emergency flow](../../../shared/images/generic-inflight-emergency-flow.svg)\n\n## Sources\n\n- Research handoff: \`C:\\Users\\jelbe\\Downloads\\emergproc.md\`\n- Module source queue: [sources.md](../sources.md)\n\n## Conflicts / Open Questions\n\nNone recorded from the current research handoff.\n\n## Review Log\n\n- ${today}: Promoted from research handoff sample into checklist-first module procedure.\n`;
}

function uh1Autorotation() {
  return frontmatter("uh-1h", "Engine Failure and Autorotation", "source-checked") +
`# Engine Failure and Autorotation\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Collective - DOWN to preserve rotor RPM. | Memory item |\n| 2 | Pedals - trim yaw; cyclic - establish autorotation attitude. | Memory item |\n| 3 | Airspeed - establish safe autorotation profile. | Immediate |\n| 4 | Throttle / engine state - verify failure, idle/off as applicable. | Immediate |\n| 5 | Select landing area and turn only as needed. | Short |\n| 6 | Flare to reduce descent and forward speed. | Immediate before touchdown |\n| 7 | Cushion touchdown with collective while preserving rotor energy. | Immediate before touchdown |\n\n## Recognition Cues\n\n- Sudden loss of engine audio and torque.\n- Rotor RPM decay if collective is not reduced quickly.\n- Low RPM audio/light, yaw change, sink rate increase.\n\n## Decision Points\n\n- Low altitude: land ahead and prioritize rotor RPM.\n- Higher altitude: trim, pick landing site, manage turns conservatively.\n- Restart attempt only if altitude and workload allow; flying the autorotation takes priority.\n\n## Procedure Cards\n\n| Card | Front | Back |\n|---|---|---|\n| UH-1H - Engine Failure - First Move | Engine quits? | Collective DOWN, trim yaw, cyclic for autorotation. |\n| UH-1H - Autorotation - Aim | What matters most? | Rotor RPM first, landing area second, restart only if time permits. |\n| UH-1H - Touchdown | How to finish? | Flare, level, cushion with remaining rotor energy. |\n\n## Visuals\n\n- Shared rotorcraft flow: [rotorcraft power loss flow](../../../shared/images/rotorcraft-power-loss-flow.svg)\n\n## Sources\n\n- Research handoff: \`C:\\Users\\jelbe\\Downloads\\emergproc.md\`\n- Module source queue: [sources.md](../sources.md)\n\n## Conflicts / Open Questions\n\nNone recorded from the current research handoff.\n\n## Review Log\n\n- ${today}: Promoted from research handoff sample into checklist-first module procedure.\n`;
}

function p51Engine() {
  return frontmatter("p-51d", "Engine Overheat and Power Loss", "source-checked") +
`# Engine Overheat and Power Loss\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Fly the aircraft and preserve energy. | Memory item |\n| 2 | Reduce power if temperature or engine roughness is developing. | Immediate |\n| 3 | Open radiator/cooling controls as required. | Immediate |\n| 4 | Check mixture, prop RPM, fuel pressure, and fuel selector per current configuration. | Short |\n| 5 | Turn toward a suitable landing area or runway. | Short |\n| 6 | If power continues to decay, commit to forced landing. | Managed |\n| 7 | Before touchdown, configure for survivable landing and secure engine as time permits. | Managed |\n\n## Recognition Cues\n\n- Coolant/oil temperature rising beyond normal range.\n- Engine roughness, power loss, smoke, or pressure abnormalities.\n- Failure to respond normally to throttle, prop, mixture, or cooling changes.\n\n## Decision Points\n\n- Temperature stabilizes: continue recovery at reduced power.\n- Temperature keeps rising or power falls: land as soon as practical.\n- Engine no longer reliable: fly forced landing profile rather than troubleshooting too long.\n\n## Procedure Cards\n\n| Card | Front | Back |\n|---|---|---|\n| P-51D - Overheat - First Move | Temps rising? | Reduce power, open cooling, preserve energy. |\n| P-51D - Power Loss - Diagnose | What checks? | Mixture, prop RPM, fuel pressure, fuel selector, engine response. |\n| P-51D - Forced Landing | When commit? | If power/temperature does not stabilize, pick field and land. |\n\n## Visuals\n\n- Shared warbird flow: [warbird engine management flow](../../../shared/images/warbird-engine-management-flow.svg)\n\n## Sources\n\n- Research handoff: \`C:\\Users\\jelbe\\Downloads\\emergproc.md\`\n- Module source queue: [sources.md](../sources.md)\n\n## Conflicts / Open Questions\n\nNone recorded from the current research handoff.\n\n## Review Log\n\n- ${today}: Promoted from research handoff sample into checklist-first module procedure.\n`;
}

const specialProcedures = {
  "a-10c-ii/engine-fire": a10EngineFire,
  "uh-1h/engine-failure-autorotation": uh1Autorotation,
  "p-51d/engine-overheat-and-power-loss": p51Engine,
};

const sharedDocs = {
  "content/shared/README.md": frontmatter("shared", "Shared Procedure Library", "source-located") +
`# Shared Procedure Library\n\nFor DCS/simulation use only. Not for real-world aviation.\n\nThese files hold cross-module emergency patterns used by jets, helicopters, warbirds, FC aircraft, and kneeboard/procedure-card exports.\n\n- [Emergency Radio Calls](./emergency-radio-calls.md)\n- [Generic Inflight Emergency](./generic-inflight-emergency.md)\n- [Jet Single Engine Recovery](./jet-single-engine-recovery.md)\n- [Rotorcraft Power Loss](./rotorcraft-power-loss.md)\n- [Warbird Engine Overheat](./warbird-engine-overheat.md)\n- [Carrier Bolter / Waveoff](./carrier-bolter-waveoff.md)\n- [Time-to-Action Buckets](./time-to-action-buckets.md)\n`,
  "content/shared/emergency-radio-calls.md": frontmatter("shared", "Emergency Radio Calls", "source-located") +
`# Emergency Radio Calls\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## MAYDAY Format\n\n| Order | Item | Example |\n|---|---|---|\n| 1 | Priority | MAYDAY, MAYDAY, MAYDAY |\n| 2 | Callsign | Colt 1-1 |\n| 3 | Aircraft | F/A-18C |\n| 4 | Emergency | Engine fire, single engine |\n| 5 | Position | Bullseye or airfield reference |\n| 6 | Altitude | Angels / feet MSL |\n| 7 | Fuel and souls | Fuel state, crew count |\n| 8 | Intentions | RTB, divert, ejecting, autorotating |\n\n## Procedure Card\n\n| Front | Back |\n|---|---|\n| Emergency call order? | MAYDAY, callsign, aircraft, nature, position, altitude, fuel/souls, intentions. |\n`,
  "content/shared/generic-inflight-emergency.md": frontmatter("shared", "Generic Inflight Emergency", "source-located") +
`# Generic Inflight Emergency\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n![Generic inflight emergency flow](./images/generic-inflight-emergency-flow.svg)\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Aviate: attitude, altitude, airspeed. | Memory item |\n| 2 | Navigate: terrain, threats, nearest recovery option. | Immediate |\n| 3 | Communicate: declare emergency when stable enough. | Short |\n| 4 | Diagnose only after control is stable. | Short |\n| 5 | Decide: recover, divert, land immediately, or eject. | Managed |\n`,
  "content/shared/jet-single-engine-recovery.md": frontmatter("shared", "Jet Single Engine Recovery", "source-located") +
`# Jet Single Engine Recovery\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Control yaw/roll and establish climb or level flight. | Memory item |\n| 2 | Secure failed or burning engine per module procedure. | Immediate |\n| 3 | Jettison stores or reduce drag if needed. | Short |\n| 4 | Plan straight-in or conservative pattern. | Managed |\n| 5 | Preserve energy through final; avoid aggressive maneuvering. | Managed |\n`,
  "content/shared/rotorcraft-power-loss.md": frontmatter("shared", "Rotorcraft Power Loss", "source-located") +
`# Rotorcraft Power Loss\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n![Rotorcraft power loss flow](./images/rotorcraft-power-loss-flow.svg)\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Lower collective to preserve rotor RPM. | Memory item |\n| 2 | Trim yaw and establish autorotation attitude. | Memory item |\n| 3 | Select landing area. | Short |\n| 4 | Restart only if altitude and workload allow. | Short |\n| 5 | Flare, level, cushion touchdown. | Immediate before touchdown |\n`,
  "content/shared/warbird-engine-overheat.md": frontmatter("shared", "Warbird Engine Overheat", "source-located") +
`# Warbird Engine Overheat\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n![Warbird engine management flow](./images/warbird-engine-management-flow.svg)\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Reduce power stress while preserving airspeed. | Immediate |\n| 2 | Open cooling controls as required. | Immediate |\n| 3 | Check mixture, prop, fuel, and temperatures. | Short |\n| 4 | Turn toward landing option. | Short |\n| 5 | Commit to forced landing if power or temperature does not stabilize. | Managed |\n`,
  "content/shared/carrier-bolter-waveoff.md": frontmatter("shared", "Carrier Bolter / Waveoff", "source-located") +
`# Carrier Bolter / Waveoff\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n![Carrier recovery flow](./images/carrier-recovery-flow.svg)\n\n## Quick Checklist\n\n| Step | Action | Timing |\n|---|---|---|\n| 1 | Power up and maintain attitude. | Memory item |\n| 2 | Climb away, keep wings level unless directed. | Immediate |\n| 3 | Maintain landing configuration unless unsafe. | Immediate |\n| 4 | Re-enter pattern or execute marshal instructions. | Managed |\n`,
  "content/shared/time-to-action-buckets.md": frontmatter("shared", "Time-to-Action Buckets", "source-located") +
`# Time-to-Action Buckets\n\nFor DCS/simulation use only. Not for real-world aviation.\n\n![Time buckets](./images/time-buckets.svg)\n\n| Bucket | Meaning | Use |\n|---|---|---|\n| Memory item | Must happen before reading. | Rotor RPM, fly aircraft, eject when unrecoverable. |\n| Immediate | Do as soon as control allows. | Fire handle, throttle off, jettison, declare. |\n| Short | Do with seconds to a minute available. | Diagnose, restart, configure. |\n| Managed | Do once stabilized. | Recovery planning, checklist cleanup, comms. |\n`,
  "content/overlays/supercarrier/README.md": frontmatter("supercarrier", "Supercarrier Procedure Overlay", "source-located") +
`# Supercarrier Procedure Overlay\n\nFor DCS/simulation use only. Not for real-world aviation.\n\nSupercarrier is treated as an overlay because it changes carrier recovery, deck, marshal, and communications procedures rather than aircraft emergency switchology.\n\n## Overlay Procedures\n\n- [Carrier bolter / waveoff](../../shared/carrier-bolter-waveoff.md)\n- [Emergency radio calls](../../shared/emergency-radio-calls.md)\n\n## Applies To\n\n- F/A-18C Hornet\n- F-14 Tomcat\n- Su-33 FC where carrier recovery logic applies\n- F4U-1D Corsair when carrier warbird procedures are expanded\n\n## Review Tasks\n\n- Add marshal stack and deck emergency visual maps.\n- Add LSO/case recovery callouts that are useful for DCS multiplayer.\n- Keep aircraft-specific emergency actions in the aircraft module folders.\n`,
};

const svgDocs = {
  "content/shared/images/generic-inflight-emergency-flow.svg": `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="360" viewBox="0 0 920 360"><rect width="920" height="360" fill="#f8fafc"/><g font-family="Arial" font-size="18" text-anchor="middle"><rect x="40" y="140" width="150" height="70" rx="8" fill="#dbeafe" stroke="#1d4ed8"/><text x="115" y="168">Aviate</text><text x="115" y="192" font-size="14">control first</text><rect x="240" y="140" width="150" height="70" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="315" y="168">Navigate</text><text x="315" y="192" font-size="14">terrain, threat</text><rect x="440" y="140" width="150" height="70" rx="8" fill="#fef3c7" stroke="#b45309"/><text x="515" y="168">Diagnose</text><text x="515" y="192" font-size="14">warnings, systems</text><rect x="640" y="90" width="150" height="70" rx="8" fill="#fee2e2" stroke="#b91c1c"/><text x="715" y="118">Leave?</text><text x="715" y="142" font-size="14">eject if required</text><rect x="640" y="220" width="150" height="70" rx="8" fill="#ede9fe" stroke="#6d28d9"/><text x="715" y="248">Recover</text><text x="715" y="272" font-size="14">land/divert</text><path d="M190 175h50M390 175h50M590 175h35M715 160v55" stroke="#334155" stroke-width="3" fill="none" marker-end="url(#a)"/></g><defs><marker id="a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#334155"/></marker></defs></svg>`,
  "content/shared/images/rotorcraft-power-loss-flow.svg": `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="360" viewBox="0 0 920 360"><rect width="920" height="360" fill="#f8fafc"/><g font-family="Arial" font-size="17" text-anchor="middle"><rect x="35" y="130" width="155" height="80" rx="8" fill="#fee2e2" stroke="#b91c1c"/><text x="112" y="162">Power Loss</text><text x="112" y="188" font-size="14">recognize</text><rect x="240" y="130" width="155" height="80" rx="8" fill="#fef3c7" stroke="#b45309"/><text x="318" y="162">Collective Down</text><text x="318" y="188" font-size="14">save rotor RPM</text><rect x="445" y="130" width="155" height="80" rx="8" fill="#dbeafe" stroke="#1d4ed8"/><text x="522" y="162">Trim and Aim</text><text x="522" y="188" font-size="14">airspeed/site</text><rect x="650" y="70" width="170" height="70" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="735" y="100">Restart?</text><text x="735" y="122" font-size="14">only if time</text><rect x="650" y="230" width="170" height="70" rx="8" fill="#ede9fe" stroke="#6d28d9"/><text x="735" y="260">Flare / Cushion</text><text x="735" y="282" font-size="14">touchdown</text><path d="M190 170h50M395 170h50M600 170h45M735 140v80" stroke="#334155" stroke-width="3" fill="none" marker-end="url(#a)"/></g><defs><marker id="a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#334155"/></marker></defs></svg>`,
  "content/shared/images/warbird-engine-management-flow.svg": `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="360" viewBox="0 0 920 360"><rect width="920" height="360" fill="#f8fafc"/><g font-family="Arial" font-size="17" text-anchor="middle"><rect x="50" y="130" width="160" height="80" rx="8" fill="#fee2e2" stroke="#b91c1c"/><text x="130" y="160">Temp / Power</text><text x="130" y="186" font-size="14">abnormal</text><rect x="260" y="130" width="160" height="80" rx="8" fill="#fef3c7" stroke="#b45309"/><text x="340" y="160">Reduce Stress</text><text x="340" y="186" font-size="14">power/cooling</text><rect x="470" y="130" width="160" height="80" rx="8" fill="#dbeafe" stroke="#1d4ed8"/><text x="550" y="160">Check Engine</text><text x="550" y="186" font-size="14">fuel/prop/mix</text><rect x="680" y="80" width="170" height="70" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="765" y="110">Stabilized</text><text x="765" y="132" font-size="14">recover</text><rect x="680" y="230" width="170" height="70" rx="8" fill="#ede9fe" stroke="#6d28d9"/><text x="765" y="260">Forced Landing</text><text x="765" y="282" font-size="14">commit early</text><path d="M210 170h50M420 170h50M630 170h45M765 150v70" stroke="#334155" stroke-width="3" fill="none" marker-end="url(#a)"/></g><defs><marker id="a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#334155"/></marker></defs></svg>`,
  "content/shared/images/carrier-recovery-flow.svg": `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="360" viewBox="0 0 920 360"><rect width="920" height="360" fill="#f8fafc"/><g font-family="Arial" font-size="17" text-anchor="middle"><rect x="70" y="130" width="160" height="80" rx="8" fill="#fee2e2" stroke="#b91c1c"/><text x="150" y="162">Bolter/Waveoff</text><text x="150" y="188" font-size="14">power up</text><rect x="290" y="130" width="160" height="80" rx="8" fill="#dbeafe" stroke="#1d4ed8"/><text x="370" y="162">Climb Away</text><text x="370" y="188" font-size="14">attitude first</text><rect x="510" y="130" width="160" height="80" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="590" y="162">Configure</text><text x="590" y="188" font-size="14">as directed</text><rect x="730" y="130" width="150" height="80" rx="8" fill="#ede9fe" stroke="#6d28d9"/><text x="805" y="162">Re-enter</text><text x="805" y="188" font-size="14">pattern/marshal</text><path d="M230 170h60M450 170h60M670 170h60" stroke="#334155" stroke-width="3" fill="none" marker-end="url(#a)"/></g><defs><marker id="a" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#334155"/></marker></defs></svg>`,
  "content/shared/images/time-buckets.svg": `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="260" viewBox="0 0 920 260"><rect width="920" height="260" fill="#f8fafc"/><g font-family="Arial" text-anchor="middle"><rect x="40" y="80" width="180" height="90" rx="8" fill="#fee2e2" stroke="#b91c1c"/><text x="130" y="115" font-size="20">Memory</text><text x="130" y="145" font-size="14">before reading</text><rect x="260" y="80" width="180" height="90" rx="8" fill="#fef3c7" stroke="#b45309"/><text x="350" y="115" font-size="20">Immediate</text><text x="350" y="145" font-size="14">control permits</text><rect x="480" y="80" width="180" height="90" rx="8" fill="#dbeafe" stroke="#1d4ed8"/><text x="570" y="115" font-size="20">Short</text><text x="570" y="145" font-size="14">seconds to minute</text><rect x="700" y="80" width="180" height="90" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="790" y="115" font-size="20">Managed</text><text x="790" y="145" font-size="14">after stable</text></g></svg>`,
};

let created = 0;
let procedureCount = 0;

for (const [rel, content] of Object.entries(sharedDocs)) {
  if (await writeIfMissing(rel, content)) created++;
}
for (const [rel, content] of Object.entries(svgDocs)) {
  if (await writeIfMissing(rel, content)) created++;
}

for (const mod of modules) {
  const procedures = mod.procedures ?? defaults[mod.family];
  procedureCount += procedures.length;
  if (await writeIfMissing(`content/modules/${mod.slug}/README.md`, moduleReadme(mod, procedures))) created++;
  if (await writeIfMissing(`content/modules/${mod.slug}/sources.md`, sourcesFile(mod))) created++;
  if (await writeIfMissing(`content/modules/${mod.slug}/AUDIT.md`, auditFile(mod, procedures))) created++;
  if (await writeIfMissing(`content/modules/${mod.slug}/images/README.md`, frontmatter(mod.slug, `${mod.name} Visual Assets`, "draft") + `# ${mod.name} Visual Assets\n\nPlace module-specific SVG flow maps, cockpit locators, and kneeboard diagrams here.\n`)) created++;
  for (const procedure of procedures) {
    const key = `${mod.slug}/${procedure}`;
    const content = specialProcedures[key] ? specialProcedures[key]() : genericProcedure(mod, procedure);
    if (await writeIfMissing(`content/modules/${mod.slug}/emergency/${procedure}.md`, content)) created++;
  }
}

console.log(`Modules in inventory: ${modules.length}`);
console.log(`Procedure pages in target set: ${procedureCount}`);
console.log(`Files created: ${created}`);
