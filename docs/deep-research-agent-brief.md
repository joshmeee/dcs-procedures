# Deep Research Agent Brief

Use this brief when asking a ChatGPT Deep Research agent or a human contributor to build procedure files.

## Goal

Produce clean Markdown emergency/abnormal procedure files for DCS modules. The output should be readable first as a checklist, with sources and audit details below.

This repo already has a broader research handoff covering module inventory, source strategy, authoring model, and priority order. Use `docs/module-inventory.md`, `docs/priority-roadmap.md`, and `docs/authoring-model.md` as repo-level context.

## Required Output Shape

Every procedure file should use this order:

1. Frontmatter
2. H1 title
3. One-line simulator-use warning
4. `## Quick Checklist`
5. `## Recognition Cues`
6. `## Decision Points`
7. `## DCS Notes`
8. `## Sources`
9. `## Conflicts / Open Questions`
10. `## Procedure Cards`
11. `## Review Log`

Do not lead with caveats, methodology, or source discussion. Put those after the usable checklist.

## Visual Requirements

Add visuals where they make execution clearer:

- Flow maps for branching procedures.
- Decision trees for eject/divert/recover choices.
- Cockpit-control locator diagrams when a procedure depends on a specific switch/button/handle.
- State diagrams for systems failures.
- Carrier pattern diagrams for bolter/wave-off procedures.

Prefer simple SVG diagrams in the module's `images/` folder. The diagram should be readable in GitHub, printable PDF, and kneeboard export.

## Research Rules

- Use all available sim-use sources: official DCS docs, developer manuals, Chuck's Guides, DCS User Files, ED forums, Hoggit/Reddit, YouTube, Mudspike, checklist sites, and GitHub kneeboard repos.
- Trust public sim-use sources unless they conflict.
- If sources conflict, do not choose silently. Record the conflict in `## Conflicts / Open Questions`.
- Write original concise checklist language. Do not paste long blocks from any source.
- Preserve exact cockpit control names when useful.
- Keep steps short enough for kneeboard export and procedure cards.
- Add source citations per step when possible.

## Status Guidance

- `source-checked`: procedure steps are supported by at least one trusted sim-use source.
- `sim-tested`: procedure has been tested in current DCS and review notes record the version/context.
- `conflict`: sources disagree on a material step, number, configuration, or condition.
- `needs-source`: no source was found for a step.

## Source Priority

1. Official DCS/developer manual or docs.
2. Strong DCS-specific community guide or checklist.
3. DCS User Files kneeboard/checklist.
4. ED forum post by credible contributor.
5. YouTube tutorial with timestamp.
6. Reddit/Hoggit/Mudspike as discovery or conflict signal.

## Return Format

Return one complete Markdown file per procedure. If sources conflict, include both alternatives and a clear question for the maintainer.

Procedure cards are not study flashcards. They are compact executable cards for emergency use: trigger, action sequence, decision branch, and critical note.
