import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "content");
const required = ["module", "title", "status"];
const allowedStatuses = new Set([
  "draft",
  "needs-source",
  "source-located",
  "paraphrased",
  "source-checked",
  "sim-tested",
  "retired",
]);

const files = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith(".md")) files.push(full);
  }
}

function parseFrontmatter(text, file) {
  if (!text.startsWith("---\n")) {
    throw new Error(`${file}: missing frontmatter`);
  }
  const end = text.indexOf("\n---", 4);
  if (end === -1) throw new Error(`${file}: unterminated frontmatter`);
  const raw = text.slice(4, end).trim();
  const data = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    data[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return data;
}

await walk(root);

const errors = [];
for (const file of files) {
  const text = await readFile(file, "utf8");
  try {
    const data = parseFrontmatter(text, path.relative(process.cwd(), file));
    for (const key of required) {
      if (!data[key]) errors.push(`${path.relative(process.cwd(), file)}: missing ${key}`);
    }
    if (data.status && !allowedStatuses.has(data.status)) {
      errors.push(`${path.relative(process.cwd(), file)}: invalid status ${data.status}`);
    }
  } catch (error) {
    errors.push(error.message);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${files.length} Markdown content files.`);
