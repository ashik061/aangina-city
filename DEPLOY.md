# Deploying Aangina City Purbachal to Cloudflare Pages

This is a static Next.js export — no server, no environment variables required at runtime.

## 1. Push to GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

## 2. Connect to Cloudflare

Cloudflare has two different git-connected paths that end up in the same
dashboard area, and they behave very differently for this project:

- **Classic Pages** (if your dashboard still offers it): **Workers & Pages**
  → **Create application** → **Pages** tab → **Connect to Git**. Build
  settings:
  - **Framework preset:** Next.js (Static HTML Export)
  - **Build command:** `npx next build`
  - **Build output directory:** `out`
  - **Root directory:** leave as `/` (repo root)
  - Environment variables: add **`NODE_VERSION`** = `20`.

- **Workers (git-connected "Workers Builds")**: newer Cloudflare accounts
  may only offer this path, and it **auto-detects "Next.js" and tries to
  deploy it as a full SSR Worker via the OpenNext adapter** by running
  `npx wrangler deploy` after the build. That fails for this project —
  `next.config.js` has `output: 'export'` (a pure static site, no server),
  so OpenNext's build step goes looking for a standalone server bundle
  (`.next/standalone/.next/server/pages-manifest.json`) that a static
  export never produces, and errors with `ENOENT`.

  The fix already lives in this repo: **`wrangler.jsonc`** at the root
  declares an assets-only Worker (`assets.directory: "./out"`, no `main`
  script), so `wrangler deploy` uploads the static export directly instead
  of invoking OpenNext. With that file present, just keep the
  auto-detected settings:
  - **Build command:** `npm run build`
  - **Deploy command:** `npx wrangler deploy`

  Verify locally before pushing if this ever breaks again:
  `npx wrangler deploy --dry-run` after `npm run build` — it should read
  the files from `out/` and print `No bindings found. --dry-run: exiting
  now.` with no mention of OpenNext.

Either path: deploy, and the first build takes a couple of minutes.

## 3. Custom domain

Once the first deploy succeeds: **Custom domains** tab → **Set up a custom domain** → add `aanginacity.com` (and `www.aanginacity.com` if used) → follow the DNS instructions Cloudflare shows.

## 4. Local verification

Before pushing, confirm the export works locally:

```bash
npm run build   # must emit an out/ folder
npx serve out   # preview the static export
```

## Notes

- `output: 'export'` in `next.config.js` means every route pre-renders to static HTML — there is no server, no API routes, no ISR.
- The booking form has no backend: it opens a pre-filled WhatsApp chat (`wa.me/8801335156555`) with a `mailto:` fallback. See `src/lib/booking.ts`.
- All copy lives in `src/content/site.ts` (English + Bangla); all assets/contacts live in `src/config/site.ts`. Edit those two files for content changes — no other file should contain hard-coded text.
