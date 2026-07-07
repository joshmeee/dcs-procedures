# DCS Procedures

Markdown-first emergency and abnormal procedure documentation for DCS modules.

Initial target: F/A-18C Hornet.

The repository is designed so contributors can build accurate source-backed Markdown first, then the app can render those files into:

- Interactive clickable web checklist
- Browser-printable PDF
- Procedure-card TSV for compact emergency reference
- DCS kneeboard PNG pages

Important: files have a `status`. Do not use `draft`, `needs-source`, or `source-located` procedures as operational checklists.

## Content

- Canonical Markdown: `content/`
- FA-18C starter module: `content/modules/fa-18c/`
- Source registry: `content/modules/fa-18c/sources.md`
- Contribution rules: `CONTRIBUTING.md`
- Deep research brief: `docs/deep-research-agent-brief.md`
- Module inventory: `docs/module-inventory.md`
- Priority roadmap: `docs/priority-roadmap.md`
- Authoring model: `docs/authoring-model.md`

## Content Standard

Procedure files should be checklist-first. Put the usable steps at the top, then recognition cues, decision points, DCS notes, sources, conflicts, procedure cards, and review history.

Procedure cards are not for study. They are compact emergency-reference cards that can later feed Anki-style viewers, kneeboard cards, or quick-action UI panels.

Use `content/templates/procedure-checklist-first.md` for new procedures.

## Run

```powershell
pnpm install
pnpm dev
```

## Build

```powershell
pnpm build
```

## Validate Content

```powershell
pnpm validate:content
```

## Smoke Test

With `pnpm dev` running:

```powershell
pnpm test:smoke
```

The smoke test opens the app, clicks checklist/procedure controls, exports procedure cards, exports a kneeboard PNG, and captures desktop/mobile screenshots.

## Data

Edit `src/data/fa18c.ts`. Keep each procedure compact enough for kneeboard use. Use `decision` steps for branches, `warning`/`caution` notes for critical callouts, and procedure cards for compact execution references.
