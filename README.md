# Aangina City Purbachal

Premium, conversion-focused single-page landing site for **Aangina City Purbachal**, a planned
residential plot project in Purbachal, Dhaka, by Salsabil Assets Limited (ISO 9001:2015).

Next.js (App Router) + TypeScript + Tailwind CSS, statically exported for Cloudflare Pages —
no backend, no database, no API routes.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

- **All copy** (English + Bangla): [`src/content/site.ts`](src/content/site.ts)
- **All assets, links, contacts**: [`src/config/site.ts`](src/config/site.ts)

No other file should contain hard-coded text or asset paths — see `CLAUDE.md` for the full
project brief and conventions.

## Build & deploy

```bash
npm run build   # emits a static out/ folder
```

See [`DEPLOY.md`](DEPLOY.md) for Cloudflare Pages setup.
