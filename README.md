# Peter Khoudary — Personal Website

Minimal static blog built with [Astro](https://astro.build) and TypeScript, hosted via Cloudflare at **[peterkhoudary.com](https://peterkhoudary.com)**.

## Adding a Post

Drop a Markdown file into `src/content/writing/<slug>.md`:

```md
---
title: My Post Title
createdAt: 2026-12-22
description: Optional one-sentence summary for SEO & social previews.
---

Post content here. Supports **Markdown**, code blocks (Shiki), and KaTeX math (`$...$` / `$$...$$`).
```

Push to `main` (or merge a PR) and Cloudflare Pages publishes it automatically.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build to dist/
npm run preview  # preview the production build
```

## Deployment & Hosting

See [HOSTING.md](HOSTING.md) for Cloudflare Pages setup, CI details, and how to toggle back to GitHub Pages.
