# Hosting & Deployment

## Active Host: Cloudflare Workers Static Assets (`peterkhoudary.com`)

- **Connected repo:** `PeterKhoudary/PeterKhoudary.github.io` (`main` branch)
- **Project name:** `peterkhoudary-com` (defined in `wrangler.jsonc`)
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Static assets directory:** `./dist` (configured in `wrangler.jsonc`)

Every push to `main` builds and publishes automatically to `https://peterkhoudary.com`. Non-`main` branches and PRs automatically get preview URLs.

## CI

`.github/workflows/ci.yml` runs `npm ci && npm run build` (`astro check && astro build`) on PRs and pushes to `main`.

## Switching Back to GitHub Pages (Fallback)

GitHub Pages is intentionally unpublished to avoid duplicate live sites. `.github/workflows/deploy.yml` remains in the repo as a manual-only (`workflow_dispatch`) fallback.

To switch back to GitHub Pages:

1. In GitHub repo **Settings → Pages**, set **Source** to **GitHub Actions**.
2. In the **Actions** tab, run **Deploy to GitHub Pages (Manual)** (or uncomment `push: branches: [main]` in `.github/workflows/deploy.yml` for automatic deploys).
3. If moving off `peterkhoudary.com`, update `site` in `astro.config.ts` and `Sitemap:` in `public/robots.txt` back to `https://peterkhoudary.github.io`, and pause or delete the Cloudflare Worker project.
