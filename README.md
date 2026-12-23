# Peter Khoudary — Personal Website

Minimal static blog built with [Astro](https://astro.build) and TypeScript, hosted at **[peterkhoudary.com](https://peterkhoudary.com)**.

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

Push to `main` (or merge a PR) and Cloudflare Pages builds and publishes it automatically.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build to dist/
npm run preview  # preview the production build
```

## Hosting & Deployment

### Active Host: Cloudflare Pages (`peterkhoudary.com`)
- **Connected repo:** `PeterKhoudary/PeterKhoudary.github.io` (`main` branch)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION=22`
- **Behavior:** Every push to `main` updates `https://peterkhoudary.com` automatically. Non-`main` branches and PRs automatically get a `*.pages.dev` preview URL.
- **CI:** `.github/workflows/ci.yml` runs `astro check && astro build` on PRs and pushes to `main`.

### Toggling Back to GitHub Pages (Fallback)
GitHub Pages is intentionally unpublished so there are no duplicate live sites, while `.github/workflows/deploy.yml` stays in the repo as a manual-only (`workflow_dispatch`) fallback.

To switch back to GitHub Pages anytime:
1. In GitHub repo **Settings → Pages**, set **Source** to **GitHub Actions**.
2. In the **Actions** tab, run **Deploy to GitHub Pages (Manual)** (or uncomment `push: branches: [main]` in `.github/workflows/deploy.yml` for automatic deploys).
3. If moving off `peterkhoudary.com`, update `site` in `astro.config.ts` and `Sitemap:` in `public/robots.txt` back to `https://peterkhoudary.github.io` (and pause/delete the Cloudflare Pages project).
