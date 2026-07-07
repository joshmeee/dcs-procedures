# Contributing

This repository is Markdown-first. The web app should render the Markdown later; the Markdown files are the source of truth.

## What To Contribute

- New module source inventories
- Emergency/abnormal procedure outlines
- Source citations and version checks
- Simulator-tested notes
- Corrections to existing procedures with citations

## Accuracy Rules

1. Do not copy long source text.
2. Use original authored checklist wording.
3. Cite every procedure step to a source locator when possible.
4. Keep uncertain content marked `needs-source` or `source-located`.
5. Use Reddit, forums, and YouTube as discovery/cross-check material, not final authority.
6. Mark DCS-tested items with DCS version, map/mission context, and test result.

## Status Values

- `draft`: placeholder or rough authoring
- `needs-source`: procedure topic exists, but source support is missing
- `source-located`: sources identified, procedure not written or checked
- `paraphrased`: authored wording exists, citations attached
- `source-checked`: every step checked against cited sources
- `sim-tested`: source-checked and tested in DCS
- `retired`: obsolete or superseded

## Pull Request Checklist

- [ ] No copied manual/checklist/video transcript text
- [ ] Every procedure file has frontmatter
- [ ] Every source has URL/path, author/publisher if known, license note, and retrieval date
- [ ] Unsafe or incomplete steps remain below `source-checked`
- [ ] `pnpm validate:content` passes

