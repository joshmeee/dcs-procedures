---
module: all
title: DCS Emergency Procedures Content
status: draft
---

# DCS Emergency Procedures Content

This directory is the canonical content store.

The app should eventually render these Markdown files into:

- interactive web checklists
- PDF
- procedure cards
- DCS kneeboard PNG pages

The Markdown comes first. Code is a renderer.

## Directory Layout

```text
content/
  modules/
    fa-18c/
      README.md
      sources.md
      emergency/
        engine-fire-single-engine.md
```

## Source Policy

Official manuals and developer manuals are preferred. Community sources are useful for finding topics, simulator-specific wording, and omissions, but they do not replace a primary source.
