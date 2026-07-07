# Source Workflow

This project is intended to scale across DCS modules. The source workflow is the same for every aircraft.

## Source Tiers

1. Primary: official module manual, module developer manual, or an owned/manual source the user is entitled to use.
2. Secondary: Chuck's Guides, official/developer forum posts, and DCS-specific explanatory guides.
3. Cross-check: DCS User Files kneeboards, Mudspike, YouTube, Hoggit/Reddit, Discord/forum notes.
4. Unverified: uncited posts, old comments, reuploaded manuals with unclear rights.

## Extraction Rules

- Store authored checklist text, not copied manual paragraphs.
- Keep citations at module, procedure, step, branch, note, and procedure-card level.
- A procedure cannot be `source-checked` unless every step, branch, note, and procedure card has citations.
- Public exports should default to `source-checked` and `sim-tested`; lower statuses are authoring material.
- Use forum/Reddit/YouTube sources to find omissions and DCS-specific control names, not to override primary references.
- For videos, cite the URL and timestamp range. Do not transcribe long sequences.

## Module Onboarding

1. Add a module file under `src/data/<module>.ts`.
2. Register sources in the module's `sources` array.
3. Add draft procedure titles from source tables of contents and community demand signals.
4. Convert each procedure to short authored steps.
5. Attach citations and status to every step, branch, note, and procedure card.
6. Run `pnpm build` and `pnpm test:smoke`.
7. Only then export PDF/procedure cards/kneeboard pages.

## Registry Fields

Each module source should capture:

- `source_channel`: official docs, developer manual, DCS User Files, ED Forums, Chuck's Guides, Hoggit/Reddit, YouTube, repo, or personal notes.
- `reliability`: primary, secondary, cross-check, or unverified.
- `access`: owned, public-web, restricted, or unknown.
- `licenseNote`: exact visible license or a note that no reuse license was visible.
- `usage`: what the source is allowed to do in this project.
- `retrieved`: date checked.

For each procedure item, keep citations at the smallest meaningful level. A procedure-level citation is not enough to certify all steps.

## Search Patterns

- `site:digitalcombatsimulator.com/en/downloads/documentation/ DCS <module> manual`
- `site:files.digitalcombatsimulator.com/en/files/ <module> kneeboard checklist emergency`
- `site:forum.dcs.world <module> emergency procedures checklist`
- `Chuck's Guide DCS <module>`
- `site:reddit.com/r/hoggit <module> checklist kneeboard emergency`
- `DCS <module> emergency procedure tutorial`
- `site:forums.mudspike.com <module> checklist DCS`
- `<developer> <module> manual emergency procedures`
- `site:wiki.hoggitworld.com/view <module> Manuals Documents`
- `GitHub DCS kneeboard <module> emergency checklist`

## Priority Module Seeds

Start with modules where documentation and community material are likely to be rich:

- F/A-18C
- F-16C
- A-10C II
- F-14A/B
- F-4E
- F-5E
- AV-8B
- MiG-21bis
- AH-64D
- Ka-50
- UH-1H
- F-15E
