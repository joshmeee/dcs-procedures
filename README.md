# DCS Procedures

Markdown-first emergency and abnormal procedure documentation for DCS modules.

Initial target: F/A-18C Hornet.

The repository is designed so contributors can build accurate source-backed Markdown first, then the app can render those files into:

- Interactive clickable web checklist
- Browser-printable PDF
- Anki-compatible flashcard TSV
- DCS kneeboard PNG pages

Important: files have a `status`. Do not use `draft`, `needs-source`, or `source-located` procedures as operational checklists.

## Content

- Canonical Markdown: `content/`
- FA-18C starter module: `content/modules/fa-18c/`
- Source registry: `content/modules/fa-18c/sources.md`
- Contribution rules: `CONTRIBUTING.md`
- Deep research brief: `docs/deep-research-agent-brief.md`

## Content Standard

Procedure files should be checklist-first. Put the usable steps at the top, then recognition cues, decision points, DCS notes, sources, conflicts, flashcards, and review history.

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

The smoke test opens the app, clicks checklist/procedure controls, exports flashcards, exports a kneeboard PNG, and captures desktop/mobile screenshots.

## Data

Edit `src/data/fa18c.ts`. Keep each procedure compact enough for kneeboard use. Use `decision` steps for branches, `warning`/`caution` notes for critical callouts, and `flashcards` for study prompts.
