import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const modulesDir = path.join(root, "content", "modules");
const outFile = path.join(root, "src", "data", "generated-modules.ts");

const severityByTitle = (title) => {
  const text = title.toLowerCase();
  if (text.includes("ejection") || text.includes("fire") || text.includes("flameout") || text.includes("autorotation")) {
    return "critical";
  }
  if (text.includes("failure") || text.includes("damage") || text.includes("emergency") || text.includes("bolter")) {
    return "urgent";
  }
  return "normal";
};

const categoryByTitle = (title, fallback) => {
  if (fallback) return fallback;
  const text = title.toLowerCase();
  if (text.includes("carrier") || text.includes("bolter") || text.includes("wave")) return "Carrier Recovery";
  if (text.includes("stores") || text.includes("jettison")) return "Stores";
  return "Emergency";
};

const moduleNameFromReadme = async (modulePath, slug) => {
  try {
    const readme = await readFile(path.join(modulePath, "README.md"), "utf8");
    const heading = readme.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if (heading) return heading;
  } catch {
    // Fall through to slug formatting.
  }
  return slug
    .split("-")
    .map((part) => part.toUpperCase())
    .join(" ");
};

const parseFrontmatter = (text) => {
  if (!text.startsWith("---")) return {};
  const end = text.indexOf("\n---", 3);
  if (end === -1) return {};
  const raw = text.slice(3, end).trim();
  const data = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (match) data[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return data;
};

const sectionAfter = (text, heading) => {
  const start = text.indexOf(`## ${heading}`);
  if (start === -1) return "";
  const rest = text.slice(start + heading.length + 3);
  const next = rest.search(/\n##\s+/);
  return next === -1 ? rest.trim() : rest.slice(0, next).trim();
};

const parseMarkdownTable = (section) => {
  const lines = section
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && line.endsWith("|"));
  if (lines.length < 3) return [];
  const headers = splitRow(lines[0]);
  return lines.slice(2).map((line) => {
    const cells = splitRow(line);
    return Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ""]));
  });
};

const splitRow = (line) => line.slice(1, -1).split("|").map((cell) => cell.trim());

const stripMarkdown = (text) =>
  text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

const bulletItems = (section) =>
  section
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => stripMarkdown(line.slice(2)))
    .filter(Boolean);

const readSources = async (modulePath) => {
  try {
    const text = await readFile(path.join(modulePath, "sources.md"), "utf8");
    const tableRows = parseMarkdownTable(text);
    return tableRows.slice(0, 8).map((row, index) => ({
      id: (row.ID || row["Source ID"] || row.Source || row["Source type"] || `source-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      title: stripMarkdown(row.Title || row.Source || row["Source type"] || `Source ${index + 1}`),
      kind: "community-guide",
      reliability: row.Reliability === "primary" || row.Reliability === "secondary" || row.Reliability === "cross-check" ? row.Reliability : row["Source type"]?.toLowerCase().includes("official") ? "primary" : "cross-check",
      access: "public-web",
      retrieved: "2026-07-08",
      licenseNote: row["License / Caveat"] || row["Reuse / License Notes"] || row.Notes || "Use as citation or cross-check only.",
      usage: row.Use || row.Usage || "Module source queue entry.",
    }));
  } catch {
    return [];
  }
};

const procedureFromFile = async (file, moduleSlug, moduleName) => {
  const text = await readFile(file, "utf8");
  const fm = parseFrontmatter(text);
  const title = fm.title || text.match(/^#\s+(.+)$/m)?.[1]?.trim() || path.basename(file, ".md");
  const status = fm.status || "source-located";
  const quickRows = parseMarkdownTable(sectionAfter(text, "Quick Checklist"));
  const cardRows = parseMarkdownTable(sectionAfter(text, "Procedure Cards"));
  const recognition = bulletItems(sectionAfter(text, "Recognition Cues"));
  const notes = [
    ...(status === "source-checked" || status === "sim-tested"
      ? []
      : [{
          level: "warning",
          text: "Not ready for operational use until exact source locators and DCS version test notes are added.",
          verification: status,
        }]),
    ...recognition.slice(0, 2).map((item) => ({ level: "note", text: item, verification: status })),
  ];

  const steps = quickRows.length
    ? quickRows.map((row, index) => ({
        id: `step-${index + 1}`,
        kind: (row.Action || "").toLowerCase().includes("?") ? "decision" : "action",
        text: stripMarkdown(row.Action || row.Card || row.Back || "Review source procedure."),
        verification: row.Verification || status,
        confidence: status === "sim-tested" || status === "source-checked" ? "high" : status === "paraphrased" ? "medium" : "low",
        citations: row.Citation ? [{ sourceId: "module-source-queue", locator: stripMarkdown(row.Citation) }] : [],
      }))
    : [{
        id: "step-1",
        kind: "verify",
        text: "Review source queue and author exact module procedure before operational use.",
        verification: status,
        confidence: "low",
        citations: [],
      }];

  const flashcards = cardRows.map((row) => ({
    front: stripMarkdown(row.Front || row.Trigger || row.Card || title),
    back: stripMarkdown(row.Back || row.Card || row.Status || "Review source-backed procedure."),
    verification: row.Status || status,
    citations: row.Citation ? [{ sourceId: "module-source-queue", locator: stripMarkdown(row.Citation) }] : [],
  }));

  return {
    id: `${moduleSlug}-${path.basename(file, ".md")}`,
    module: moduleSlug,
    title,
    category: categoryByTitle(title, fm.category),
    severity: fm.severity || severityByTitle(title),
    summary: stripMarkdown(sectionAfter(text, "Purpose").split(/\r?\n/)[0] || `${moduleName} ${title} checklist for DCS/simulation use only.`),
    sourceRef: status === "paraphrased" ? "Paraphrased cross-check content; exact locators and DCS test required." : "Starter module procedure from source queue; exact locators and DCS test required.",
    citations: [],
    verification: status,
    tags: [moduleSlug, ...title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).slice(0, 5)],
    steps,
    notes,
    flashcards,
  };
};

const entries = await readdir(modulesDir, { withFileTypes: true });
const modules = [];

for (const entry of entries.filter((item) => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
  const modulePath = path.join(modulesDir, entry.name);
  const emergencyPath = path.join(modulePath, "emergency");
  let procedureFiles = [];
  try {
    procedureFiles = (await readdir(emergencyPath, { withFileTypes: true }))
      .filter((item) => item.isFile() && item.name.endsWith(".md"))
      .map((item) => path.join(emergencyPath, item.name))
      .sort();
  } catch {
    continue;
  }
  if (!procedureFiles.length) continue;
  const name = await moduleNameFromReadme(modulePath, entry.name);
  const procedures = [];
  for (const file of procedureFiles) {
    procedures.push(await procedureFromFile(file, entry.name, name));
  }
  modules.push({
    id: entry.name,
    name,
    shortName: name.replace(/^DCS\s+/i, "").split(/\s+/).slice(0, 3).join(" "),
    sources: await readSources(modulePath),
    procedures,
  });
}

const source = `import { moduleSchema } from "../lib/types";\n\nconst generatedModuleInputs = ${JSON.stringify(modules, null, 2)};\n\nexport const generatedModules = generatedModuleInputs.map((module) => moduleSchema.parse(module));\n`;

await writeFile(outFile, source, "utf8");
console.log(`Generated ${modules.length} modules with ${modules.reduce((sum, module) => sum + module.procedures.length, 0)} procedures.`);
