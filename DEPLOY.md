# Deploying Aangina City Purbachal to Cloudflare Pages

This is a static Next.js export — no server, no environment variables required at runtime.

## 1. Push to GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

## 2. Connect to Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
2. Pick this repository.
3. Build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npx next build`
   - **Build output directory:** `out`
   - **Root directory:** leave as `/` (repo root — this project is not nested in a `web/` subfolder)
4. Environment variables: add **`NODE_VERSION`** = `20` (Settings → Environment variables).
5. Deploy. First build takes a couple of minutes.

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
