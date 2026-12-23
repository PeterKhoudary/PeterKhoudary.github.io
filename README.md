# Peter Khoudary — Personal Website

Minimal static blog built with [Astro](https://astro.build).

## Adding a Post

Drop a Markdown file into `src/content/writing/<slug>.md`:

```md
---
title: My Post Title
createdAt: 2026-12-22
description: Optional one-sentence summary for SEO & social previews.
---

Post content here. Supports **Markdown**, code blocks, and KaTeX math (`$...$` / `$$...$$`).
```

Push to `main` and it publishes automatically.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build to dist/
npm run preview  # preview the production build
```

## Switching to Cloudflare Pages + Custom Domain

1. Update `site` in `astro.config.ts` (and the sitemap URL in `public/robots.txt`) to `https://peterkhoudary.com`.
2. Connect this repo in Cloudflare Pages with build command `npm run build` and output directory `dist`.
3. Disable GitHub Pages in repo **Settings → Pages** (and remove `.github/workflows/deploy.yml` if you no longer want GH Actions deploys).
